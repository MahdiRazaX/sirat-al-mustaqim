import assert from "node:assert/strict";
import {test} from "node:test";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import thematic from "../../apps/web/lib/thematic-tafsir-readings.json";
import original from "../../apps/web/lib/tafsir-readings.json";
import imam from "../../apps/web/lib/imam-tafsir-readings.json";
import imamContext from "../../apps/web/lib/imam-context-tafsir.json";
import book from "../../apps/web/lib/book-context-tafsir.json";
import prophet from "../../apps/web/lib/prophet-context-tafsir.json";
import narrative from "../../apps/web/lib/narrative-context-tafsir.json";

const cases=[
 ["9:36","new-year","https://sunnah.com/bukhari:3197","civil epoch"],
 ["2:185","ramadan","https://thaqalayn.com/hadith/44/2/2/21","different propositions"],
 ["2:197","tarwiyah","https://thaqalayn.com/hadith/4/3/157/1","distinct route"],
 ["2:203","tashriq","https://sunnah.com/muslim:1141b","not a second Companion witness"],
 ["7:180","dua-jawshan","https://thaqalayn.com/hadith/1/3/23/4","not a direct Quranic identification"],
 ["59:24","dua-jawshan","https://thaqalayn.com/hadith/1/3/16/2","not independent witnesses"],
 ["15:49","dua-iftitah","https://thaqalayn.com/hadith/2/1/33/1","not itself a direct attribution"],
 ["15:50","dua-iftitah","https://thaqalayn.com/hadith/2/1/33/12","different chain"],
] as const;
test("Eight calendar-linked standalone readings have individual commentary, precise source limitations and distinct verse addresses",()=>{
 for(const [ref,event,source,limit] of cases){
  assert.ok(![original,imam,imamContext,book,prophet,narrative].some(x=>Object.hasOwn(x,ref)),ref);
  assert.ok(Object.hasOwn(thematic,ref));
  const n=notesByVerse[ref];
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
  assert.ok(n.sources.some(s=>s.url===source&&s.locator.length>10),ref);
  assert.ok([n.test,n.shia].some(x=>x.includes(limit)),ref);
  assert.ok(n.related?.some(l=>l.href==="/calendar/"+event+"/"),ref);
  assert.equal(verseIndex().filter(x=>x.ref===ref&&x.note).length,1,ref);
 }
 assert.equal(verseIndex().filter(x=>x.note).length,338);
 assert.equal(verseIndex().flatMap(x=>x.questions).length,100);
 assert.match(notesByVerse["7:180"].shia,/majhūl/);
 assert.match(notesByVerse["59:24"].shia,/same/);
 assert.match(notesByVerse["15:49"].shia,/weak/);
 assert.match(notesByVerse["15:50"].shia,/ṣaḥīḥ/);
});
