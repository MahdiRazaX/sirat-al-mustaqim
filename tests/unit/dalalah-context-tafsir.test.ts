import {test} from "node:test";
import assert from "node:assert/strict";
import notes from "../../apps/web/lib/dalalah-context-tafsir.json";
import {dalalahContextRefs,notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import {guides} from "../../apps/web/lib/word-guides";
import {notesById,termPath} from "../../apps/web/lib/words";
import {chapters} from "../../apps/web/lib/chapters";

test("Dalālah context is counted by distinct verse and has exact direct commentary readings",()=>{
 assert.equal(Object.keys(notes).length,60);
 assert.equal(dalalahContextRefs.size,155);
 assert.equal([...dalalahContextRefs].filter(ref=>notesByVerse[ref]).length,155);
 assert.equal([...dalalahContextRefs].filter(ref=>!notesByVerse[ref]).length,0);
 assert.equal(verseIndex().filter(row=>row.note).length,448);
 assert.equal(verseIndex().flatMap(row=>row.questions).length,100);
 const english=new Set(["43:57","10:14","4:80","18:97","50:36","38:34","13:40"]);
 const alternate:Record<string,string>={"58:4":"https://al-islam.org/sw/node/29768","6:153":"https://al-islam.org/fr/node/29394","47:11":"https://al-islam.org/book/export/html/29731","28:41":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-13/section-4-moses-commissioned-apostleship","25:35":"https://al-islam.org/it/node/29597","50:36":"https://al-islam.org/pt/node/29746","42:42":"https://al-islam.org/ur/node/29725","33:15":"https://al-islam.org/fr/node/29666","13:40":"https://al-islam.org/sw/node/29460"};
 for(const [ref,note] of Object.entries(notes)){
  const [s,a]=ref.split(":").map(Number);
  assert.ok(a<=chapters[s-1].ayahCount,ref);
  assert.ok(dalalahContextRefs.has(ref),ref);
  assert.ok(note.context.length>60&&note.sunni.length>60&&note.shia.length>60&&note.test.length>90,ref);
  assert.equal(note.sources[0].url,english.has(ref)?"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir":"https://quran.ksu.edu.sa/tafseer/katheer/sura"+s+"-aya"+a+".html");
  assert.equal(note.sources[1].url,alternate[ref]??"https://thaqalayn.com/quran/"+s+"/"+a);
  assert.equal(note.checked,"2027-01-02");
  assert.equal(notesByVerse[ref].title,note.title);
 }
 assert.match(notesByVerse["58:4"].test,/do not make the two offences/);
 assert.match(notesByVerse["6:153"].test,/not separate Companion witnesses/);
 assert.match(notesByVerse["11:17"].test,/substantively disagree/);
 assert.equal(notesByVerse["33:53"].sources[2].url,"https://sunnah.com/bukhari/65/313");
 assert.match(notesByVerse["4:94"].test,/ḥasan.*ṣaḥīḥ/);
 assert.equal(notesByVerse["4:94"].sources[2].url,"https://sunnah.com/tirmidhi/47/82");
 assert.match(notesByVerse["50:36"].test,/not proof/);
 assert.match(notesByVerse["48:28"].test,/not to a name stated/);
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
