import assert from "node:assert/strict";
import {test} from "node:test";
import {household,householdFor} from "../../apps/web/lib/household";
import {biographies,chronologyWitness,evidenceForPerson} from "../../apps/web/lib/household-evidence";
import {topics} from "../../apps/web/lib/topics";
import {chapters} from "../../apps/web/lib/chapters";
import {parsePointer,listVolume} from "../../apps/web/lib/library";
import {stories} from "../../apps/web/lib/stories";
import {researchGuides,cardURL} from "../../apps/web/lib/turath-paths";

test("the household index links each of fourteen lives to valid verses, studies and biographies",()=>{
 const ids=new Set(household.map(p=>p.id));
 assert.equal(ids.size,14);
 assert.equal(household.length,14);
 assert.deepEqual(biographies.map(b=>b.id).sort(),[...ids].sort());
 for(const p of household){
  assert.equal(p.href,"/timeline/household/"+p.id+"/");
  assert.ok(p.studies.length&&p.verses.length);
  for(const id of p.studies)assert.ok(topics.some(t=>t.id===id),id);
  for(const ref of p.verses){
   const [chapter,verse]=ref.split(":").map(Number);
   assert.ok(verse>0&&verse<=chapters[chapter-1]?.ayahCount,ref);
  }
  const life=evidenceForPerson(p.id)!;
  assert.ok(life.connections.length>=2);
  for(const id of life.connections)assert.ok(id!==p.id&&ids.has(id),id);
  for(const [,href] of life.further){
   if(href.startsWith("/turath/stories/")){
    const [path,fragment]=href.split("#");
    const story=stories.find(s=>path==="/turath/stories/"+s.id+"/");
    assert.ok(story?.chapters.some(ch=>ch.entries.some(e=>e.id===fragment)),href);
   }else if(/^\/turath\/(duas|ziyarat|books)\//.test(href)){
    assert.ok(researchGuides.some(g=>cardURL(g)===href),href);
   }
  }
 }
});

test("each source reference stays separate from the chronology and resolves to the correct volume",()=>{
 const chapters=new Set<number>();
 for(const life of biographies){
  assert.ok(life.witnesses.length>=2);
  assert.ok(life.challenge.includes("?"));
  assert.ok(life.dates.length>30);
  assert.ok(chronologyWitness(life,true).url.includes("/ar/chapter/1/4/"+life.chapter));
  chapters.add(life.chapter);
  for(const w of life.witnesses){
   assert.ok(w.title&&w.locator);
   assert.match(w.url,/^https:\/\/(thaqalayn\.com|al-islam\.org|sunnah\.com|www\.iranicaonline\.org)\//);
   if(w.pointer){
    assert.equal(w.url,"https://thaqalayn.com/hadith/"+w.pointer);
    assert.deepEqual(listVolume(parsePointer(w.pointer),1).ids,[w.pointer]);
   }
  }
 }
 assert.equal(chapters.size,14);
 assert.match(evidenceForPerson("hadi")!.dates,/254 AH.*252 AH.*254 AH/);
 assert.match(evidenceForPerson("fatima")!.dates,/75 days.*six months/);
 assert.match(evidenceForPerson("mahdi")!.dates,/255 AH.*256 AH/);
});

test("people are searchable in Arabic and Latin and through thematic study links",()=>{
 assert.ok(householdFor({query:"الْحُسَيْن"}).some(p=>p.id==="husayn"));
 assert.ok(householdFor({query:"hussein"}).some(p=>p.id==="husayn"));
 assert.deepEqual(householdFor({query:"!!!"}),[]);
 assert.deepEqual(householdFor({study:"mubahilah",verse:"3:61"}).map(p=>p.id),["muhammad","fatima","ali","hasan","husayn","rida"]);
 assert.match(householdFor({verse:"3:61"}).find(p=>p.id==="rida")!.name,/later commentator/);
 assert.doesNotMatch(household.find(p=>p.id==="rida")!.name,/later commentator/);
 assert.deepEqual(householdFor({verse:"3:61",query:"al Rida"}).map(p=>p.id),["rida"]);
 assert.deepEqual(householdFor({study:"absence-birth"}).map(p=>p.id),["askari","mahdi"]);
});

test("household names, Arabic titles, numbers and transliterations resolve consistently",()=>{
 for(const q of ["Qaim","al-Qa'im","al-Qāʾim","القائم","الإمام المهدي","Imam Mahdi","Mahdi","Imam 12","12th Imam"]){
  assert.deepEqual(householdFor({query:q}).map(p=>p.id),["mahdi"],q);
 }
 for(const q of ["Husayn","Hussain","Imam Hussein"]) assert.equal(householdFor({query:q})[0]?.id,"husayn",q);
 for(const q of ["Jaʿfar al-Ṣādiq","Jafar Sadiq","جعفر الصادق"])assert.equal(householdFor({query:q})[0]?.id,"sadiq",q);
 assert.equal(householdFor({query:"Muhammad"})[0]?.id,"muhammad");
});
