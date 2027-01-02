import test from "node:test";
import assert from "node:assert/strict";
import {paths,selection,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";
import {topics} from "../../apps/web/lib/topics";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";

test("every existing journey step has a distinct evidence checkpoint at its actual focal verse",()=>{
 const steps=paths.flatMap(path=>path.steps.map(([id],i)=>({id,path:path.id,step:i+1})));
 assert.equal(steps.length,26);
 assert.deepEqual(Object.keys(guidedEvidence).sort(),steps.map(x=>x.id).sort());
 for(const {id,path,step} of steps){
  const g=guidedEvidence[id];
  assert.equal(g.verse,topics.find(t=>t.id===id)?.verse,id);
  assert.ok(notesByVerse[g.verse],id);
  assert.equal(checkpointVersePath(g.verse),"/quran/"+g.verse.replace(":","/")+"/#tafsir");
  assert.ok(g.quran.length>35&&g.limit.length>45&&g.test.length>45,id);
  for(const w of [g.sunni,g.shia]){
   assert.equal(new URL(w.url).protocol,"https:");
   assert.ok(w.label.length>18&&w.observation.length>40,id);
  }
  assert.notEqual(g.sunni.url,g.shia.url,id);
  const req=selection(Object.fromEntries(new URL(readAt(path,step),"https://example.org").searchParams));
  assert.equal(req.path.steps[req.step-1][0],id);
 }
 assert.equal(new Set(Object.values(guidedEvidence).map(x=>x.test)).size,26);
});
test("the guided comparisons preserve the actual limits of the witnesses",()=>{
 assert.match(guidedEvidence.thaqalayn.limit,/Muslim's wording/);
 assert.match(guidedEvidence["ghadir-khumm"].sunni.observation,/uncertain/);
 assert.match(guidedEvidence["context-21-73"].shia.observation,/weak resembling trustworthy/);
 assert.match(guidedEvidence["delayed-pledge"].limit,/translation discrepancy/);
 assert.match(guidedEvidence["kufa-letters"].sunni.observation,/53 sheets/);
 assert.match(guidedEvidence["kufa-letters"].shia.observation,/150 sheets/);
 assert.match(guidedEvidence["kufa-court"].limit,/cannot be combined/);
 for(const id of ["kufa-letters","route-blocked","water-order","ashura-eve","kufa-court"])
  assert.match(guidedEvidence[id].quran,/thematic|editorial|moral|does not record/);
});
test("worship and Mahdi journeys preserve source-specific claims",()=>{
 assert.deepEqual(paths.find(p=>p.id==="worship")?.steps.map(s=>s[0]),["wudu-feet","combined-prayers","fasting-dawn"]);
 assert.deepEqual(paths.find(p=>p.id==="mahdi")?.steps.map(s=>s[0]),["mahdi-lineage","mahdi-name","absence-birth"]);
 assert.match(guidedEvidence["wudu-feet"].shia.observation,/ḥasan, al-Behbūdī ṣaḥīḥ/);
 assert.match(guidedEvidence["combined-prayers"].sunni.observation,/converge at al-Aʿmash/);
 assert.match(guidedEvidence["fasting-dawn"].limit,/cannot be counted twice/);
 assert.match(guidedEvidence["mahdi-lineage"].limit,/broader/);
 assert.match(guidedEvidence["mahdi-name"].limit,/real counterpoint/);
 assert.match(guidedEvidence["absence-birth"].shia.observation,/majhūl/);
 assert.match(guidedEvidence["absence-birth"].limit,/not itself an independently dated birth record/);
});

test("kinship and property checkpoints distinguish the relevant propositions and named grading",()=>{
 assert.deepEqual(paths.find(p=>p.id==="kinship-property")?.steps.map(s=>s[0]),["household-heirs","context-19-6","fadak","khums-gains"]);
 assert.match(guidedEvidence["household-heirs"].sunni.observation,/answers to later questions/);
 assert.match(guidedEvidence["household-heirs"].shia.observation,/converge at Abū Baṣīr/);
 assert.match(guidedEvidence["context-19-6"].shia.observation,/ḍaʿīf/);
 assert.match(guidedEvidence.fadak.limit,/gift during life/);
 assert.match(guidedEvidence.fadak.shia.observation,/majhūl/);
 assert.match(guidedEvidence["khums-gains"].shia.observation,/recipient of the question is not named/);
});
