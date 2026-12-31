import test from "node:test";
import assert from "node:assert/strict";
import {directCollectionSearch,invalidVerseInput} from "../../apps/web/lib/collection-search";
import {searchQuranStories} from "../../apps/web/lib/quran-stories";

const results=(q:string,group:string)=>directCollectionSearch(q).find(g=>g.name===group)?.hits??[];
test("topic search ranks the exact title and known aliases rather than relying on Quran word matches",()=>{
 for(const q of ["Ghadir Khumm","Ghadīr Khumm","Ghadeer","غدير خم"]){
  const hits=results(q,"Mizan studies");
  assert.equal(hits[0]?.href,"/mizan/ghadir-khumm/",q);
 }
 for(const q of ["Mubahilah","Mubāhalah","المباهلة"]){
  assert.equal(results(q,"Mizan studies")[0]?.href,"/mizan/mubahilah/",q);
 }
 assert.ok(!searchQuranStories("Ali").some(s=>s.id==="salih"));
 assert.ok(searchQuranStories("Ali").some(s=>s.id==="mubahilah"));
});
test("report and work searches keep precise locators and indexed works separate",()=>{
 for(const q of ["2404d","٢٤٠٤d","Muslim 2404d"]){
  assert.ok(results(q,"Reports").some(h=>h.href==="/turath/reports/muslim-2404d/"),q);
 }
 for(const q of ["24/2/14/10","٢٤/٢/١٤/١٠"]){
  assert.deepEqual(results(q,"Reports").map(h=>h.href),["/turath/reports/thaqalayn-24-2-14-10/"]);
 }
 const works=results("Kamil al-Ziyarat","Books and works");
 assert.equal(works.length,1);
 assert.match(works[0].title,/Kāmil/);
 assert.ok(works[0].href.startsWith("/turath/library/?q="));
 assert.ok(results("Kamil al-Ziyarat","Reports").length>0);
 for(const group of directCollectionSearch("Kamil al-Ziyarat"))assert.equal(new Set(group.hits.map(h=>h.href)).size,group.hits.length);
});
test("invalid verses, non-matching terms and blank input never become study matches",()=>{
 for(const q of ["999:999","0:1","3:999","3:","3:abc","٣:٦١:"])assert.ok(invalidVerseInput(q),q);
 for(const q of ["3:61","٣:٦١","24/2/14/10","2404d","Ghadir"])assert.ok(!invalidVerseInput(q),q);
 for(const q of ["","!!!","zzzzzxqjqr","999:999","3:61","24/2/14/99999"])assert.deepEqual(directCollectionSearch(q),[],q);
});
