import assert from "node:assert/strict";
import {test} from "node:test";
import {adjacentVerse,allVersePaths,connectedVerse,grammarURL,wordNotes} from "../../apps/web/lib/verse-connections";
import {chapters} from "../../apps/web/lib/chapters";
import {householdFor} from "../../apps/web/lib/household";
import {guidePath,researchGuides} from "../../apps/web/lib/turath-paths";
import {keyOf} from "../../apps/web/lib/text-study";

test("every Quran reference has a unique address and bidirectional neighbour",()=>{
 const paths=allVersePaths();
 assert.equal(paths.length,6236);
 assert.equal(new Set(paths).size,6236);
 let i=0;
 for(const c of chapters)for(let v=1;v<=c.ayahCount;v++){
  assert.equal(paths[i],"/quran/"+c.number+"/"+v+"/");
  for(const step of [-1,1] as const){
   const n=adjacentVerse(c.number,v,step);
   assert.equal(n?"/quran/"+n.s+"/"+n.v+"/":undefined,paths[i+step]);
  }
  i++;
 }
 assert.equal(adjacentVerse(1,8,1),null);
 assert.equal(adjacentVerse(115,1,-1),null);
});
test("word prompts are position-specific, separate from the Arabic and linked to grammar",()=>{
 for(const [id,[form,gloss,question]] of Object.entries(wordNotes)){
  const [s,v,n]=id.split(":").map(Number);
  assert.ok(chapters[s-1].ayahCount>=v&&n>0);
  assert.equal(form,keyOf(form));
  assert.ok(gloss&&question.includes("?"));
  assert.equal(grammarURL(s+":"+v,n),"https://corpus.quran.com/wordmorphology.jsp?location=("+id+")");
 }
});
test("Mubahilah points to historical witnesses, linked prayers and a later commentator",()=>{
 const links=connectedVerse("3:61",[]);
 assert.ok(links.debates.some(t=>t.id==="mubahilah"));
 assert.ok(links.episodes.some(e=>e.passage.title==="Whom the Prophet called"));
 assert.ok(links.books.some(b=>b.id==="hayat-mubahilah-days"));
 assert.ok(links.prayers.length>0);
 assert.ok(links.reports.some(r=>r.url==="https://sunnah.com/muslim:2404d"));
 assert.ok(householdFor({verse:"3:61"}).some(p=>p.name.includes("later commentator")));
 assert.equal(new Set(researchGuides.map(guidePath)).size,researchGuides.length);
});

test("the bilingual index pairs all 54 prayers with the corresponding numbered guide",async()=>{
 const {devotions,textGuide}=await import("../../apps/web/lib/turath-paths");
 const prayers=devotions.filter(p=>p.section==="Sahifa");
 assert.equal(prayers.length,54);
 prayers.forEach((p,n)=>assert.ok(textGuide(p)?.title.startsWith("Ṣaḥīfah "+(n+1)+" ·")));
});
test("all catalogued Thaqalayn pointers exist and all contribution fields fit",async()=>{
 const {listVolume,parsePointer}=await import("../../apps/web/lib/library");
 for(const e of researchGuides){
  assert.ok(e.url.length<=2048&&[e.title,e.author,e.edition,e.locator].every(v=>v.length<=240),e.id);
  if(e.url.startsWith("https://thaqalayn.com/")){
   const pointer=e.locator.split(" · ")[0];
   const parts=parsePointer(pointer);
   assert.ok(parts.length>=3&&listVolume(parts,1).ids.length,e.id);
  }
 }
});
