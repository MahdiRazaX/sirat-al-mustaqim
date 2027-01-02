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
 ["4:17","https://sunnah.com/tirmidhi:3537","not a second witness"],
 ["4:18","https://thaqalayn.com/hadith/2/1/191/1","not an alternate deadline"],
 ["4:36","https://thaqalayn.com/hadith/2/1/37/9","not itself an inheritance rule"],
 ["49:10","https://thaqalayn.com/hadith/2/1/72/8","not two independent direct witnesses"],
 ["49:11","https://sunnah.com/bukhari:48","broader than the English rendering"],
 ["49:12","https://thaqalayn.com/hadith/2/1/148/7","scope differs"],
 ["49:13","https://thaqalayn.com/hadith/2/1/134/3","0/287"],
] as const;

test("seven new standalone ethical verse readings retain exact commentary context, source limits and unique focal addresses",()=>{
 for(const [ref,source,limit] of cases){
  assert.ok(![original,imam,imamContext,book,prophet,narrative].some(x=>Object.hasOwn(x,ref)),ref);
  assert.ok(Object.hasOwn(thematic,ref));
  const n=notesByVerse[ref];
  assert.equal(n.checked,"2027-01-01");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
  assert.ok(n.sources.some(s=>s.url===source&&s.locator.length>10),ref);
  assert.ok(n.test.includes(limit),ref);
  assert.ok(n.related?.some(l=>l.href.startsWith("/quran/")),ref);
  assert.equal(verseIndex().filter(x=>x.ref===ref&&x.note).length,1,ref);
 }
 assert.equal(verseIndex().filter(x=>x.note).length,230);
 assert.equal(verseIndex().flatMap(x=>x.questions).length,100);
 assert.match(notesByVerse["49:13"].shia,/Ḥanān transmitting from ʿUqbah/);
 assert.match(notesByVerse["49:13"].shia,/majhūl and Behbūdī ṣaḥīḥ/);
 assert.match(notesByVerse["49:10"].shia,/Ibn Faḍḍāl versus al-Ḥajjāl/);
});
