/** Public catalogue metadata only. See docs/adr/0022-connected-readings.md. */
import {readFile,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
const [books,...files]=process.argv.slice(2);
assert.ok(books&&files.length===4,"Pass the v1 books response, three hadith sitemaps and the verse sitemap");
const {data,meta}=JSON.parse(await readFile(books,"utf8"));
assert.equal(meta.license,"CC BY 4.0");
assert.equal(meta.attribution,"Thaqalayn (Stichting Thaqalayn)");
const credit=(v)=>{assert.ok(typeof v==="string"&&v.trim()&&v.length<400);return v};
const volumes=new Map();
const works=data.map(b=>{
  const volumesInBook=b.volumes.map(v=>{
    assert.ok(/^[1-9]\d*$/.test(v.url_pointer)&&Number.isInteger(v.number));
    const pointer=Number(v.url_pointer);
    assert.ok(!volumes.has(pointer));
    volumes.set(pointer,true);
    return {pointer,number:v.number};
  });
  assert.equal(b.url,"https://thaqalayn.com/book/"+volumesInBook[0].pointer);
  return {title:credit(b.name_en),arabic:credit(b.name_ar),author:credit(b.author.name_en),translator:b.translator?credit(b.translator.name_en):"",url:b.url,volumes:volumesInBook};
});
const keys=new Set(),ar=new Set(),ayah=new Set();
for(const file of files){
  const xml=await readFile(file,"utf8");
  assert.ok(xml.includes("</urlset>"));
  for(const [,url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)){
    const m=/^https:\/\/thaqalayn\.com\/(ar\/|ur\/)?hadith\/(\d+\/\d+\/\d+\/\d+)$/.exec(url);
    if(m){
      assert.ok(volumes.has(Number(m[2].split("/")[0])));
      if(!m[1]){assert.ok(!keys.has(m[2]));keys.add(m[2])}
      else if(m[1]==="ar/")ar.add(m[2]);
    }else if(url.startsWith("https://thaqalayn.com/quran/"))ayah.add(url.slice(28));
    else assert.ok(/^https:\/\/thaqalayn\.com\/(ar|ur|fa)\/quran\//.test(url),url);
  }
}
assert.deepEqual(ar,keys);
assert.equal(ayah.size,6236);
const chapters=new Map();
for(const key of keys){
 const [v,s,c,n]=key.split("/").map(Number);
 const group=[v,s,c].join("/");
 if(!chapters.has(group))chapters.set(group,[]);
 chapters.get(group).push(n);
}
// Only compress adjacent, explicitly present numbers. Gaps remain separate ranges.
const ranges=[];
for(const [group,items] of chapters){
 let last=-2;
 for(const n of items.sort((a,b)=>a-b)){
   if(n===last+1)ranges.at(-1)[4]=n;
   else ranges.push([...group.split("/").map(Number),n,n]);
   last=n;
 }
}
const checksum=set=>createHash("sha256").update([...set].sort().join("\n")).digest("hex");
const manifest={provider:meta.attribution,license:meta.license,checked:"2026-12-27",count:keys.size,checksum:checksum(keys),verseChecksum:checksum(ayah),works};
await writeFile("apps/web/lib/library-works.json",JSON.stringify(manifest,null,2)+"\n");
await writeFile("apps/web/lib/library-ranges.json","[\n"+ranges.map(a=>"  "+JSON.stringify(a)).join(",\n")+"\n]\n");
console.log(works.length,volumes.size,keys.size,ranges.length,ayah.size,[...ayah].slice(0,3));
