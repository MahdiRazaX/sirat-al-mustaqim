import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {versionDraft} from "../apps/web/lib/draft-version.ts";

export async function stageCrossReadings(db,notes){
  const readings=JSON.parse(await readFile("apps/web/lib/cross-readings.json","utf8"));
  const studies=async()=> (await db.query("SELECT sirat_sources.verse_study_preview(NULL,NULL,NULL) AS studies")).rows[0].studies;
  const before=await studies();
  assert.equal(new Set(readings.map(r=>r.id)).size,34);
  await db.query("SET LOCAL ROLE sirat_owner");
  for(const d of readings){
    const parent=before.find(r=>r.id===d.parent);
    assert.ok(parent && !d.parent.startsWith("context-"));
    const [surah,ayah]=d.verse.split(":").map(Number);
    assert.equal(d.id,"context-"+surah+"-"+ayah);
    assert.deepEqual(d.refs.slice().sort(),parent.references.map(c=>c.id).sort());
    const scope="Read "+d.verse+" alongside "+parent.surah+":"+parent.ayah+". The secondary sources concern the related question. They need not comment directly on "+d.verse+".";
    const guide={type:"cross-reading",parent:d.parent,dossier:{proposition:d.winner,objection:d.objection,test:d.test},
      compare:[{heading:d.name,body:d.why,sources:d.refs}],transmission:[{heading:"Reference scope",body:scope,sources:d.refs}]};
    await db.query(`INSERT INTO sirat_sources.verse_studies
      (id,import_id,surah,ayah,title,scope,method,visible_in_preview,comparison_note,reading_guide)
      SELECT $1,import_id,$2,$3,$4,$5,'AI cross-reading v1',true,$6,$7
      FROM sirat_sources.verse_studies WHERE id=$8 ON CONFLICT(id) DO NOTHING`,
      [d.id,surah,ayah,d.question,scope,d.why,guide,d.parent]);
    await db.query(`INSERT INTO sirat_sources.study_references(study_id,reference_id,reading_question)
      SELECT $1,reference_id,$2 FROM sirat_sources.study_references WHERE study_id=$3 ON CONFLICT DO NOTHING`,[d.id,scope,d.parent]);
  }
  await db.query("RESET ROLE");
  const current=await studies();
  for(const d of readings){
    const r=current.find(s=>s.id===d.id);
    assert.equal(r.title,d.question);
    assert.equal(r.guide.dossier.proposition,d.winner);
    assert.equal(r.comparison,d.why);
    assert.equal(r.guide.parent,d.parent);
    const note={id:d.id,draftHash:versionDraft(r).draftHash,analysis:{model:"OpenAI Codex · GPT-6",scope:"original-analysis-links-only",answer:d.why+" "+r.scope,challenge:d.objection,test:d.test}};
    const saved=notes.find(n=>n.id===d.id);
    if(saved)assert.deepEqual(saved,note);
    else notes.push(note);
  }
  return current;
}
