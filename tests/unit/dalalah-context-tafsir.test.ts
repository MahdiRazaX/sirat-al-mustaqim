import {test} from "node:test";
import assert from "node:assert/strict";
import notes from "../../apps/web/lib/dalalah-context-tafsir.json";
import {dalalahContextRefs,notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import {guides} from "../../apps/web/lib/word-guides";
import {notesById,termPath} from "../../apps/web/lib/words";
import {chapters} from "../../apps/web/lib/chapters";

test("Dalālah context is counted by distinct verse and has exact direct commentary readings",()=>{
 assert.equal(Object.keys(notes).length,23);
 assert.equal(dalalahContextRefs.size,155);
 assert.equal([...dalalahContextRefs].filter(ref=>notesByVerse[ref]).length,118);
 assert.equal([...dalalahContextRefs].filter(ref=>!notesByVerse[ref]).length,37);
 assert.equal(verseIndex().filter(row=>row.note).length,411);
 assert.equal(verseIndex().flatMap(row=>row.questions).length,100);
 const english=new Set(["43:57","10:14","4:80"]);
 for(const [ref,note] of Object.entries(notes)){
  const [s,a]=ref.split(":").map(Number);
  assert.ok(a<=chapters[s-1].ayahCount,ref);
  assert.ok(dalalahContextRefs.has(ref),ref);
  assert.ok(note.context.length>60&&note.sunni.length>60&&note.shia.length>60&&note.test.length>90,ref);
  assert.equal(note.sources[0].url,english.has(ref)?"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir":"https://quran.ksu.edu.sa/tafseer/katheer/sura"+s+"-aya"+a+".html");
  assert.equal(note.sources[1].url,"https://thaqalayn.com/quran/"+s+"/"+a);
  assert.equal(note.checked,"2027-01-02");
  assert.equal(notesByVerse[ref].title,note.title);
 }
 assert.equal(notesByVerse["58:4"],undefined); // direct Twelver commentary could not be inspected
 assert.equal(notesByVerse["6:153"],undefined);
});

test("the reciprocal context links preserve all matching word guides without equating analogy with revelation",()=>{
 for(const [id,guide] of Object.entries(guides)){
  assert.ok(notesById.has(id),id);
  for(const [ref] of guide.context){
   const n=notesByVerse[ref];
   if(!n)continue;
   const expected=termPath(id)+"#uses";
   assert.equal(n.related?.filter(r=>r.href===expected&&r.label==="Dalālah · "+guide.heading).length,1,id+" "+ref);
  }
 }
 assert.match(notes["50:16"].test,/real exegetical difference/);
 assert.match(notes["4:25"].test,/does not by itself settle/);
 assert.match(notes["4:80"].test,/different arguments, not independent corroboration/);
 assert.match(notes["4:158"].test,/not direct eyewitness testimony/);
 assert.match(notes["7:188"].test,/Neither text announces/);
});
