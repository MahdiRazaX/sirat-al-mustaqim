import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {validUpdates} from "../apps/web/lib/research-updates.ts";
const origin="https://sirat-al-mustaqim.vercel.app";
const catalogue=JSON.parse(await readFile("research/editions/catalogue.json","utf8"));
const changes=validUpdates(JSON.parse(await readFile("research/editions/updates.json","utf8")),catalogue);
async function get(path){
  const response=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(25000)});
  assert.ok(response.ok,path+" failed with "+response.status);
  return path.startsWith("/api/")?response.json():response.text();
}
for(const path of ["/","/mizan/","/turath/","/quran/","/search/"])assert.match(await get(path),/Ṣirāṭ/);
const {editions,studies,heritage}=await get("/api/research/source-preview/");
assert.equal(editions.length,100);
assert.equal(studies.length,100);
assert.deepEqual(heritage,[]);
for(const r of catalogue){
  const latest=changes.find(c=>c.id===r.id);
  const item=editions.find(e=>e.id===r.id);
  assert.deepEqual(item.citations,r.citations);
  if(!latest)assert.equal(item.digest,r.digest);
  assert.equal(item.analysis.answer,latest?.analysis.answer??r.analysis.answer);
  assert.ok(!studies.find(s=>s.id===r.id).guide);
}
const q=await get("/api/quran/source-preview/?surah=2&ayah=255");
assert.equal(q.surahs.reduce((n,s)=>n+s.ayahCount,0),6236);
assert.equal(q.english.verses.length,1);
const search=await get("/api/quran/search/?q=slumber&scope=linked");
assert.ok(search.verses.some(v=>v.studies.includes("ayat-al-kursi")));
console.log("Public site verified · 100 editions · 6,236 verse inventory · English search and research links");
