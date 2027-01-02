import test from "node:test";
import assert from "node:assert/strict";
import {paths,selection,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";
import {guidedRoutesForVerse,guidedStudyCount} from "../../apps/web/lib/guided-paths";
import {topics} from "../../apps/web/lib/topics";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";

test("every existing journey step has a distinct evidence checkpoint at its actual focal verse",()=>{
 const steps=paths.flatMap(path=>path.steps.map(([id],i)=>({id,path:path.id,step:i+1})));
 assert.equal(steps.length,100);
 assert.deepEqual(steps.map(s=>s.id).sort(),topics.map(t=>t.id).sort());
 assert.deepEqual(Object.keys(guidedEvidence).sort(),steps.map(x=>x.id).sort());
 for(const {id,path,step} of steps){
  const g=guidedEvidence[id];
  assert.equal(g.verse,topics.find(t=>t.id===id)?.verse,id);
  assert.ok(notesByVerse[g.verse],id);
  assert.ok(guidedRoutesForVerse(g.verse).some(route=>route.id===id&&route.href===readAt(path,step)),id);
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
 assert.equal(new Set(Object.values(guidedEvidence).map(x=>x.test)).size,100);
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


test("new legal, ethical and future-promise checkpoints preserve provenance and editorial limits",()=>{
 assert.equal(guidedStudyCount,100);
 assert.deepEqual(guidedRoutesForVerse("99:99"),[]);
 const groups=[{"id":"law-in-context","studies":["dry-ablution","travel-prayer","food-scripture","divorce-home","oath-expiation"]},{"id":"ethical-testimony","studies":["uhud-pardon","hidden-hypocrisy","later-believers","hatib-letter","slander-burden"]},{"id":"promise-return","studies":["earth-inheritance","religion-promise","selective-return","jesus-death","jesus-sign"]}];
 for(const group of groups){
  assert.deepEqual(paths.find(p=>p.id===group.id)?.steps.map(s=>s[0]),group.studies);
  for(const id of group.studies)assert.equal(guidedEvidence[id].checked,"2 January 2027",id);
 }
 assert.match(guidedEvidence["dry-ablution"].shia.observation,/ḥasan or muwaththaq/);
 assert.match(guidedEvidence["travel-prayer"].sunni.observation,/Yaʿlā/);
 assert.match(guidedEvidence["food-scripture"].shia.observation,/weak by the prevalent view/);
 assert.match(guidedEvidence["oath-expiation"].shia.observation,/al-Behbūdī did not select/);
 assert.match(notesByVerse["5:89"].test,/al-Behbūdī did not select/);
 assert.match(guidedEvidence["later-believers"].shia.observation,/devotional witness/);
 assert.match(guidedEvidence["slander-burden"].shia.observation,/unnamed associate/);
 assert.match(guidedEvidence["selective-return"].limit,/rival chronological readings/);
 assert.match(guidedEvidence["jesus-death"].sunni.observation,/Abū Hurayrah, not/);
 assert.match(guidedEvidence["jesus-sign"].limit,/Neither report directly quotes 43:61/);
});

test("prophetic teaching, rank and justice checkpoints distinguish quotation, inference and shared routes",()=>{
 const groups=[{"id":"prophetic-teaching","studies":["infallibility","context-53-4","context-69-44","context-16-44","context-5-99"]},{"id":"rank-deputyship","studies":["manzilah","context-20-30","context-20-32","context-7-142","aaron-exception"]},{"id":"justice-trust","studies":["divine-justice","context-4-135","context-5-8","context-4-58","context-4-83"]}];
 for(const group of groups){
  assert.deepEqual(paths.find(p=>p.id===group.id)?.steps.map(s=>s[0]),group.studies);
  for(const id of group.studies)assert.equal(guidedEvidence[id].checked,"2 January 2027");
 }
 assert.deepEqual(guidedRoutesForVerse("7:142").map(r=>r.id),["context-7-142","aaron-exception"]);
 assert.match(guidedEvidence["context-53-4"].shia.observation,/did not select/);
 assert.match(guidedEvidence["context-69-44"].limit,/Neither declares/);
 assert.match(guidedEvidence["context-5-99"].shia.observation,/ḥasan; al-Behbūdī did not select/);
 assert.match(guidedEvidence["context-20-32"].sunni.observation,/consultation/);
 assert.match(guidedEvidence["aaron-exception"].shia.observation,/not an extra prophetic clause/);
 assert.match(guidedEvidence["context-4-135"].shia.observation,/Both al-Majlisī and al-Behbūdī/);
 assert.match(guidedEvidence["context-4-58"].shia.observation,/neither its wording nor the heading quotes 4:58/);
 assert.match(guidedEvidence["context-4-83"].shia.observation,/majhūl; al-Behbūdī judges it ṣaḥīḥ/);
});

test("prayer, divine uniqueness and household address distinguish direct commentary from reported occasions",()=>{
 const groups=[{"id":"prayer-guidance","studies":["context-1-5","straight-path","context-1-7","context-2-186","context-20-109"]},{"id":"divine-uniqueness","studies":["ayat-al-kursi","context-42-11","context-3-59","context-3-64","context-2-177"]},{"id":"household-address","studies":["context-33-32","context-33-34","context-33-6","succession","context-26-215"]}];
 for(const group of groups){
  assert.deepEqual(paths.find(p=>p.id===group.id)?.steps.map(s=>s[0]),group.studies);
  for(const id of group.studies)assert.equal(guidedEvidence[id].checked,"2 January 2027");
 }
 assert.match(guidedEvidence["context-1-7"].limit,/shared scriptural argument/);
 assert.match(guidedEvidence["context-2-186"].sunni.label,/English abridgement/);
 assert.match(guidedEvidence["ayat-al-kursi"].sunni.observation,/distinguishing it from a prophetic report/);
 assert.match(guidedEvidence["context-3-64"].sunni.observation,/alternatives to reconcile the chronology/);
 assert.match(guidedEvidence["context-33-34"].limit,/either a continuous household address or a distinct intervening address/);
 assert.match(guidedEvidence.succession.sunni.observation,/unnamed intermediary/);
 assert.match(guidedEvidence.succession.limit,/must not be collapsed/);
 assert.equal(guidedEvidence.succession.sunni.url,guidedEvidence["context-26-215"].sunni.url);
 assert.match(guidedEvidence["context-26-215"].limit,/not two new independent witnesses/);
});

test("deliverance, covenant and authority checkpoints preserve chronology, grades and lower transmission",()=>{
 const groups=[{"id":"promise-time","studies":["context-28-4","occultation","context-24-55","hour-knowledge","reappearance-date"]},{"id":"covenant-obedience","studies":["context-32-24","twelve-successors","context-5-13","obedience-scope","context-5-56"]},{"id":"authority-representation","studies":["wilayah","context-5-3","mawla-meaning","delegation-rank","two-trusts-words"]}];
 for(const group of groups){
  assert.deepEqual(paths.find(p=>p.id===group.id)?.steps.map(s=>s[0]),group.studies);
  for(const id of group.studies)assert.equal(guidedEvidence[id].checked,"2 January 2027");
 }
 assert.deepEqual(guidedRoutesForVerse("7:187").map(r=>r.id),["hour-knowledge","reappearance-date"]);
 assert.match(guidedEvidence["context-24-55"].sunni.observation,/explicitly rejecting identification/);
 assert.match(guidedEvidence.occultation.limit,/unknown or weak according to the prevalent view/);
 assert.match(guidedEvidence["reappearance-date"].shia.observation,/al-Behbūdī did not select/);
 assert.match(guidedEvidence["reappearance-date"].limit,/different propositions/);
 assert.match(guidedEvidence["twelve-successors"].sunni.observation,/pledge of ʿAqabah/);
 assert.match(guidedEvidence.wilayah.sunni.observation,/weak or containing unknown transmitters/);
 assert.match(guidedEvidence["context-5-3"].limit,/Abū al-Jārūd as excepted/);
 assert.match(guidedEvidence["mawla-meaning"].sunni.observation,/Shuʿbah is uncertain/);
 assert.match(guidedEvidence["mawla-meaning"].shia.label,/al-Ṣadūq.*29\/1\/26\/2/);
 assert.match(guidedEvidence["mawla-meaning"].shia.observation,/not an additional prophetic sentence/);
 assert.match(guidedEvidence["delegation-rank"].shia.observation,/not an independent eyewitness/);
 assert.match(guidedEvidence["two-trusts-words"].shia.observation,/overlaps at ʿAṭiyyah and Abū Saʿīd/);
});

test("the remaining fourteen catalogue studies have reciprocal checkpoints with distinct propositions",()=>{
 const groups=[{"id":"succession-procedure","studies":["prayer-leadership","last-document","pledge-kinship","successor-precedents"]},{"id":"legal-disagreements","studies":["context-4-7","temporary-marriage"]},{"id":"civil-reconciliation","studies":["civil-conflict","basra-authority","siffin-responsibility"]},{"id":"karbala-choices","studies":["hurr-prayer","yazid-pledge","negotiation-terms","companions-choice","hurr-return"]}];
 for(const group of groups){
  assert.deepEqual(paths.find(p=>p.id===group.id)?.steps.map(s=>s[0]),group.studies);
  for(const id of group.studies)assert.equal(guidedEvidence[id].checked,"2 January 2027",id);
 }
 assert.equal(guidedRoutesForVerse("42:38").length,4);
 assert.equal(guidedRoutesForVerse("33:6").length,3);
 assert.equal(guidedRoutesForVerse("4:102").length,2);
 assert.equal(guidedRoutesForVerse("49:9").length,2);
 assert.equal(guidedRoutesForVerse("49:6").length,2);
 assert.match(guidedEvidence["prayer-leadership"].sunni.observation,/shares the lower narrator/);
 assert.match(guidedEvidence["last-document"].shia.observation,/does not describe the Thursday exchange/);
 assert.match(guidedEvidence["context-4-7"].limit,/rather than supplying independent lower testimony/);
 assert.match(guidedEvidence["pledge-kinship"].shia.observation,/not part of the sermon/);
 assert.match(guidedEvidence["successor-precedents"].limit,/not an independent report/);
 assert.match(guidedEvidence["temporary-marriage"].shia.observation,/print volume requires verification/);
 assert.match(guidedEvidence["civil-conflict"].sunni.observation,/Abū Bakrah/);
 assert.match(guidedEvidence["basra-authority"].shia.observation,/not the letter's wording/);
 assert.match(guidedEvidence["siffin-responsibility"].limit,/distinct Companion attributions/);
 for(const id of groups[3].studies)assert.match(guidedEvidence[id].quran,/thematic|editorial/);
 assert.match(guidedEvidence["hurr-prayer"].limit,/alternate Arabic locator/);
 assert.match(guidedEvidence["negotiation-terms"].sunni.observation,/specifically denies/);
 assert.match(guidedEvidence["companions-choice"].limit,/not a guarantee/);
 assert.match(guidedEvidence["hurr-return"].limit,/not an independently|rather than independent/);
});
