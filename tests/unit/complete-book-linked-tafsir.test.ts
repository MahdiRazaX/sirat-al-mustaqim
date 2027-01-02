import {test} from "node:test";
import assert from "node:assert/strict";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import added from "../../apps/web/lib/book-context-tafsir.json";
import original from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";
const refs=["1:1","1:2","27:30","36:82","36:83","2:170","9:119","13:11","10:31","84:7","84:8","99:7","99:8","80:1","80:2","2:143","4:41","3:2","3:121","48:1","2:178","17:36","19:7"] as const;
test("All 110 distinct book-linked verses have individual comparative notes, not complete Quran coverage",()=>{
 const guides=[...original,...expanded];
 const linked=new Set(guides.flatMap(g=>g.verses));
 assert.equal(guides.length,100);
 assert.equal(linked.size,110);
 assert.ok([...linked].every(ref=>Boolean(notesByVerse[ref])));
 assert.equal(Object.keys(notesByVerse).length,289);
 assert.equal(6236-Object.keys(notesByVerse).length,5947);
 const rows=verseIndex();
 for(const ref of refs){
  const note=added[ref];
  assert.ok(note,ref);
  assert.equal(note.checked,"2027-01-02");
  assert.equal(note.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(note.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(note.context&&note.sunni&&note.shia&&note.test,ref);
  assert.ok(note.sources.every(source=>source.locator&&source.name&&source.url.startsWith("https://")),ref);
  assert.ok(note.related.some(r=>r.href.startsWith("/turath/reading/")&&guides.some(g=>r.href==="/turath/reading/"+g.id+"/"&&g.verses.includes(ref))),ref);
  assert.equal(rows.filter(r=>r.ref===ref&&r.note?.title===note.title).length,1,ref);
 }
 assert.equal(rows.flatMap(r=>r.questions).length,100);
});
