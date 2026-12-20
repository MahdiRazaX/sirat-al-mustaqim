import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes, randomUUID } from 'node:crypto';
import pg from 'pg';

const adminUrl = process.env.DATABASE_URL_TEST;
const quoted = (value: string) => `"${value.replaceAll('"', '""')}"`;
const literal = (value: string) => `'${value.replaceAll("'", "''")}'`;
function state(code: string | readonly string[]) {
  return (error: unknown) => Boolean(error && typeof error === 'object' && 'code' in error && (Array.isArray(code) ? code.includes(String(error.code)) : error.code === code));
}

test('PostgreSQL enforces private editorial permissions with actual separate login sessions', { skip: !adminUrl && 'DATABASE_URL_TEST absent: actual PostgreSQL verification was not run.' }, async suite => {
  const { migrateDatabase } = await import('../../scripts/db-migrate.mjs');
  const suffix = randomBytes(5).toString('hex');
  const database = `sirat_it_${suffix}`;
  const control = new pg.Client({ connectionString: adminUrl });
  const clients: pg.Client[] = [];
  const roles: string[] = [];
  let admin: pg.Client | undefined;
  let createdDatabase = false;
  const people = { author: randomUUID(), other: randomUUID(), reviewer: randomUUID(), editor: randomUUID(), ai: randomUUID(), publisher: randomUUID(), administrator: randomUUID() };
  type Fixture = { client: pg.Client; id: string; login: string; authId: string; person: string };
  async function fixture(name: string, options: { kind?: 'human' | 'ai'; roles?: readonly string[]; person?: string; verified?: boolean; anonymous?: boolean } = {}): Promise<Fixture> {
    const login = `sirat_it_${suffix}_${name}`;
    const password = randomBytes(24).toString('hex');
    await admin!.query(`CREATE ROLE ${quoted(login)} LOGIN PASSWORD ${literal(password)} NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS`);
    roles.push(login);
    await admin!.query(`GRANT ${options.anonymous ? 'sirat_public_reader' : 'sirat_app'} TO ${quoted(login)}`);
    if (options.kind !== "ai" && options.roles?.some(r => ["reviewer","editor"].includes(r))) {
      await admin!.query(`GRANT sirat_review_officer TO ${quoted(login)}`);
    }
    const id = randomUUID();
    const authId = `auth_${suffix}_${name}`;
    const person = options.person || randomUUID();
    if (!options.anonymous) {
      await admin!.query('INSERT INTO sirat_core.principals(id,auth_user_id,db_login,person_id,actor_kind,display_name,verified) VALUES($1,$2,$3,$4,$5,$6,$7)', [id, authId, login, person, options.kind || 'human', `Test ${name}`, options.verified ?? true]);
      for (const role of options.roles || []) await admin!.query('INSERT INTO sirat_core.role_grants(principal_id,role_code) VALUES($1,$2)', [id, role]);
    }
    const connection = new URL(adminUrl!);
    connection.pathname = `/${database}`;
    connection.username = login;
    connection.password = password;
    const client = new pg.Client({ connectionString: connection.toString() });
    await client.connect();
    clients.push(client);
    assert.equal((await client.query('SELECT session_user')).rows[0].session_user, login);
    const attributes = (await admin!.query('SELECT rolsuper,rolcreaterole,rolbypassrls FROM pg_roles WHERE rolname=$1', [login])).rows[0];
    assert.deepEqual(attributes, { rolsuper: false, rolcreaterole: false, rolbypassrls: false });
    return { client, id, login, authId, person };
  }
  try {
    await control.connect();
    await control.query(`CREATE DATABASE ${quoted(database)}`);
    createdDatabase = true;
    const url = new URL(adminUrl!);
    url.pathname = `/${database}`;
    admin = new pg.Client({ connectionString: url.toString() });
    await admin.connect();
    const applied = await migrateDatabase(admin);
    assert.ok(applied.includes('0001_editorial_boundary.sql'));
    assert.ok(applied.some((name: string) => name.startsWith('0002_')), 'supersession migration was applied');
    assert.equal((await migrateDatabase(admin)).length, 0, 'migration replay does not duplicate schema');
    const author = await fixture('author', { roles: ['contributor'], person: people.author });
    const other = await fixture('other', { roles: ['contributor'], person: people.other });
    const aliasAuthor = await fixture('alias_author', { roles: ['reviewer'], person: people.author });
    const reviewer = await fixture('reviewer', { roles: ['reviewer'], person: people.reviewer });
    const editor = await fixture('editor', { roles: ['editor'], person: people.editor });
    const ai = await fixture('ai', { kind: 'ai', roles: ['ai_drafter'], person: people.ai, verified: false });
    const publisher = await fixture('publisher', { roles: ['publisher'], person: people.publisher });
    const administrator = await fixture('administrator', { roles: ['administrator'], person: people.administrator });
    const anonymous = await fixture('anonymous', { anonymous: true });
    const unverified = await fixture('unverified', { roles: ['contributor'], verified: false });
    for (const principal of [reviewer, aliasAuthor]) await admin.query("INSERT INTO sirat_core.reviewer_qualifications(principal_id,scope,evidence) VALUES($1,'historical','Disposable test qualification; not a real appointment')", [principal.id]);
    const submission = (await author.client.query("SELECT sirat_core.create_submission('new_evidence','Disposable test note','No historical assertion.','Test edition, section 1','test-consent-1') AS id")).rows[0].id;
    const evidence = [{ sourceId: 'source_test', editionId: 'edition_test', locator: 'Disposable test fixture · section 1' }];
    const content = { title: 'Disposable integration specimen', body: 'No real scholarly content.' };
    const revision = (await author.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify(evidence), 'test_unratified_1'])).rows[0];

    await suite.test('anonymous and unrelated users cannot see a draft, submission or review metadata', async () => {
      await assert.rejects(anonymous.client.query('SELECT * FROM sirat_core.submissions WHERE id=$1', [submission]), state('42501'));
      assert.equal((await other.client.query('SELECT * FROM sirat_core.submissions WHERE id=$1', [submission])).rowCount, 0);
      assert.equal((await other.client.query('SELECT * FROM sirat_core.revisions WHERE id=$1', [revision.id])).rowCount, 0);
      assert.equal((await other.client.query('SELECT * FROM sirat_core.read_own_submissions()')).rowCount, 0);
      assert.equal((await author.client.query('SELECT * FROM sirat_core.read_own_submissions()')).rowCount, 1);
      assert.equal((await anonymous.client.query('SELECT * FROM sirat_core.read_public_records()')).rowCount, 0);
    });
    await suite.test('forged auth GUC, role changes and principal grants cannot impersonate another user', async () => {
      await other.client.query("SELECT set_config('sirat.auth_user_id',$1,false)", [author.authId]);
      assert.equal((await other.client.query('SELECT sirat_core.actor_id() AS id')).rows[0].id, other.id);
      assert.equal((await other.client.query('SELECT * FROM sirat_core.submissions WHERE id=$1', [submission])).rowCount, 0);
      await assert.rejects(other.client.query('SET ROLE sirat_owner'), state('42501'));
      await assert.rejects(other.client.query('SET ROLE sirat_api'), state('42501'));
      await assert.rejects(other.client.query('INSERT INTO sirat_core.role_grants(principal_id,role_code) VALUES($1,\'publisher\')', [other.id]), state('42501'));
      await assert.rejects(other.client.query('SELECT sirat_core.ensure_contributor($1,\'Forged verified account\',true)', [author.authId]), state('42501'));
    });
    await suite.test('unverified accounts and AI cannot create human submissions', async () => {
      for (const actor of [unverified, ai]) await assert.rejects(actor.client.query("SELECT sirat_core.create_submission('new_evidence','Forbidden','Forbidden','Test section','test')"), state('42501'));
    });
    await suite.test('foreign drafting, authority-changing content and incomplete citations fail', async () => {
      await assert.rejects(other.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify(evidence), 'test']), state('P0002'));
      await assert.rejects(author.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify({ ...content, isApproved: true }), JSON.stringify(evidence), 'test']), state('22023'));
      await assert.rejects(author.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify([{ sourceId: 'x' }]), 'test']), state('22023'));
    });
    await suite.test('database computes hashes, denies direct updates and protects immutable rows even from migration owner', async () => {
      assert.match(revision.content_hash, /^[a-f0-9]{64}$/);
      assert.match(revision.evidence_hash, /^[a-f0-9]{64}$/);
      await assert.rejects(author.client.query('UPDATE sirat_core.revisions SET content=$2::jsonb WHERE id=$1', [revision.id, JSON.stringify({ body: 'tampered' })]), state('42501'));
      await assert.rejects(author.client.query('DELETE FROM sirat_core.revisions WHERE id=$1', [revision.id]), state('42501'));
      await assert.rejects(admin!.query('UPDATE sirat_core.revisions SET content=$2::jsonb WHERE id=$1', [revision.id, JSON.stringify({ body: 'tampered' })]), state('55000'));
      await assert.rejects(author.client.query('UPDATE sirat_core.public_heads SET retracted=false'), state('42501'));
      await assert.rejects(author.client.query('DELETE FROM sirat_core.audit_events'), state('42501'));
    });
    await suite.test('stale submission fails and an immutable submitted snapshot is required', async () => {
      await assert.rejects(author.client.query('SELECT * FROM sirat_core.submit_for_review($1,$2)', [revision.id, '0'.repeat(64)]), state('40001'));
      const result = await author.client.query('SELECT * FROM sirat_core.submit_for_review($1,$2)', [revision.id, revision.content_hash]);
      assert.equal(result.rows[0].state, 'submitted');
      await assert.rejects(author.client.query('SELECT * FROM sirat_core.submit_for_review($1,$2)', [revision.id, revision.content_hash]), state('55000'));
    });
    let task: string;
    await suite.test('only independent qualified assigned humans can review', async () => {
      await assert.rejects(author.client.query("SELECT sirat_core.assign_review($1,$2,'historical')", [revision.id, reviewer.id]), state('42501'));
      await assert.rejects(editor.client.query("SELECT sirat_core.assign_review($1,$2,'historical')", [revision.id, aliasAuthor.id]), state('42501'));
      task = (await editor.client.query("SELECT sirat_core.assign_review($1,$2,'historical') AS id", [revision.id, reviewer.id])).rows[0].id;
      assert.equal((await reviewer.client.query('SELECT * FROM sirat_core.revisions WHERE id=$1', [revision.id])).rowCount, 1);
      await assert.rejects(other.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Forged','None')", [task, revision.content_hash]), state('42501'));
      await assert.rejects(ai.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Forged','None')", [task, revision.content_hash]), state('42501'));
      await assert.rejects(reviewer.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Stale','None')", [task, '0'.repeat(64)]), state('40001'));
      const decision = (await reviewer.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Test-only snapshot review','Not scholarly approval')", [task, revision.content_hash])).rows[0];
      assert.equal(decision.revision_hash, revision.content_hash);
      assert.equal(decision.evidence_hash, revision.evidence_hash);
      assert.equal(decision.methodology_version, revision.methodology_version);
      await assert.rejects(reviewer.client.query("UPDATE sirat_core.review_decisions SET decision='approve' WHERE id=$1", [decision.id]), state('42501'));
    });
    await suite.test('same-person self review is rejected even if an owner incorrectly assigns another account', async () => {
      const forgedTask = (await admin!.query("INSERT INTO sirat_core.review_tasks(revision_id,reviewer_id,assigned_by,scope,revision_hash,evidence_hash,methodology_version) VALUES($1,$2,$3,'historical',$4,$5,$6) RETURNING id", [revision.id, aliasAuthor.id, editor.id, revision.content_hash, revision.evidence_hash, revision.methodology_version])).rows[0].id;
      await assert.rejects(aliasAuthor.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Self review attempt','None')", [forgedTask, revision.content_hash]), state('42501'));
    });
    await suite.test('revoked reviewer qualification fails at decision time, not merely assignment time', async () => {
      await admin!.query("UPDATE sirat_core.reviewer_qualifications SET valid_until=clock_timestamp()-interval '1 minute' WHERE principal_id=$1", [reviewer.id]);
      await assert.rejects(reviewer.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Expired','None')", [task, revision.content_hash]), state('42501'));
      await admin!.query('UPDATE sirat_core.reviewer_qualifications SET valid_until=NULL WHERE principal_id=$1', [reviewer.id]);
      const withdrawal = await reviewer.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'withdraw','Withdraw disposable test decision','Not scholarly review')", [task, revision.content_hash]);
      assert.equal(withdrawal.rows[0].decision, 'withdraw');
    });
    await suite.test('editing creates a new hash and cannot inherit a review from the earlier revision', async () => {
      const editedEvidence = [{ ...evidence[0], locator: 'A different disposable page' }];
      const edited = (await author.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify(editedEvidence), 'test_unratified_1'])).rows[0];
      assert.notEqual(edited.content_hash, revision.content_hash);
      assert.notEqual(edited.evidence_hash, revision.evidence_hash);
      assert.equal((await author.client.query('SELECT * FROM sirat_core.revision_workflow WHERE revision_id=$1', [edited.id])).rows[0].state, 'draft');
      assert.equal((await admin!.query('SELECT * FROM sirat_core.review_tasks WHERE revision_id=$1', [edited.id])).rowCount, 0);
      const previous = (await author.client.query('SELECT * FROM sirat_core.revision_workflow WHERE revision_id=$1', [revision.id])).rows[0];
      assert.equal(previous.state, 'superseded');
      await assert.rejects(reviewer.client.query("SELECT * FROM sirat_core.decide_review($1,$2,'approve','Old revision after an edit','Not scholarly approval')", [task, revision.content_hash]), state('40001'));
      const retained = (await admin!.query('SELECT count(*)::int AS count FROM sirat_core.review_decisions WHERE task_id=$1', [task])).rows[0];
      assert.equal(retained.count, 2, 'prior immutable approval and withdrawal remain in history');
    });
    await suite.test('AI can write only explicitly assigned drafts and cannot submit human review', async () => {
      await assert.rejects(ai.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify(evidence), 'test']), state('P0002'));
      await admin!.query('INSERT INTO sirat_core.draft_assignments(submission_id,principal_id) VALUES($1,$2)', [submission, ai.id]);
      const aiDraft = (await ai.client.query('SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)', [submission, JSON.stringify(content), JSON.stringify(evidence), 'test'])).rows[0];
      await assert.rejects(ai.client.query('SELECT * FROM sirat_core.submit_for_review($1,$2)', [aiDraft.id, aiDraft.content_hash]), state('42501'));
    });
    await suite.test('Mizan review bundles require distinct qualified people and invalidate on new decisions', async () => {
      const second = await fixture('second', {roles:['reviewer']});
      const duplicate = await fixture('duplicate', {roles:['reviewer'],person:reviewer.person});
      const publisherAlias = await fixture('pub_alias', {roles:['publisher'],person:editor.person});
      const sub = (await author.client.query("SELECT sirat_core.create_submission('new_article','Synthetic review test','No historical claims','Fixture','test') AS id")).rows[0].id;
      const draft = async (method:string) => (await author.client.query(
        "SELECT * FROM sirat_core.create_revision($1,$2,$3,$4)",[sub,JSON.stringify(content),JSON.stringify(evidence),method])).rows[0];
      const r = await draft('disposable_method_1');
      await author.client.query("SELECT sirat_core.submit_for_review($1,$2)",[r.id,r.content_hash]);
      const decide = async (actor:Fixture, taskId:string, choice:string) => (await actor.client.query(
        "SELECT * FROM sirat_core.decide_review($1,$2,$3,'Disposable test only','No scholarly authority')",
        [taskId,r.content_hash,choice])).rows[0].id;
      const assign = async (actor:Fixture, scope:string) => {
        await admin!.query("INSERT INTO sirat_core.reviewer_qualifications(principal_id,scope,evidence) VALUES($1,$2,'Test qualification')",[actor.id,scope]);
        return (await editor.client.query("SELECT sirat_core.assign_review($1,$2,$3) AS id",[r.id,actor.id,scope])).rows[0].id;
      };
      const t1=await assign(reviewer,'theological'), t2=await assign(second,'theological');
      const te=await assign(editor,'editorial'), ta=await assign(duplicate,'theological');
      const first=await decide(reviewer,t1,'approve'), ed=await decide(editor,te,'approve');
      const alias=await decide(duplicate,ta,'approve');
      const insert = "INSERT INTO sirat_core.mizan_review_bundles(revision_id,revision_hash,evidence_hash,methodology_version,decision_ids,publisher_id) VALUES($1,$2,$3,$4,$5,$6)";
      const args = (ids:string[],pub=publisher.id) => [r.id,r.content_hash,r.evidence_hash,r.methodology_version,ids,pub];
      const current = async () => (await admin!.query("SELECT * FROM sirat_core.current_mizan_review_bundles")).rowCount;
      for(const ids of [[first,ed],[first,first,ed],[first,alias,ed]]) {
        await assert.rejects(admin!.query(insert,args(ids)),state('55000'));
      }
      const next=await decide(second,t2,'approve');
      const trio=[first,next,ed];
      for(const ids of [[first,alias,ed],[first,next,alias],[first,first,ed],[first,next],[first,next,ed,alias]]) {
        await assert.rejects(admin!.query(insert,args(ids)),state('55000'));
      }
      for(const dbRole of ['sirat_api','sirat_app','sirat_ai','sirat_public_reader']) {
        const {rows}=await admin!.query(`SELECT
          has_table_privilege($1,'sirat_core.mizan_review_bundles','INSERT') AS writes,
          has_table_privilege($1,'sirat_core.current_mizan_review_bundles','SELECT') AS reads,
          has_function_privilege($1,'sirat_core.mizan_review_set_matches(uuid,text,text,text,uuid[],uuid)','EXECUTE') AS checks`,[dbRole]);
        assert.deepEqual(rows[0],{writes:false,reads:false,checks:false});
      }
      for(const pub of [ai.id,administrator.id,publisherAlias.id]) {
        await assert.rejects(admin!.query(insert,args(trio,pub)),state('55000'));
      }
      for(const i of [1,2,3]) {
        const stale=args(trio);
        stale[i]='0'.repeat(64);
        await assert.rejects(admin!.query(insert,stale),state('55000'));
      }
      for(const actor of [author,reviewer,editor,ai,publisher,administrator,anonymous]) {
        await assert.rejects(actor.client.query(insert,args(trio)),state('42501'));
        await assert.rejects(actor.client.query("SELECT * FROM sirat_core.current_mizan_review_bundles"),state('42501'));
      }
      await admin!.query("SET ROLE sirat_owner");
      try {
        await admin!.query(insert,args(trio));
        assert.equal(await current(),1);
      } finally { await admin!.query("RESET ROLE"); }
      await admin!.query("UPDATE sirat_core.role_grants SET revoked_at=now() WHERE principal_id=$1 AND role_code='reviewer'",[second.id]);
      assert.equal(await current(),0);
      await admin!.query("UPDATE sirat_core.role_grants SET revoked_at=NULL WHERE principal_id=$1 AND role_code='reviewer'",[second.id]);
      assert.equal(await current(),1);
      await assert.rejects(admin!.query("DELETE FROM sirat_core.mizan_review_bundles"),state('55000'));
      await assert.rejects(publisher.client.query("SELECT sirat_core.release_revision($1,$2,'disposable')",[r.id,r.content_hash]),state('55000'));
      await admin!.query("UPDATE sirat_core.reviewer_qualifications SET valid_until=now()-interval '1 hour' WHERE principal_id=$1",[second.id]);
      assert.equal(await current(),0);
      await admin!.query("UPDATE sirat_core.reviewer_qualifications SET valid_until=NULL WHERE principal_id=$1",[second.id]);
      assert.equal(await current(),1);
      await decide(duplicate,ta,'reject');
      assert.equal(await current(),0);
      await decide(duplicate,ta,'withdraw');
      assert.equal(await current(),1);
      await decide(second,t2,'withdraw');
      assert.equal(await current(),0);
      await assert.rejects(admin!.query(insert,args(trio)),state('55000'));
      const replacement=await decide(second,t2,'approve');
      assert.equal(await current(),0);
      await admin!.query(insert,args([first,replacement,ed]));
      assert.equal(await current(),1);
      for (const dbRole of ["sirat_api","sirat_ai","sirat_public_reader","sirat_app"]) {
        const access=await admin!.query("SELECT has_function_privilege($1,'sirat_core.recuse_reviewer(uuid,text,text)','EXECUTE') AS ok",[dbRole]);
        assert.equal(access.rows[0].ok,false);
      }
      const recuse = (actor:Fixture,assignment:string,reason="Disposable conflict") =>
        actor.client.query("SELECT sirat_core.recuse_reviewer($1,'affiliation',$2) AS id",[assignment,reason]);
      for (const actor of [author,other,ai,publisher,administrator,second,anonymous]) {
        await assert.rejects(recuse(actor,t1),state('42501'));
      }
      await assert.rejects(recuse(reviewer,t1,"   "),state('23514'));
      const pending=await fixture("pending_recusal",{roles:["reviewer"]});
      const pendingTask=await assign(pending,"theological");
      assert.equal(await current(),0);
      await recuse(pending,pendingTask);
      assert.equal(await current(),1,"a recused unanswered task cannot prevent an independent review");
      await assert.rejects(decide(pending,pendingTask,"approve"),state("42501"));
      const dissenting=await fixture("dissenting",{roles:["reviewer"]});
      const dissentTask=await assign(dissenting,"theological");
      await decide(dissenting,dissentTask,"reject");
      await recuse(editor,dissentTask);
      assert.equal(await current(),0,"recusal must not remove a dissenting decision");
      await assert.rejects(decide(dissenting,dissentTask,"approve"),state("42501"));
      await decide(dissenting,dissentTask,"withdraw");
      assert.equal(await current(),1);
      const {rows:[event]}=await recuse(reviewer,t1);
      assert.equal(await current(),0);
      await assert.rejects(recuse(duplicate,ta),state("23505"));
      await assert.rejects(admin!.query(insert,args([first,replacement,ed])),state("55000"));
      for (const actor of [reviewer,duplicate]){
        assert.equal((await actor.client.query("SELECT id FROM sirat_core.revisions WHERE id=$1",[r.id])).rowCount,0);
        await assert.rejects(actor.client.query("SELECT reason FROM sirat_core.review_recusals"),state("42501"));
      }
      await assert.rejects(decide(duplicate,ta,"approve"),state("42501"));
      assert.equal((await second.client.query("SELECT id FROM sirat_core.revisions WHERE id=$1",[r.id])).rowCount,1);
      assert.equal((await admin!.query("SELECT id FROM sirat_core.audit_events WHERE target_id=$1 AND actor_id=$2 AND action='review_recusal'",[event.id,reviewer.id])).rowCount,1);
      await assert.rejects(admin!.query("DELETE FROM sirat_core.review_recusals WHERE id=$1",[event.id]),state("55000"));
      const alternate=await fixture("alternate",{roles:["reviewer"]});
      const alternateTask=await assign(alternate,"theological");
      const alternateDecision=await decide(alternate,alternateTask,"approve");
      await admin!.query(insert,args([alternateDecision,replacement,ed]));
      assert.equal(await current(),1);
      const newer=await draft('disposable_method_2');
      await author.client.query("SELECT sirat_core.submit_for_review($1,$2)",[newer.id,newer.content_hash]);
      await assert.rejects(editor.client.query("SELECT sirat_core.assign_review($1,$2,'theological')",[newer.id,duplicate.id]),state("42501"));
      assert.equal(await current(),0);
      assert.equal((await admin!.query("SELECT id FROM sirat_core.mizan_review_bundles")).rowCount,3);
    });
    await suite.test('publication is unavailable for every actor and no private content reaches public projection', async () => {
      for (const actor of [author, reviewer, editor, ai, publisher, administrator]) {
        await assert.rejects(actor.client.query('SELECT sirat_core.release_revision($1,$2,$3)', [revision.id, revision.content_hash, `test_${actor.id}`]), state('55000'));
        assert.equal((await actor.client.query('SELECT * FROM sirat_core.read_public_records()')).rowCount, 0);
      }
      assert.equal((await anonymous.client.query('SELECT * FROM sirat_core.read_public_records()')).rowCount, 0);
      await assert.rejects(ai.client.query("INSERT INTO sirat_core.rights_clearances(edition_id,intended_use,status,basis) VALUES('forged','quotation','cleared','forged')"), state('42501'));
      assert.equal((await admin!.query('SELECT count(*)::int AS count FROM sirat_core.publication_releases')).rows[0].count, 0);
    });
  } finally {
    for (const client of clients) await client.end().catch(() => undefined);
    if (admin) await admin.end().catch(() => undefined);
    if (createdDatabase) await control.query(`DROP DATABASE ${quoted(database)} WITH (FORCE)`).catch(() => undefined);
    for (const role of roles) await control.query(`DROP ROLE IF EXISTS ${quoted(role)}`).catch(() => undefined);
    await control.end().catch(() => undefined);
  }
});
