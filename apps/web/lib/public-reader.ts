import crossReadings from "./cross-readings.json";
import {additionalEditions} from "./expanded";
import snapshot from "./edition.json";
import {createHash} from "node:crypto";
import {validUpdates} from "./research-updates";

interface Verse {surah:number;ayah:number;locator:string;text:string;textSha256:string;en:string}
interface Edition {
  id:string; issued:string; verse:string; question:string; claim:string; method:string; digest:string;
  analysis:{answer:string;challenge:string;test:string;model:string;scope:string};
  citations:{id:string;locator:string;edition:string;work:string;tradition:string}[];
}
const {source,surahs,english,verses,editions:baseline}=snapshot as unknown as {
  source:object;surahs:{number:number;ayahCount:number}[];english:Record<string,string>;verses:Verse[];editions:Edition[];
};
// The licensed snapshot stays byte-for-byte intact. New link-only studies are separate.
const editions:Edition[]=[...(baseline ?? []),...additionalEditions];
export const released=baseline?.length===50 && editions.length===100 &&
  new Set(editions.map(e=>e.id)).size===100 && verses?.length===6236;
function study(r:Edition){
  const [surah,ayah]=r.verse.split(":").map(Number);
  return {id:r.id,surah,ayah,title:r.question,scope:r.claim,comparison:r.analysis.answer,method:r.method,
    review:"pending",references:r.citations.map(c=>({...c,question:c.work+" · "+c.locator}))};
}
const normalize=(text:string):string[]=>text.toLowerCase().match(/[a-z0-9]+/g)??[];
const index=verses?.map(v=>{
  const key=v.surah+":"+v.ayah;
  const studies=editions.filter(e=>e.verse===key).map(e=>e.id);
  const contexts=crossReadings.filter(c=>c.verse===key).map(c=>({study:c.parent,surah:v.surah,ayah:v.ayah,target:"related"}));
  return {v,tokens:normalize(v.en),studies,contexts};
});
export function publicSearch(terms:string,phrase:boolean,scope:string,page:number,chapter:number|null){
  const words=normalize(terms);
  const matches=index.filter(({v,tokens})=>(!chapter||v.surah===chapter)&&words.length &&
    (phrase?(" "+tokens.join(" ")+" ").includes(" "+words.join(" ")+" "):words.every(w=>tokens.includes(w))));
  const linked=matches.filter(x=>x.studies.length);
  const selection=scope==="linked"?linked:scope==="all"?matches:[];
  return {...english,total:matches.length,linked:linked.length,manuscripts:0,
    verses:selection.slice((page-1)*10,page*10).map(({v,studies,contexts})=>({surah:v.surah,ayah:v.ayah,text:v.en,studies,contexts,witnesses:null}))};
}
export function publicChapter(surah:number,ayah:number|null){
  const selected=verses.filter(v=>v.surah===surah&&(!ayah||v.ayah===ayah));
  if(!selected.length)return null;
  return {configured:true,status:"staged",contexts:index.filter(x=>x.v.surah===surah&&(!ayah||x.v.ayah===ayah)).flatMap(x=>x.contexts),source,surahs,surah:surahs[surah-1],
    verses:selected.map(({surah,ayah,text,textSha256,locator})=>({surah,ayah,text,textSha256,locator})),
    english:{...english,verses:selected.map(v=>({surah,ayah:v.ayah,text:v.en}))},
    studies:editions.map(study).filter(s=>s.surah===surah&&(!ayah||s.ayah===ayah))};
}
export function publicLocate(hash:string){
  return verses.filter(v=>v.textSha256===hash).map(({surah,ayah})=>({surah,ayah}));
}
export async function publicResearch(){
  let current=editions;
  let feedAvailable=false;
  try{
    // Use the unambiguous branch ref and isolate this release from earlier cached feed responses.
    const response=await fetch("https://raw.githubusercontent.com/MahdiRazaX/sirat-al-mustaqim/refs/heads/main/research/editions/updates.json?reader=a9478eae987a",
      {next:{revalidate:300},signal:AbortSignal.timeout(3000),redirect:"error"});
    if(response.ok){
      const changes=validUpdates(await response.json(),editions);
      current=editions.map(r=>{
        const update=changes.find(x=>x.id===r.id);
        if(!update)return r;
        const digest=createHash("sha256").update(JSON.stringify(update)).digest("hex");
        return {...r,digest,issued:update.issued,analysis:{...r.analysis,...update.analysis}};
      });
      feedAvailable=true;
    }
  }catch{ /* Fall back to the bundled published edition only. */ }
  return {status:"staged",feedAvailable,editions:current,studies:current.map(study),heritage:[]};
}
