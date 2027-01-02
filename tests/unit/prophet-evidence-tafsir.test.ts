import {test} from "node:test";
import assert from "node:assert/strict";
import {evidenceItems} from "../../apps/web/lib/prophet-evidence";
import {readingPaths} from "../../apps/web/lib/prophet-paths";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import notes from "../../apps/web/lib/prophet-evidence-tafsir.json";
test("all fifty newly checked prophet-evidence references have independent close notes and exact reciprocal routes",()=>{
 const refs=new Set(evidenceItems.flatMap(e=>e.verses));
 assert.equal(refs.size,68);
 assert.equal([...refs].filter(ref=>notesByVerse[ref]).length,68);
 assert.equal(Object.keys(notes).length,50);
 assert.equal(verseIndex().filter(row=>row.note).length,411);
 for(const ref of Object.keys(notes)){
  const note=notesByVerse[ref];
  assert.ok(refs.has(ref),ref);
  assert.equal(note.checked,"2027-01-02");
  assert.equal(note.sources[0].url,ref==="21:86"?"https://almiras.org/roots/tafsir/ibn-kathir/21-2":"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  const alternatives:Record<string,string>={"12:18":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-7/section-2-yusuf-suffers-treatment-his-brothers","12:25":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-7/section-3-yusufs-firmness-piety-against-great","19:3":"https://thaqalayn.com/quran/19/2","37:103":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-15/section-3-great-sacrifice-shifted","37:113":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-15/section-3-great-sacrifice-shifted","37:123":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-15/section-4-allahs-blessings-moses","38:48":"https://thaqalayn.com/quran/38/47","91:13":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-20/surah-shams-chapter-91","7:124":"https://al-islam.org/ur/node/29263"};
  assert.equal(note.sources[1].url,alternatives[ref]??"https://thaqalayn.com/quran/"+ref.replace(":","/"));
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
 assert.match(notesByVerse["19:1"].test,/al-Khashin calls the chain weak.*al-Māzandarānī/);
 assert.match(notesByVerse["21:86"].test,/adjacent Ayyūb passage/);
 assert.match(notesByVerse["14:37"].test,/editorial expansion.*No individual grade/);
 assert.match(notesByVerse["37:113"].test,/not two independent Companion witnesses/);
 assert.equal(verseIndex().flatMap(row=>row.questions).length,100);
});
