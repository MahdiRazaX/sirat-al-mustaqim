import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import pg from 'pg';

const manifestPath = resolve(process.env.TANZIL_ACQUISITION_MANIFEST || 'data/quarantine/tanzil-uthmani-v1.1/acquisition-manifest.json');
const adminUrl = process.env.DATABASE_URL_TEST;
const digest = (bytes: Uint8Array | string) => createHash('sha256').update(bytes).digest('hex');
const quoted = (value: string) => `"${value.replaceAll('"', '""')}"`;
const literal = (value: string) => `'${value.replaceAll("'", "''")}'`;
const state = (code: string) => (error: unknown) => Boolean(error && typeof error === 'object' && 'code' in error && error.code === code);

test('official source witness validates without modifying Quran text or upstream notice', async suite => {
  try { await access(manifestPath); } catch { suite.skip('Official acquisition manifest absent; source integrity was not verified.'); return; }
  const { loadTanzilAcquisition, parseTanzilArtifact } = await import('../../packages/db/tanzil-import.mjs');
  const acquired = await loadTanzilAcquisition(manifestPath);
  await suite.test('the actual acquired artifact has its recorded byte hash, full inventory and unchanged Unicode fields', () => {
    assert.equal(digest(acquired.raw), acquired.manifest.sha256);
    assert.equal(acquired.counts.size, 114);
    assert.equal(acquired.verses.length, 6236);
    assert.equal(acquired.verses[0].surah, 1);
    assert.equal(acquired.verses.at(-1).surah, 114);
    for (const verse of acquired.verses) {
      assert.equal(digest(Buffer.from(verse.text, 'utf8')), verse.textSha256);
      assert.equal(JSON.parse(JSON.stringify(verse.text)), verse.text);
    }
    assert.equal(acquired.manifest.approvedCanonical, false);
    assert.deepEqual(acquired.manifest.humanIntegrityApprovals, []);
  });
  await suite.test('changed bytes, global inventory or individual surah inventory fail before database writes', () => {
    const changed = Buffer.from(acquired.raw);
    changed[100] ^= 1;
    assert.throws(() => parseTanzilArtifact(changed, acquired.manifest), /SHA-256/);
    assert.throws(() => parseTanzilArtifact(acquired.raw, { ...acquired.manifest, counts: { ...acquired.manifest.counts, verses: 1 } }), /inventory/);
    assert.throws(() => parseTanzilArtifact(acquired.raw, { ...acquired.manifest, perSurahVerseCounts: { ...acquired.manifest.perSurahVerseCounts, 2: 1 } }), /surah count/);
  });
  await suite.test('a truncated display notice cannot pass using its own recomputed file hash', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'sirat-notice-test-'));
    try {
      const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
      const notice = 'Tanzil Project\nCHANGING IT IS NOT ALLOWED\n';
      const noticePath = join(directory, 'notice.txt');
      await writeFile(noticePath, notice);
      manifest.requiredNotices[0] = { ...manifest.requiredNotices[0], text: notice, noticeTextPath: noticePath, noticeTextSha256: digest(notice) };
      const truncated = join(directory, 'manifest.json');
      await writeFile(truncated, JSON.stringify(manifest));
      await assert.rejects(loadTanzilAcquisition(truncated), /complete upstream raw comment block/);
    } finally { await rm(directory, { recursive: true, force: true }); }
  });
});

test('PostgreSQL stores the actual source witness immutably and exposes a separate read-only pending preview', { skip: !adminUrl && 'DATABASE_URL_TEST absent; actual source persistence and grants were not verified.' }, async suite => {
  try { await access(manifestPath); } catch { suite.skip('Official acquisition manifest absent; actual source import was not run.'); return; }
  const { migrateDatabase } = await import('../../scripts/db-migrate.mjs');
  const { loadTanzilAcquisition, importTanzilSource, verifyTanzilSource } = await import('../../packages/db/tanzil-import.mjs');
  const acquired = await loadTanzilAcquisition(manifestPath);
  const suffix = randomBytes(5).toString('hex');
  const database = `sirat_quran_it_${suffix}`;
  const role = `sirat_quran_it_${suffix}`;
  const password = randomBytes(24).toString('hex');
  const control = new pg.Client({ connectionString: adminUrl });
  let admin: pg.Client | undefined;
  let app: pg.Client | undefined;
  let createdDatabase = false;
  let createdRole = false;
  try {
    await control.connect();
    await control.query(`CREATE DATABASE ${quoted(database)}`);
    createdDatabase = true;
    const dbUrl = new URL(adminUrl!);
    dbUrl.pathname = `/${database}`;
    admin = new pg.Client({ connectionString: dbUrl.toString() });
    await admin.connect();
    await migrateDatabase(admin);
    await control.query(`CREATE ROLE ${quoted(role)} LOGIN PASSWORD ${literal(password)} NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS`);
    createdRole = true;
    await control.query(`GRANT sirat_api TO ${quoted(role)}`);
    dbUrl.username = role;
    dbUrl.password = password;
    app = new pg.Client({ connectionString: dbUrl.toString() });
    await app.connect();
    await assert.rejects(app.query('SELECT sirat_sources.quran_source_preview(1,NULL)'), state('55000'));

    await suite.test("independent heritage records are preview-only, revocable and read-only", async () => {
      const query = "SELECT sirat_sources.heritage_preview() AS records";
      await admin!.query(`INSERT INTO sirat_sources.heritage_accounts
        (id,collection,title,edition,locator,source_url,checked_on,narrative,limits)
        VALUES ('fixture','Letters','Synthetic fixture','Test','Test','https://al-islam.org/',CURRENT_DATE,'Synthetic fixture','Test')`);
      assert.deepEqual((await app!.query(query)).rows[0].records, []);
      await admin!.query("UPDATE sirat_sources.heritage_accounts SET visible_in_preview=true");
      const records = (await app!.query(query)).rows[0].records;
      assert.equal(records.length,1);
      assert.equal(records[0].review,"pending");
      for (const role of ["sirat_ai","sirat_app","sirat_public_reader"]) {
        const access = await admin!.query("SELECT has_function_privilege($1,'sirat_sources.heritage_preview()','EXECUTE') AS ok",[role]);
        assert.equal(access.rows[0].ok,false);
      }
      await assert.rejects(app!.query("SELECT * FROM sirat_sources.heritage_accounts"),state("42501"));
      await assert.rejects(app!.query("DELETE FROM sirat_sources.heritage_accounts"),state("42501"));
      await admin!.query("UPDATE sirat_sources.heritage_accounts SET visible_in_preview=false");
      assert.deepEqual((await app!.query(query)).rows[0].records, []);
    });

    const first = await importTanzilSource(admin, acquired);
    await suite.test('the real import has 114 surahs and 6,236 verses with pending human verification', async () => {
      assert.equal(first.surahCount, 114);
      assert.equal(first.verseCount, 6236);
      assert.equal(first.humanVerification, 'pending');
      assert.equal(first.canonicalApproved, false);
      assert.equal(first.alreadyPresent, false);
      const verified = await verifyTanzilSource(admin!, acquired);
      assert.equal(verified.sha256, acquired.manifest.sha256);
    });
    await suite.test('repeating the same artifact is idempotent and every stored source field still matches', async () => {
      const replay = await importTanzilSource(admin!, acquired);
      assert.equal(replay.alreadyPresent, true);
      assert.equal((await admin!.query('SELECT count(*)::int AS count FROM sirat_sources.quran_imports')).rows[0].count, 1);
      assert.equal((await admin!.query('SELECT count(*)::int AS count FROM sirat_sources.quran_verses')).rows[0].count, 6236);
    });
    await suite.test('source API projection preserves every original text field and includes complete attribution and notice', async () => {
      let count = 0;
      for (let surah = 1; surah <= 114; surah++) {
        const preview = (await app!.query('SELECT sirat_sources.quran_source_preview($1,NULL) AS data', [surah])).rows[0].data;
        assert.equal(preview.status, 'staged');
        assert.equal(preview.source.humanVerification, 'pending');
        assert.equal(preview.source.canonicalApproved, false);
        assert.equal(preview.source.sha256, acquired.manifest.sha256);
        assert.equal(preview.source.copyrightNotice, acquired.notice);
        assert.equal(preview.surahs.length, 114);
        const originals = acquired.verses.filter((verse: { surah: number }) => verse.surah === surah);
        assert.equal(preview.verses.length, originals.length);
        for (let index = 0; index < originals.length; index++) {
          const verse = preview.verses[index];
          assert.equal(verse.text, originals[index].text);
          assert.equal(verse.textSha256, originals[index].textSha256);
          assert.equal(verse.locator, `${surah}:${originals[index].ayah}`);
        }
        count += preview.verses.length;
        assert.equal('raw_artifact' in preview.source, false);
        assert.equal('acquisition_manifest' in preview.source, false);
      }
      assert.equal(count, 6236);
    });
    await suite.test('app credentials cannot mutate source rows, inspect raw artifacts or claim approval', async () => {
      await assert.rejects(app!.query('SELECT raw_artifact FROM sirat_sources.quran_imports'), state('42501'));
      await assert.rejects(app!.query("UPDATE sirat_sources.quran_imports SET canonical_approved=true"), state('42501'));
      await assert.rejects(app!.query("UPDATE sirat_sources.quran_verses SET text_verbatim='altered'"), state('42501'));
      await assert.rejects(app!.query('DELETE FROM sirat_sources.quran_verses'), state('42501'));
      await assert.rejects(admin!.query("UPDATE sirat_sources.quran_verses SET text_verbatim='altered' WHERE surah_number=1 AND ayah_number=1"), state('55000'));
      await assert.rejects(admin!.query('INSERT INTO sirat_sources.quran_verses(import_id,surah_number,ayah_number,text_verbatim,text_sha256) VALUES($1,1,999,$2,$3)', [first.importId, 'corrupt test specimen', '0'.repeat(64)]), state('23514'));
    });
    await suite.test('English import preserves every locator and byte and withdrawal survives a replay', async t => {
      const { edition, readTranslation, loadTranslation, importTranslation } = await import('../../packages/db/clearquran.mjs');
      try { await access('data/quarantine/clearquran-itani-allah/source.zip'); } catch { t.skip('Publisher acquisition absent.'); return; }
      const source = await loadTranslation();
      assert.throws(() => readTranslation(Buffer.from('different edition'), source.terms), /differ/);
      await assert.rejects(importTranslation(admin!, { ...source, raw: source.raw.subarray(5) }), /differ/);
      assert.equal((await importTranslation(admin!, source)).existing, false);
      assert.equal((await importTranslation(admin!, source)).existing, true);
      const query = 'SELECT sirat_sources.quran_english_preview($1,$2,NULL) AS edition';
      let count = 0;
      for (let chapter = 1; chapter <= 114; chapter++) {
        const result = (await app!.query(query, [first.importId, chapter])).rows[0].edition;
        assert.equal(result.sha256, edition.textSha256);
        assert.equal(result.status, 'staged');
        assert.deepEqual(result.verses, source.verses.filter((v: { surah: number }) => v.surah === chapter));
        count += result.verses.length;
      }
      assert.equal(count, 6236);
      const { stageStudy } = await import('../../scripts/db-stage-study.mjs');
      await stageStudy(admin!);
      const search = async (q: string, phrase = false, linked = false, page = 1, surah: number | null = null) =>
        (await app!.query('SELECT sirat_sources.search_english($1,$2,$3,$4,$5) AS data', [q, phrase, linked, page, surah])).rows[0].data;
      // A real search in every chapter, including the shortest surahs.
      for (let chapter=1; chapter<=114; chapter++) {
        const firstVerse = source.verses.find((v:{surah:number})=>v.surah===chapter);
        const word = firstVerse.text.match(/[a-z]{2,}/i)?.[0];
        assert.ok(word);
        const hits = await search(word,false,false,1,chapter);
        assert.equal(hits.verses[0].surah,chapter);
        assert.equal(hits.verses[0].text,firstVerse.text);
      }
      for (const role of ['sirat_public_reader', 'sirat_ai', 'sirat_app']) {
        for (const signature of ["sirat_sources.manuscript_passages()", "sirat_sources.search_english(text,boolean,boolean,integer,integer,boolean)"]) {
          assert.equal((await admin!.query("SELECT has_function_privilege($1,$2::text,'EXECUTE') AS allowed", [role,signature])).rows[0].allowed,false);
        }
        assert.equal((await admin!.query("SELECT has_function_privilege($1,'sirat_sources.study_context(text)','EXECUTE') AS allowed", [role])).rows[0].allowed, false);
        assert.equal((await admin!.query("SELECT has_function_privilege($1,'sirat_sources.search_english(text,boolean,boolean,integer,integer)','EXECUTE') AS allowed", [role])).rows[0].allowed, false);
      }
      await admin!.query("BEGIN");
      try {
        await admin!.query(`INSERT INTO sirat_sources.heritage_accounts
          (id,collection,title,edition,locator,source_url,checked_on,narrative,limits,visible_in_preview)
          VALUES ('mingana-1572a','Manuscripts and textual transmission','Synthetic fixture','Test','Test',
          'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/faqs',
          CURRENT_DATE,'Synthetic fixture','Test',true)`);
        const passages=await admin!.query("SELECT surah,ayah FROM sirat_sources.manuscript_passages() ORDER BY surah,ayah");
        const expected = [[18,17,31],[19,91,98],[20,1,40]].flatMap(([surah,start,end]) =>
          Array.from({length:end-start+1},(_,i)=>({surah,ayah:start+i})));
        assert.deepEqual(passages.rows,expected);
        const manuscriptSearch = async (page:number) => (await admin!.query(
          "SELECT sirat_sources.search_english('the',false,false,$1,NULL,true) AS data",[page])).rows[0].data;
        const hits = source.verses.filter((v:{surah:number;ayah:number;text:string}) =>
          /\bthe\b/i.test(v.text) && expected.some(e=>e.surah===v.surah && e.ayah===v.ayah));
        assert.ok(hits.length>10);
        for(let page=1;page<=Math.ceil(hits.length/10);page++) {
          const selection=await manuscriptSearch(page);
          assert.equal(selection.manuscripts,hits.length);
          assert.deepEqual(selection.verses.map(({surah,ayah,text}:{surah:number;ayah:number;text:string})=>({surah,ayah,text})),hits.slice((page-1)*10,page*10));
        }
        await admin!.query("UPDATE sirat_sources.heritage_accounts SET visible_in_preview=false WHERE id='mingana-1572a'");
        assert.equal((await manuscriptSearch(1)).manuscripts,0);
        assert.deepEqual((await manuscriptSearch(1)).verses,[]);
      } finally { await admin!.query("ROLLBACK"); }
      await assert.rejects(app!.query("SELECT sirat_sources.search_english('the',false,true,1,NULL,true)"),state('22023'));
      const matches = source.verses.filter((v: {text: string}) => /\bmercy\b/i.test(v.text));
      const results = await search('MERCY');
      assert.equal(results.total, matches.length);
      assert.equal(results.sha256, edition.textSha256);
      for (let page = 1; page <= Math.ceil(matches.length / 10); page++) {
        const hits = (await search('mercy', false, false, page)).verses;
        assert.deepEqual(hits.map(({surah, ayah, text}: {surah:number; ayah:number; text:string}) => ({surah, ayah, text})), matches.slice((page-1)*10, page*10));
      }
      assert.equal((await search('path straight', true, false, 1, 1)).total, 0);
      assert.equal((await search('path straight', false, false, 1, 1)).total, 1);
      assert.deepEqual((await search('straight path', true, true, 1, 1)).verses[0].studies, ['straight-path']);
      assert.equal((await search('unfindableword')).total, 0);
      await assert.rejects(search('%%%'), state('22023'));
      await assert.rejects(search('test', false, false, 0), state('22023'));
      await admin!.query('BEGIN');
      // Transaction-only locator fixture, never committed to the preview.
      await admin!.query(`UPDATE sirat_sources.verse_studies
        SET reading_guide='{"compare":[{},{},{"body":"Fixture 20:30–32"}]}'::jsonb WHERE id='manzilah'`);
      const contextSearch = async () => (await admin!.query("SELECT sirat_sources.search_english('aaron',false,true,1,20) AS data")).rows[0].data;
      const studyPassages = async () => (await admin!.query(
        "SELECT sirat_sources.verse_study_preview(NULL,20,29)->0->'contexts' AS links")).rows[0].links;
      assert.deepEqual(await studyPassages(), [30,31,32].map(ayah => ({
        study:"manzilah",surah:20,ayah,target:"comparison-3"
      })));
      const linked = await contextSearch();
      assert.equal(linked.linked, 1);
      assert.equal(linked.verses[0].studies, null);
      assert.deepEqual(linked.verses[0].contexts, [{study:"manzilah",surah:20,ayah:30,target:"comparison-3"}]);
      await admin!.query("UPDATE sirat_sources.verse_studies SET visible_in_preview=false WHERE id='manzilah'");
      assert.equal((await contextSearch()).linked, 0);
      assert.equal(await studyPassages(), null);
      await admin!.query("UPDATE sirat_sources.verse_studies SET visible_in_preview=true, reading_guide='{}' WHERE id='manzilah'");
      assert.equal((await contextSearch()).linked, 0);
      assert.deepEqual(await studyPassages(), []);
      await admin!.query("UPDATE sirat_sources.verse_studies SET visible_in_preview=false WHERE id='straight-path'");
      assert.equal((await admin!.query("SELECT sirat_sources.search_english('straight path',true,true,1,1) AS data")).rows[0].data.linked, 0);
      await admin!.query('ROLLBACK');
      await assert.rejects(app!.query('SELECT raw_artifact FROM sirat_sources.translation_editions'), state('42501'));
      await assert.rejects(app!.query('DELETE FROM sirat_sources.english_preview_selection'), state('42501'));
      await assert.rejects(admin!.query("UPDATE sirat_sources.translation_verses SET text_verbatim='changed' WHERE surah_number=1 AND ayah_number=1"), state('55000'));
      await admin!.query('DELETE FROM sirat_sources.english_preview_selection');
      await importTranslation(admin!, source);
      assert.equal(await search('mercy'), null);
      assert.equal((await app!.query(query, [first.importId, 2])).rows[0].edition, null);
    });
    await suite.test('linked Mizan and Turath references are verse-bound, metadata-only and revocable', async () => {
      const { stageStudy } = await import('../../scripts/db-stage-study.mjs');
      await stageStudy(admin!);
      await stageStudy(admin!);
      const query = 'SELECT sirat_sources.verse_study_preview($1,$2,$3) AS studies';
      const all = (await app!.query(query, [first.importId, null, null])).rows[0].studies;
      assert.equal(all.length, 16);
      assert.equal(all.flatMap((study: {references: unknown[]}) => study.references).length, 79);
      const guide = { digest: 'a'.repeat(64), grammar: 'grammar-5-55', words: [{ meaning: 'Synthetic' }],
        compare: [{ heading: 'Fixture', body: 'Synthetic', sources: ['tabari-5-55'] }],
        transmission: [{ heading: 'Fixture', body: 'Synthetic', sources: ['kafi-1-4-64-4'] }] };
      const notes = Object.fromEntries(all.map((item: {id: string; references: {id: string}[]}) =>
        [item.id, { comparison: 'Synthetic', ...Object.fromEntries(item.references.map(r => [r.id, 'Synthetic'])) }]));
      await assert.rejects(stageStudy(admin!, { ...notes, wilayah: { ...notes.wilayah, guide: { ...guide, grammar: 'missing' } } }), /Incomplete study guide/);
      await stageStudy(admin!, { ...notes, wilayah: { ...notes.wilayah, guide } });
      await stageStudy(admin!);
      assert.deepEqual((await app!.query(query, [first.importId, 5, 55])).rows[0].studies[0].guide, guide);
      const staged = (await app!.query(query, [first.importId, null, null])).rows[0].studies;
      for (const item of staged) {
        const result = (await app!.query(query, [first.importId, item.surah, item.ayah])).rows[0].studies;
        assert.deepEqual(result, [item]);
      }
      const studies = (await app!.query(query, [first.importId, 2, 255])).rows[0].studies;
      assert.equal(studies.length, 1);
      assert.equal(studies[0].references.length, 6);
      assert.equal(studies[0].review, 'pending');
      assert.deepEqual((await app!.query(query, [first.importId, 2, 254])).rows[0].studies, []);
      for (const ref of studies[0].references) assert.equal('text' in ref, false);
      for (const role of ['sirat_ai','sirat_app','sirat_public_reader']) {
        const access = await admin!.query("SELECT has_function_privilege($1,'sirat_sources.verse_study_preview(text,integer,integer)','EXECUTE') AS research, has_function_privilege($1,'sirat_sources.quran_english_preview(text,integer,integer)','EXECUTE') AS english", [role]);
        assert.deepEqual(access.rows[0], { research: false, english: false });
      }
      await assert.rejects(app!.query('SELECT * FROM sirat_sources.report_references'), state('42501'));
      await assert.rejects(app!.query('UPDATE sirat_sources.verse_studies SET visible_in_preview=true'), state('42501'));
      await admin!.query('UPDATE sirat_sources.verse_studies SET visible_in_preview=false');
      await stageStudy(admin!);
      assert.deepEqual((await app!.query(query, [null, null, null])).rows[0].studies, []);
    });
    await suite.test('invalid references fail and staged source text never enters approved public knowledge', async () => {
      await assert.rejects(app!.query('SELECT sirat_sources.quran_source_preview(0,NULL)'), state('22023'));
      await assert.rejects(app!.query('SELECT sirat_sources.quran_source_preview(1,999)'), state('P0002'));
      const exact = (await app!.query('SELECT sirat_sources.quran_source_preview(2,255) AS data')).rows[0].data;
      assert.equal(exact.verses.length, 1);
      assert.equal(exact.verses[0].locator, '2:255');
      assert.equal((await app!.query('SELECT * FROM sirat_core.read_public_records()')).rowCount, 0);
    });
  } finally {
    if (app) await app.end().catch(() => undefined);
    if (admin) await admin.end().catch(() => undefined);
    if (createdDatabase) await control.query(`DROP DATABASE ${quoted(database)} WITH (FORCE)`).catch(() => undefined);
    if (createdRole) await control.query(`DROP ROLE IF EXISTS ${quoted(role)}`).catch(() => undefined);
    await control.end().catch(() => undefined);
  }
});
