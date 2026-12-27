import manifest from "./library-works.json";
import ranges from "./library-ranges.json";
import {westernDigits} from "./quran-reference";

export const library=manifest;
export type Work=typeof manifest.works[number];
const volumeIndex=new Map(manifest.works.flatMap(work=>work.volumes.map(volume=>[volume.pointer,{work,volume}] as const)));
const totals=new Map<number,number>();
for(const [v,,,low,high] of ranges)totals.set(v,(totals.get(v)??0)+high-low+1);
export const sizeOf=(work:Work)=>work.volumes.reduce((n,v)=>n+(totals.get(v.pointer)??0),0);
export function normalizeTitle(s:string){
 return westernDigits(s).normalize("NFD").toLowerCase().replace(/[\p{M}ʿʾ’'ʻـ]/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
export const atVolume=(n:number)=>volumeIndex.get(n);
export function findWorks(q:string){
 const terms=normalizeTitle(q).split(" ");
 return manifest.works.filter(b=>{
   const name=normalizeTitle([b.title,b.arabic,b.author,b.translator].join(" "));
   return terms.every(t=>name.includes(t));
 });
}
export function parsePointer(s:string){
 const key=westernDigits(s.trim()).replace(/\s*[:./]\s*/g,"/");
 return /^\d{1,4}(\/\d{1,4}){0,3}$/.test(key)?key.split("/").map(Number):[];
}
export function listVolume(pointer:number[],page:number){
 const [volume,section,chapter,report]=pointer;
 const count=24,offset=(page-1)*count,ids:string[]=[];
 let total=0;
 const bookSections=new Set<number>(),chapters=new Set<number>();
 if(atVolume(volume))for(const [v,s,c,lo,hi] of ranges){
   if(v!==volume)continue;
   bookSections.add(s);
   if(section!==undefined&&section!==s)continue;
   chapters.add(c);
   if(chapter!==undefined&&chapter!==c)continue;
   if(report!==undefined&&(report<lo||report>hi))continue;
   const first=report??lo,last=report??hi;
   for(let n=Math.max(first,first+offset-total);n<=last&&n<first+offset+count-total;n++)
     ids.push([v,s,c,n].join("/"));
   total+=last-first+1;
 }
 return {ids,total,pages:Math.ceil(total/count),sections:[...bookSections],chapters:[...chapters]};
}
