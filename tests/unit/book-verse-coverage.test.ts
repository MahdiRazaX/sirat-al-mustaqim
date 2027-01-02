import assert from "node:assert/strict";
import {test} from "node:test";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import books from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";
import added from "../../apps/web/lib/book-context-tafsir.json";
const refs=["1:1","1:2","27:30","36:82","36:83","2:170","9:119","13:11","10:31","84:7","84:8","99:7","99:8","80:1","80:2","2:143","4:41","3:2","3:121","48:1","2:178","17:36","19:7"] as const;
test("All 100 current book guides have a direct close reading at each of 110 distinct linked verses",()=>{
 const all=[...books,...expanded];
 assert.equal(all.length,100);
 const distinct=new Set(all.flatMap(g=>g.verses));
 assert.equal(distinct.size,110);
 for(const g of all)for(const ref of g.verses)assert.ok(notesByVerse[ref],g.id+" "+ref);
 assert.equal(Object.keys(notesByVerse).length,358);
 for(const ref of refs){
  const n=added[ref];
  assert.equal(n.checked,"2027-01-02");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
  assert.ok(n.context&&n.sunni&&n.shia&&n.test);
  for(const g of all.filter(x=>x.verses.includes(ref))){
   assert.ok(n.related.some(x=>x.href==="/turath/reading/"+g.id+"/"),ref+" "+g.id);
   assert.ok(n.sources.some(x=>x.url===g.url&&x.locator),ref+" "+g.id);
  }
 }
 assert.match(added["80:1"].test,/form stopping at ʿUrwah/);
 assert.match(added["80:1"].test,/only identifies an Umayyad man/);
 assert.match(added["2:143"].test,/disputed but personally ḥasan/);
 assert.match(added["4:41"].test,/al-Majlisī grades it weak/);
 assert.match(added["27:30"].test,/occurrence here is explicit/);
 assert.match(added["19:7"].test,/not a report listing the Mahdī’s names/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});
