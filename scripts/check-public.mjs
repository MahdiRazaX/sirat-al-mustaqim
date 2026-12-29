import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {validUpdates} from "../apps/web/lib/research-updates.ts";
const origin="https://sirat-al-mustaqim.vercel.app";
const catalogue=JSON.parse(await readFile("research/editions/catalogue.json","utf8"));
const readings=JSON.parse(await readFile("apps/web/lib/rereadings.json","utf8"));
const sources=JSON.parse(await readFile("apps/web/lib/supplemental-sources.json","utf8"));
const changes=validUpdates(JSON.parse(await readFile("research/editions/updates.json","utf8")),catalogue);
async function get(path){
  const response=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(25000)});
  assert.ok(response.ok,path+" failed with "+response.status);
  return path.startsWith("/api/")?response.json():response.text();
}
for(const path of ["/","/mizan/","/turath/","/quran/","/search/","/turath/readings/"])assert.match(await get(path),/Ṣirāṭ/);
const sitemap=await get("/sitemap.xml");
const paths=Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),match=>{
 const url=new URL(match[1]);
 assert.equal(url.origin,origin);
 return url.pathname;
});
assert.equal(new Set(paths).size,paths.length);
assert.equal(paths.filter(p=>/^\/quran\/\d+\/\d+\/$/.test(p)).length,6236);
assert.ok(paths.filter(p=>p.startsWith("/turath/reading/")).length>=352);
assert.equal(paths.filter(p=>/^\/timeline\/household\/[^/]+\/$/.test(p)).length,14);
const calendar=JSON.parse(await readFile("apps/web/lib/observances-data.json","utf8"));
assert.equal(paths.filter(p=>/^\/calendar\/[^/]+\/$/.test(p)&&p!=="/calendar/readings/").length,calendar.entries.length);
for(const e of calendar.entries)assert.ok(paths.includes("/calendar/"+e.id+"/"),e.id);
assert.equal(paths.filter(p=>/^\/quran\/stories\/[^/]+\/$/.test(p)).length,39);
for(const [path,marker] of [["/","Upcoming dates"],["/calendar/","Shia calendar"],
 ["/calendar/mubahilah/","/turath/reading/hayat-mubahilah-days/"],
 ["/quran/stories/","Quran story index"],["/quran/stories/mubahilah/","/quran/3/61/"],
 ["/timeline/imams/","Imamate"],["/timeline/prophets/","/quran/stories/"]]){
 assert.ok((await get(path)).includes(marker),path);
}
assert.ok(!paths.some(p=>/^\/(api|review|contribute)\//.test(p)));
for(const [path,phrase] of [["books","al-Riḍā"],["duas","Kumayl"],["ziyarat","ʿĀshūrāʾ"]]){
 const markup=await get("/turath/"+path+"/");
 assert.ok(markup.includes(phrase)&&markup.includes("https://al-islam.org/"),path);
}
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
  const study=studies.find(s=>s.id===r.id);
  assert.ok(!study.guide);
  const review=readings.find(a=>a.id===r.id);
  const ids=review.base===item.digest?review.refs:[];
  const additional=study.references.filter(ref=>!item.citations.some(c=>c.id===ref.id));
  assert.deepEqual(additional.map(ref=>ref.id),ids,r.id);
  for(const ref of additional){
    const original=sources.find(s=>s.id===ref.id);
    assert.deepEqual(ref,{...original,question:original.note},r.id+" "+ref.id);
  }
}
const q=await get("/api/quran/source-preview/?surah=2&ayah=255");
assert.equal(q.surahs.reduce((n,s)=>n+s.ayahCount,0),6236);
assert.equal(q.english.verses.length,1);
const search=await get("/api/quran/search/?q=slumber&scope=linked");
assert.ok(search.verses.some(v=>v.studies.includes("ayat-al-kursi")));
for(const [path,marker] of [
  ["/contribute/?study=mubahilah","Prepare a contribution"],
  ["/review/","Review contributions"],
  ["/quran/3/61/","/turath/dossiers/mubahilah/"],
  ["/quran/114/6/","114:6"],
  ["/timeline/household/","Fourteen lives"],
  ["/timeline/household/hadi/","254 AH"],
  ["/turath/reading/hayat-mubahilah-days/","The delegation from Najran"],
  ["/turath/dossiers/","Evidence dossiers"],
  ["/research/?view=compare&study=mubahilah","3:61"],
  ["/explore/?ref=24:35","Words in this verse"],
  ["/explore/?view=pairs","8,842"],
  ["/explore/light/","24:35"],
  ["/explore/trusts/","https://sunnah.com/malik/46/3"],
  ["/explore/household/","https://sunnah.com/muslim:2408d"],
  ["/explore/fatima/","https://sunnah.com/bukhari:3092"],
  ["/explore/paper/","https://sunnah.com/bukhari:4431"],
  ["/turath/library/","40,496"],
  ["/turath/library/?q=1%2F4%2F13%2F5","https://thaqalayn.com/hadith/1/4/13/5"],
  ["/turath/stories/karbala/","Karbala"],
  ["/mizan/mubahilah/","3:61"],
]){
  assert.ok((await get(path)).includes(marker),path+" missing "+marker);
}
for(const study of ["mubahilah","reading-trusts"]){
 const notes=await get("/api/community/published/?study="+study);
 const allowed=new Set(["id","study","withdrawn","reason","research","published","kind","claim","objection","title","author","edition","locator","url"]);
 assert.ok(Array.isArray(notes)&&notes.every(n=>n.study===study&&Object.keys(n).every(k=>allowed.has(k))&&(!n.withdrawn||!("claim" in n))));
}
async function anonymous(action){
 return fetch(origin+"/api/community/"+action+"/",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json"},body:"{}",redirect:"error",signal:AbortSignal.timeout(25000)});
}
const access=await anonymous("me");
assert.equal(access.status,200);
assert.match(access.headers.get("cache-control")||"",/no-store/);
assert.deepEqual(await access.json(),{enabled:true,signedIn:false,role:null,receipts:[]});
for(const action of ["queue","submit","decide"])assert.equal((await anonymous(action)).status,401);
const cron=await fetch(origin+"/api/community/research-cron/",{redirect:"error",signal:AbortSignal.timeout(25000)});
assert.equal(cron.status,401);
console.log("Verified sitemap · "+paths.length+" distinct URLs · protected research scheduler");
console.log("Community verification passed · access controls · public projection");
console.log("Public site verified · 100 editions · 6,236 verses · English search · word index · reports · history · Mizan · Quran stories · calendar");
