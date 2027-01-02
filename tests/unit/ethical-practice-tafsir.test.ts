import {test} from "node:test";
import assert from "node:assert/strict";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
const cases=[
 ["2:45","https://thaqalayn.com/hadith/35/2/2/7","complete upstream chain"],
 ["2:153","https://sunnah.com/muslim:2999","not a quotation"],
 ["2:286","https://sunnah.com/muslim:126","distinct from the revealed wording"],
 ["4:1","https://thaqalayn.com/hadith/36/3/1/1","genuine interpretive disagreement"],
 ["16:90",null,"not two independently established transmission routes"],
 ["17:23","https://thaqalayn.com/hadith/2/1/69/11","majhūl"],
 ["20:114","https://sunnah.com/bukhari:5","exegetical inference"],
 ["21:107","https://sunnah.com/muslim:2599","converging"],
 ["29:45","https://sunnah.com/bukhari:528","independent Companion witnesses"],
 ["41:34","https://thaqalayn.com/hadith/28/1/429/20","no named grade"],
 ["59:18","https://thaqalayn.com/hadith/31/2/12/19","not a direct quotation"],
 ["67:2","https://thaqalayn.com/hadith/2/1/11/4","ḍaʿīf"]
] as const;
test("twelve ethical-practice passages have separate direct commentaries and source-specific limits",()=>{
 assert.equal(Object.keys(notesByVerse).length,411);
 for(const [v,source,phrase] of cases){
  const n=notesByVerse[v];
  assert.ok(n,v);
  assert.equal(n.sources[0].url,"https://quran.com/"+v+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.sources[1].url,"https://thaqalayn.com/quran/"+v.replace(":","/"));
  if(source)assert.ok(n.sources.some(s=>s.url===source),v);
  else assert.equal(n.sources.length,2); // Do not inflate evidence from a shared story.
  assert.ok([n.sunni,n.shia,n.test].join(" ").includes(phrase),v);
  assert.ok((n.related??[]).length>=1,v);
  assert.equal(verseIndex().filter(r=>r.ref===v&&r.note).length,1,v);
 }
});
