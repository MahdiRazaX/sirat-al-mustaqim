import {test} from "node:test";
import assert from "node:assert/strict";
import {household} from "../../apps/web/lib/household";
import {lives,momentsByVerse,periodId} from "../../apps/web/lib/life-stories";
import {connectedVerse} from "../../apps/web/lib/verse-connections";
import {studies} from "../../apps/web/lib/theme-studies";
import {chapters} from "../../apps/web/lib/chapters";
import {researchGuides} from "../../apps/web/lib/turath-paths";
import {readingsByPerson,guidesByPerson} from "../../apps/web/lib/reading-people";
import {alternate,closeReadings,kamilEdition} from "../../apps/web/lib/edition-matches";
import {stories} from "../../apps/web/lib/stories";
import {parsePointer,listVolume} from "../../apps/web/lib/library";

test("the Quran study tab connects the correct verses to the new readings",()=>{
 for(const [ref,id] of [["6:158","awaited-sign"],["67:30","receding-water"],["9:33","promise-of-guidance"],["61:9","promise-of-guidance"]]){
  assert.ok(connectedVerse(ref,[]).readings.some(r=>r.id===id),ref);
 }
 assert.ok(connectedVerse("6:158",[]).prayers.some(g=>g.id==="ziyarat-al-yasin"));
});

function checkSource(s:{name:string;url:string;locator:string}){
 const u=new URL(s.url);
 assert.ok(s.name.trim()&&s.locator.trim()&&u.protocol==="https:"&&!u.username&&!u.password,s.url);
 assert.ok(u.pathname.length>1&&u.hostname.includes("."),s.url);
}
test("the fourteen lives have sourced periods and reversible, valid verse links",()=>{
 const ids=household.map(p=>p.id);
 assert.deepEqual(Object.keys(lives).sort(),[...ids].sort());
 for(const p of household){
  const b=lives[p.id];
  assert.ok(b.intro&&b.identity&&b.periods.length>=3&&b.legacy&&b.legacyRefs.length,p.id);
  assert.ok(b.related.every(v=>ids.includes(v)&&v!==p.id));
  b.sources.forEach(checkSource);
  const used=new Set(b.legacyRefs);
  for(const [i,ch] of b.periods.entries()){
   assert.ok(ch.refs.length&&ch.title&&ch.text&&ch.when,p.id);
   for(const ref of ch.refs)used.add(ref);
   for(const v of ch.verses){
    const [s,a]=v.split(":").map(Number);
    assert.ok(a>0&&a<=chapters[s-1]?.ayahCount,v);
    assert.ok(momentsByVerse.get(v)?.some(x=>x.href===p.href+"#"+periodId(i)),p.id+" "+v);
   }
  }
  assert.deepEqual([...used].sort((a,b)=>a-b),b.sources.map((_,i)=>i+1),p.id);
  for(const id of readingsByPerson[p.id]??[])assert.ok(studies.some(s=>s.id===id),id);
  for(const id of guidesByPerson[p.id]??[])assert.ok(researchGuides.some(s=>s.id===id),id);
 }
});
test("Kāmil correspondences retain the digital locator and its separate translation credit",()=>{
 for(const id of Object.keys(alternate)){
  assert.deepEqual(listVolume(parsePointer(id),1).ids,[id]);
  const entry=alternate[id];
  assert.ok(entry.edition.includes("1417")&&entry.locator&&entry.note&&entry.url.startsWith("https://"),id);
 }
 const original=researchGuides.filter(g=>g.locator.startsWith("24/2/"));
 assert.equal(original.length,12);
 for(const guide of original)assert.ok(kamilEdition(guide.locator),guide.id);
 assert.match(alternate["24/2/71/1"].locator,/548–549/);
 assert.match(alternate["24/2/71/3"].locator,/551/);
 assert.match(alternate["24/2/71/4"].locator,/552/);
});
test("new passage comparisons belong to actual episodes and guides",()=>{
 const journey=stories.find(s=>s.id==="karbala")!;
 const episodes=journey.chapters.flatMap(c=>c.entries.map(e=>e.id));
 for(const [group,rows] of Object.entries(closeReadings)){
  for(const [id,row] of Object.entries(rows)){
   assert.ok(group==="karbala"?episodes.includes(id):researchGuides.some(g=>g.id===id),id);
   assert.ok(row.title&&row.reading&&row.challenge&&row.sources.length>=2,id);
   row.sources.forEach(checkSource);
  }
 }
 assert.ok(researchGuides.find(g=>g.id==="ziyarat-al-yasin")?.verses.includes("6:158"));
});
