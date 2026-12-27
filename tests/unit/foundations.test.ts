import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {dossierFor,foundations} from "../../apps/web/lib/foundations";
import {dossierReports} from "../../apps/web/lib/dossier-reports";
import {publishedStudies} from "../../apps/web/lib/archive-records";
import {validUpdates} from "../../apps/web/lib/research-updates";
import {register} from "../../apps/web/lib/build-register";
import {evidenceFor,evidenceOptions} from "../../apps/web/lib/evidence-views";
import {byId} from "../../apps/web/lib/report-directory";
import {reportKey} from "../../apps/web/lib/report-path";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
const changes=validUpdates(updates,catalogue);
const editions=catalogue.map(e=>{
  const u=changes.find(x=>x.id===e.id);
  return u?{...e,analysis:{...e.analysis,...u.analysis},issued:u.issued,digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")}:e;
});
const studies=editions.map(e=>{
  const [surah,ayah]=e.verse.split(":").map(Number);
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,method:e.method,review:"pending",
    references:e.citations.map(c=>({...c,question:c.work}))};
});
const rows=publishedStudies({studies,editions});
test("The sixteen foundations have two traditions, a traceable central report and a precise revision test",()=>{
  assert.equal(foundations.length,16);
  for(const {id,topic,digest} of foundations){
    const study=rows.find(s=>s.id===id)!;
    if(study.edition?.digest!==digest){assert.equal(dossierFor(study),null);continue;}
    const d=dossierFor(study);
    assert.ok(d,id);
    assert.equal(d.word.verse,topic.verse);
    assert.ok(d.decision.test&&d.decision.objection&&d.reading.limit);
    assert.equal(new Set(d.sources.map(s=>s.report?.id??s.ref.url)).size,d.sources.length);
    assert.equal(new Set(d.verses).size,d.verses.length);
    assert.ok(d.sources.some(s=>s.report?.id===d.focus.id));
    for(const tradition of ["Sunni","Twelver Shia"]){
      assert.ok(d.sources.some(s=>s.group==="Tafsir"&&s.ref.tradition===tradition),id);
      assert.ok(d.sources.some(s=>s.report&&s.ref.tradition===tradition),id);
    }
    assert.equal(dossierFor({...study,edition:{...study.edition,digest:"0".repeat(64)}}),null);
    const refs=study.references.filter(r=>r.id!==d.decision.records[0].id);
    assert.equal(dossierFor({...study,references:refs}),null);
  }
});
test("Additional comparisons keep independent roles outside every published scale",()=>{
  const index=register({studies,editions});
  for(const r of dossierReports){
    const key=reportKey(r.url)!;
    assert.ok(byId.get(key)?.reading?.routes?.length);
    assert.ok(index.find(e=>e.id===key)?.links.some(l=>l.study===r.study&&l.role==="Dossier comparison"));
    const study=rows.find(s=>s.id===r.study)!;
    const d=dossierFor(study);
    if(!d)continue;
    assert.equal(d.sources.find(s=>s.report?.id===key)?.selected,false);
    for(const [mode] of evidenceOptions)assert.ok(!evidenceFor(study,mode)?.records.some(s=>s.url===r.url));
  }
  assert.equal(dossierFor(rows.find(s=>s.id==="context-2-30")!),null);
});
