import {test} from "node:test";
import assert from "node:assert/strict";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
const cases=[
 ["42:51","https://thaqalayn.com/hadith/1/4/3/2","majhūl"],
 ["26:193","https://sunnah.com/bukhari:2","shared commentary blocks"],
 ["26:194","https://sunnah.com/bukhari:2","not independent transmissions"],
 ["6:59","https://sunnah.com/bukhari:4778","not two Companion witnesses"],
 ["49:14","https://thaqalayn.com/hadith/2/1/14/5","muwaththaq"],
 ["7:156","https://sunnah.com/bukhari:6469","not the prophetic wording"],
 ["13:28","https://sunnah.com/muslim:2999","not the absence of distress"],
 ["16:78","https://sunnah.com/bukhari:6502","not modern embryology"],
 ["25:74","https://sunnah.com/bukhari:7138","not by itself a technical designation"],
 ["89:27","https://thaqalayn.com/hadith/3/3/12/2","weak according to the prevalent opinion"],
 ["3:8","https://sunnah.com/tirmidhi/32/8","prefers the Anas form"],
 ["19:87","https://najafdesertlibrary.com/book/بحار-الأنوار/v/92/p/339","do not establish a textual change"]
] as const;
test("Twelve further verse readings distinguish direct commentaries, application and transmission boundaries",()=>{
 assert.equal(Object.keys(notesByVerse).length,266);
 for(const [v,source,phrase] of cases){
  const n=notesByVerse[v];assert.ok(n,v);
  assert.equal(n.sources[0].url,"https://quran.com/"+v+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.sources[1].url,"https://thaqalayn.com/quran/"+v.replace(":","/"));
  assert.ok(n.sources.some(s=>s.url===source),v);
  assert.ok([n.sunni,n.shia,n.test].join(" ").includes(phrase),v);
  assert.ok((n.related??[]).length>=2,v);
  assert.equal(verseIndex().filter(r=>r.ref===v&&r.note).length,1,v);
 }
});
