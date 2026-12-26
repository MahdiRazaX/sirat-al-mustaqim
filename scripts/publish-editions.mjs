import {stageCrossReadings} from "./stage-cross-readings.mjs";
import pg from "pg";
import assert from "node:assert/strict";
import {readFile,writeFile} from "node:fs/promises";
import {versionDraft} from "../apps/web/lib/draft-version.ts";
import {migrateDatabase} from "./db-migrate.mjs";

const url=new URL(process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL);
if(url.hostname.endsWith(".neon.tech")) url.searchParams.set("sslmode","verify-full");
const db=new pg.Client({connectionString:url.href});
const root="research/editions/";
const notes=JSON.parse(await readFile(root+"reviews.json","utf8"));
const prepare=process.argv.includes("--prepare-comparisons");
const check=prepare || process.argv.includes("--check");
const current="SELECT sirat_editions.current_notes() AS notes";
const publish="SELECT sirat_editions.publish($1,$2) AS digest";
async function denied(sql,args,code){
  await db.query("SAVEPOINT denied");
  await assert.rejects(db.query(sql,args),{code});
  await db.query("ROLLBACK TO denied");
}
function markdown(rows){
  const safe=s=>s.replace(/[\\[\]*_`<>]/g,"\\$&").replace(/[\r\n]+/g," ");
  const out=["# Ṣirāṭ al-Mustaqīm · AI research","AI-written and AI-reviewed · No human endorsement claimed",
    "These are original assessments of the cited study records. The same AI considered the objection and proposed a test. The links identify the evidence under discussion. Citation checks do not establish authenticity, independent verification, consensus or permission to reproduce a source. Quran references use surah and ayah numbering. Some verses are analogies or context.",
    rows.map(r=>"- ["+safe(r.question)+"](#"+r.id+")").join("\n")];
  for(const r of rows){
    const a=r.analysis;
    out.push("## "+r.id,"**"+safe(r.question)+"** · Quran "+r.verse,
      "**Claim examined**\n\n"+safe(r.claim),"**AI assessment**\n\n"+safe(a.answer),
      "**Counterargument**\n\n"+safe(a.challenge),"**How to test it**\n\n"+safe(a.test),
      r.citations.map(c=>"- ["+safe(c.work+" · "+c.locator)+"]"+"("+new URL(c.url).href.replaceAll(")","%29").replaceAll("(","%28")+") · "+safe(c.edition)+" · "+safe(c.tradition)+" · "+c.checked).join("\n"),
      safe(a.model)+" · "+r.method+" · "+r.issued.slice(0,10)+"\n\nEvidence snapshot `"+r.evidence+"`\n\nEdition `"+r.digest+"`");
  }
  return out.join("\n\n")+"\n";
}
try{
  await db.connect();
  await migrateDatabase(db);
  await db.query("BEGIN");
  const studies=await stageCrossReadings(db,notes,prepare);
  assert.equal(new Set(notes.map(n=>n.id)).size,notes.length);
  assert.equal(notes.length,50);
  for(const n of notes){
    const row=studies.find(s=>s.id===n.id);
    assert.equal(versionDraft(row).draftHash,n.draftHash,"Study changed. Reassess its evidence.");
    const refs=new Set(row.references.map(r=>r.id));
    for(const section of [...row.guide.compare,...row.guide.transmission]){
      assert.ok(section.sources.length && section.sources.every(id=>refs.has(id)));
    }
  }
  const args=[studies.find(r=>r.id===notes[0].id),notes[0].analysis];
  const permissions=await db.query("SELECT has_function_privilege('sirat_api','sirat_editions.publish(jsonb,jsonb)','EXECUTE') AS writable,has_function_privilege('sirat_api','sirat_editions.current_notes()','EXECUTE') AS readable");
  assert.deepEqual(permissions.rows[0],{writable:false,readable:true});
  // Neon grants the migration owner ADMIN without SET. Restore that membership before commit.
  const transient=!(await db.query("SELECT pg_has_role(current_user,'sirat_ai','SET') AS permitted")).rows[0].permitted;
  if(transient) await db.query("GRANT sirat_ai TO CURRENT_USER WITH SET TRUE");
  await db.query("SET LOCAL ROLE sirat_ai");
  await denied("SELECT * FROM sirat_editions.history",[],"42501");
  await denied(publish,[args[0],{...args[1],challenge:""}],"P0001");
  await denied(publish,[{...args[0],title:"changed"},args[1]],"P0001");
  await denied(publish,[args[0],{...args[1],approved:true}],"P0001");
  const issued=new Set();
  for(const n of notes){
    const row=studies.find(s=>s.id===n.id);
    issued.add((await db.query(publish,[row,n.analysis])).rows[0].digest);
  }
  await db.query("RESET ROLE");
  if(transient) await db.query("GRANT sirat_ai TO CURRENT_USER WITH SET FALSE");
  await db.query("SET LOCAL ROLE sirat_owner");
  const rows=(await db.query(current)).rows[0].notes;
  assert.equal(rows.length,notes.length);
  assert.ok(rows.every(r=>issued.has(r.digest)));
  if(check){
    await db.query("UPDATE sirat_sources.verse_studies SET visible_in_preview=false WHERE id=$1",[notes[0].id]);
    const remaining=(await db.query(current)).rows[0].notes;
    assert.equal(remaining.length,rows.length-1);
    assert.ok(!remaining.some(r=>r.id===notes[0].id));
  }
  const text=markdown(rows);
  await db.query(check?"ROLLBACK":"COMMIT");
  if(prepare)await writeFile("outputs/comparison-reviews.json",JSON.stringify(notes,null,2)+"\n");
  if(!check){
    await writeFile(root+"README.md",text);
    await writeFile(root+"reviews.json",JSON.stringify(notes,null,2)+"\n");
    await writeFile(root+"catalogue.json",JSON.stringify(rows,null,2)+"\n");
  }
  console.log({studies:rows.length,checks:check?6:5,mode:check?"rollback":"published"});
}catch(e){
  console.error("Edition batch stopped",e.code??e.name,e.code==="42501"?e.message:"",e.code==="ERR_ASSERTION"?e.message.slice(0,70):"");
  process.exitCode=1;
}finally{await db.end();}
