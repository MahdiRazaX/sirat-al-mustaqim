import {test} from "node:test";
import assert from "node:assert/strict";
import {evidenceItems} from "../../apps/web/lib/prophet-evidence";
import {readingPaths} from "../../apps/web/lib/prophet-paths";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import notes from "../../apps/web/lib/prophet-evidence-tafsir.json";
test("all twenty newly checked prophet-evidence references have independent close notes and exact reciprocal routes",()=>{
 const refs=new Set(evidenceItems.flatMap(e=>e.verses));
 assert.equal(refs.size,68);
 assert.equal([...refs].filter(ref=>notesByVerse[ref]).length,38);
 assert.equal(Object.keys(notes).length,20);
 assert.equal(verseIndex().filter(row=>row.note).length,358);
 for(const ref of Object.keys(notes)){
  const note=notesByVerse[ref];
  assert.ok(refs.has(ref),ref);
  assert.equal(note.checked,"2027-01-02");
  assert.equal(note.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(note.sources[1].url,ref==="7:124"?"https://al-islam.org/ur/node/29263":"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(note.related?.some(x=>x.href.startsWith("/prophets/husayn/")),ref);
  assert.equal(verseIndex().filter(row=>row.ref===ref&&row.note).length,1);
 }
 for(const e of evidenceItems) for(const ref of e.verses) if(notesByVerse[ref]){
  const path=readingPaths.find(p=>p.evidence.includes(e.id));
  const route="/prophets/husayn/?"+(path?"path="+path.id+"&":"")+"evidence="+e.id+"#"+e.id;
  assert.ok(notesByVerse[ref].related?.some(x=>x.href===route),e.id+" "+ref);
 }
 assert.match(notesByVerse["2:249"].test,/ṣaḥīḥ.*not independent witnesses to Karbala/);
 assert.match(notesByVerse["3:52"].test,/majhūl.*bibliographic/);
 assert.match(notesByVerse["5:29"].test,/al-Maḥāsin 1\/105 no\. 87.*no named individual grade/);
 assert.match(notesByVerse["11:40"].test,/Yām and Kanʿān.*does not alter Quranic wording/);
 assert.match(notesByVerse["11:86"].test,/majhūl.*not a claim that Shuʿayb/);
 assert.ok(evidenceItems.find(e=>e.id==="PH-ADM-01")?.reading.includes("an editorial question"));
 assert.equal(verseIndex().flatMap(row=>row.questions).length,100);
});
