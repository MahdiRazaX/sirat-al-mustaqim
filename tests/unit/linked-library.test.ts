import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {library,parsePointer,listVolume,findWorks,sizeOf} from "../../apps/web/lib/library";
import {keyOf,boundaries,buildTextIndex,openingChapters} from "../../apps/web/lib/text-study";
import {studies} from "../../apps/web/lib/theme-studies";
import {chapters} from "../../apps/web/lib/chapters";
import {topics} from "../../apps/web/lib/topics";
import {stories,storySources} from "../../apps/web/lib/stories";
import {verseLinks} from "../../apps/web/components/explore-entry";

const digest=(keys:string[])=>createHash("sha256").update(keys.sort().join("\n")).digest("hex");
test("each credited catalogue volume expands to exactly the published set of identifiers",()=>{
 const set=new Set<string>();
 assert.equal(library.works.length,24);
 assert.equal(library.works.reduce((n,b)=>n+sizeOf(b),0),40496);
 for(const work of library.works){
   assert.ok(work.author&&work.translator&&work.arabic&&work.title);
   for(const {pointer} of work.volumes){
     const {pages,total}=listVolume([pointer],1);
     const items=Array.from({length:pages},(_,i)=>listVolume([pointer],i+1)).flatMap(x=>x.ids);
     assert.equal(items.length,total);
     for(const id of items){assert.ok(!set.has(id));set.add(id)}
   }
 }
 assert.equal(set.size,library.count);
 assert.equal(digest([...set]),library.checksum);
 for(const source of [...studies.flatMap(s=>s.sources.map(([,url])=>url)),...Object.values(storySources).map(s=>s.url)]){
   const match=/^https:\/\/thaqalayn.com\/(?:ar\/)?hadith\/(.*)$/.exec(source);
   if(match)assert.ok(set.has(match[1]),source);
 }
});
test("links resolve by work, Arabic digits and detail without inventing missing numbers",()=>{
 assert.equal(findWorks("الكافي")[0].title,"Al-Kāfi");
 assert.equal(findWorks("al kafi")[0].arabic,"الكافي");
 assert.deepEqual(listVolume(parsePointer("١/٤/١٣/٥"),1).ids,["1/4/13/5"]);
 assert.deepEqual(listVolume(parsePointer("1/4/13/999"),1).ids,[]);
 assert.deepEqual(listVolume(parsePointer("https://invalid"),1).ids,[]);
 assert.deepEqual(parsePointer("1/4/13/5/6"),[]);
 assert.equal(listVolume([1,4,13],1).ids.length,6);
});
test("the six commentary routes are well-formed for all Quran references in the verse sitemap",()=>{
 const refs=chapters.flatMap(c=>Array.from({length:c.ayahCount},(_,i)=>c.number+"/"+(i+1)));
 assert.equal(refs.length,6236);assert.equal(digest(refs),library.verseChecksum);
 for(const k of refs){
   const links=verseLinks(k.replace("/",":"));
   assert.equal(new Set(links.map(v=>v[1])).size,6);
   assert.ok(links.every(a=>new URL(a[1]).protocol==="https:"));
 }
 assert.equal(openingChapters.length,29);
});
test("all new readings have specific evidence, counterarguments and working study links",()=>{
 assert.equal(studies.length,16);
 assert.equal(studies.filter(s=>s.comparison).length,4);
 assert.equal(new Set(studies.map(s=>s.id)).size,studies.length);
 for(const s of studies){
   assert.ok(s.sources.length>=2&&s.sources.every(([label,url])=>label.length>6&&new URL(url).protocol==="https:"));
   assert.ok(s.related.every(id=>topics.some(t=>t.id===id)),s.id);
   if(s.comparison){
     const entries=s.comparison.entries;
     assert.equal(new Set(entries.map(([url])=>url)).size,2);
     assert.ok(entries.every(([url,note])=>s.sources.some(a=>a[1]===url)&&note.length>40));
   }
   for(const key of s.verses){const [a,b]=key.split(":").map(Number);assert.ok(b>0&&b<=chapters[a-1].ayahCount)}
   for(const note of [s.shia,s.sunni,s.argument,s.limit,s.scene])assert.ok(note.length>58,s.id);
 }
 assert.equal(stories.flatMap(s=>s.chapters.flatMap(c=>c.entries)).length,44);
});
test("an index counts repeated occurrences independently of verse count without altering witnesses",()=>{
 const make=(ayah:number,text:string)=>({surah:1,ayah,text,en:"Illustrative syntax only"});
 const input=[make(1,"أَبْ سَتْ أب ست ۚ"),make(2,"كل ٱب ست"),make(3,"اب")];
 const serialized=JSON.stringify(input);
 const index=buildTextIndex(input);
 assert.equal(keyOf("إِب"),"اب");
 assert.equal(index.pairs.length,1);
 assert.equal(index.pairs[0].list.length,2);
 const x=boundaries("اب ست",index.rows);
 assert.equal(x.occurrences,3);assert.equal(x.left.get(""),1);assert.equal(x.right.get(""),2);
 assert.equal(index.lookup("سَت").length,2);
 assert.equal(index.lookup("!").length,0);assert.equal(JSON.stringify(input),serialized);
});
