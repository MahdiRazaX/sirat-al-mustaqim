import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {versionDraft} from "../apps/web/lib/draft-version.ts";

export async function stageCrossReadings(db,notes,prepare=false){
  const readings=JSON.parse(await readFile("apps/web/lib/cross-readings.json","utf8"));
  const studies=async()=> (await db.query("SELECT sirat_sources.verse_study_preview(NULL,NULL,NULL) AS studies")).rows[0].studies;
  await db.query("SELECT pg_advisory_xact_lock(1936289557)");
  const before=await studies();
  assert.equal(readings.length,34);
  assert.equal(new Set(readings.map(r=>r.id)).size,34);
  await db.query("SET LOCAL ROLE sirat_owner");
  for(const d of readings){
    const parent=before.find(r=>r.id===d.parent);
    assert.ok(parent && !d.parent.startsWith("context-"));
    const [surah,ayah]=d.verse.split(":").map(Number);
    assert.equal(d.id,"context-"+surah+"-"+ayah);
    const [ibn,nur,...context]=d.refs;
    assert.deepEqual([ibn,nur],["ibn-"+d.id,"nur-"+d.id]);
    assert.deepEqual(context.sort(),parent.references.map(c=>c.id).sort());
    const prior=before.find(r=>r.id===d.id);
    const note=notes.find(n=>n.id===d.id);
    if(prior){
      if(prior.method==="AI cross-reading v2")continue;
      assert.equal(prior.method,"AI cross-reading v1");
      assert.equal(versionDraft(prior).draftHash,prepare?note.draftHash:note.previousDraft);
    }
    const scope="Compare the two commentaries at "+d.verse+". Other records provide context for "+parent.surah+":"+parent.ayah+".";
    const guide={type:"cross-reading",parent:d.parent,also:d.also,dossier:{proposition:d.winner,objection:d.objection,test:d.test},
      compare:[{heading:"Ibn Kathīr",body:d.sunni,sources:[ibn]},{heading:"Nūr al-Qurʾān",body:d.shia,sources:[nur]}],
      transmission:[{heading:"Reference scope",body:scope,sources:context}]};
    const result=await db.query(`INSERT INTO sirat_sources.verse_studies
      (id,import_id,surah,ayah,title,scope,method,visible_in_preview,comparison_note,reading_guide)
      SELECT $1,import_id,$2,$3,$4,$5,'AI cross-reading v2',true,$6,$7
      FROM sirat_sources.verse_studies WHERE id=$8 ON CONFLICT(id) DO UPDATE SET
      method=excluded.method,scope=excluded.scope,comparison_note=excluded.comparison_note,reading_guide=excluded.reading_guide
      WHERE verse_studies.method='AI cross-reading v1' AND verse_studies.visible_in_preview AND $9`,
      [d.id,surah,ayah,d.question,scope,d.why,guide,d.parent,Boolean(prior)]);
    assert.equal(result.rowCount,1);
    await db.query(`INSERT INTO sirat_sources.study_references(study_id,reference_id,reading_question)
      SELECT $1,reference_id,$2 FROM sirat_sources.study_references WHERE study_id=$3
      ON CONFLICT(study_id,reference_id) DO UPDATE SET reading_question=excluded.reading_question`,[d.id,scope,d.parent]);
    for(const [id,work,tradition,edition,url,body] of [
      [ibn,"Ibn Kathīr · Tafsir","Sunni","Quran.com · English abridgement","https://quran.com/"+d.verse+"/tafsirs/en-tafisr-ibn-kathir",d.sunni],
      [nur,"Nūr al-Qurʾān","Twelver Shia","Thaqalayn · English digital edition","https://thaqalayn.com/quran/"+surah+"/"+ayah,d.shia]
    ]){
      await db.query(`INSERT INTO sirat_sources.report_references(id,work,tradition,digital_edition,locator,source_url,checked_on)
        VALUES ($1,$2,$3,$4,$5,$6,'2026-12-26')`,[id,work,tradition,edition,"Quran "+d.verse,url]);
      await db.query("INSERT INTO sirat_sources.study_references(study_id,reference_id,reading_question,source_note) VALUES ($1,$2,$3,$4)",[d.id,id,d.question,body]);
    }
  }
  await db.query("RESET ROLE");
  const current=await studies();
  for(const d of readings){
    const r=current.find(s=>s.id===d.id);
    assert.equal(r.title,d.question);
    assert.equal(r.guide.dossier.proposition,d.winner);
    assert.equal(r.comparison,d.why);
    assert.equal(r.guide.parent,d.parent);
    assert.deepEqual(r.guide.also,d.also);
    assert.deepEqual(r.references.map(c=>c.id).sort(),d.refs.slice().sort());
    const saved=notes.find(n=>n.id===d.id);
    const note={id:d.id,draftHash:versionDraft(r).draftHash,previousDraft:prepare?saved.draftHash:saved.previousDraft,
      analysis:{model:"OpenAI Codex · GPT-6",scope:"original-analysis-links-only",answer:[d.sunni,d.shia,d.why].join(" "),challenge:d.objection,test:d.test}};
    if(prepare)Object.assign(saved,note);
    else assert.deepEqual(saved,note);
  }
  return current;
}
