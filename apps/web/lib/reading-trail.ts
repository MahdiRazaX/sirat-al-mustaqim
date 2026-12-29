import {chapters} from "./chapters";
export type Visit={href:string;label:string};
export function validPlace(href:string){
  const v=/^\/quran\/\?surah=(\d{1,3})&ayah=(\d{1,3})$/.exec(href);
  if(v)return Number(v[2])>0&&Number(v[2])<=(chapters[Number(v[1])-1]?.ayahCount??0);
  return /^\/book\/[a-z0-9-]{1,70}\/$/.test(href)||/^\/(?:mizan|dalalah|turath\/(?:reports|dossiers|witnesses))\/[a-z0-9-]+\/$/.test(href)||
    /^\/research\/\?(?:path=[a-z-]+&step=[1-9]|view=compare&study=[a-z0-9-]+(?:&mode=(?:sunni|shia|quran|authenticated))?)$/.test(href);
}
export function trail(raw:string|null):Visit[]{
  try{
    const data:unknown=JSON.parse(raw??"[]");
    if(Array.isArray(data))return data.filter(x=>x&&typeof x.href==="string"&&validPlace(x.href)&&
      typeof x.label==="string"&&x.label.trim()&&x.label.length<=240).slice(0,20);
  }catch{/* Read corrupt browser storage as empty. */}
  return [];
}
export function advance(raw:string|null,place:Visit){
  const items=trail(raw);
  if(!validPlace(place.href)||!place.label.trim()||place.label.length>240)return items;
  const chapter=(href:string)=>href.startsWith("/quran/")?href.split("&")[0]:"";
  return [place,...items.filter(x=>x.href!==place.href&&(!chapter(x.href)||chapter(x.href)!==chapter(place.href)))].slice(0,20);
}
