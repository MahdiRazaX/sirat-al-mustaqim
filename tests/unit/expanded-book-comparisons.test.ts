import assert from "node:assert/strict";
import {test} from "node:test";
import {closeReadings} from "../../apps/web/lib/edition-matches";
import {guideComparisonsByVerse} from "../../apps/web/lib/guide-comparisons";
import {researchGuides,guidePath} from "../../apps/web/lib/turath-paths";
import originals from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";

const cases=[
 ["saduq-one-god","https://sunnah.com/muslim:179a","independent eyewitnesses"],
 ["forty-repentance","https://sunnah.com/tirmidhi:3537","ḥasan gharīb"],
 ["risalat-al-huquq","https://sunnah.com/bukhari:6014","chain for the whole treatise"],
 ["hilli-imamate","https://sunnah.com/bukhari:7144","named weak judgment"],
 ["tabatabai-quran-islam","https://sunnah.com/bukhari:335","editorial connections"],
 ["subhani-hujurat","https://sunnah.com/bukhari:2704","not a fresh independent witness"],
] as const;

test("six expanded book comparisons preserve edition, exact witnesses, limits and reverse verse paths",()=>{
 for(const [id,url,phrase] of cases){
  const g=expanded.find(g=>g.id===id)!;
  const r=closeReadings.guides[id];
  assert.ok(g&&r,id);
  assert.equal(researchGuides.filter(x=>x.id===id).length,1);
  assert.ok(r.sources.some(x=>x.url===g.url),id);
  assert.ok(r.sources.some(x=>x.url===url&&x.locator.length>10),id);
  assert.ok((r.reading+" "+r.challenge).includes(phrase),id);
  assert.ok(r.sources.every(x=>x.url.startsWith("https://")&&x.locator&&x.name),id);
  for(const v of g.verses)assert.ok(guideComparisonsByVerse.get(v)?.some(x=>x.href===guidePath(g)),id+" "+v);
 }
 assert.equal(Object.keys(closeReadings.guides).length,54);
 assert.equal([...originals,...expanded].filter(x=>closeReadings.guides[x.id]).length,30);
 assert.equal(originals.filter(x=>closeReadings.guides[x.id]).length,22);
 assert.equal(expanded.filter(x=>closeReadings.guides[x.id]).length,8);
});
