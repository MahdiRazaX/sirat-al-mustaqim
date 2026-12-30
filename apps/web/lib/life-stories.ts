import early from "./early-lives.json";
import {people} from "./history";
import data from "./life-stories.json";
import {household} from "./household";

export type LifeStory={
 identity:string;intro:string;
 periods:{when:string;title:string;text:string;refs:number[];verses:string[]}[];
 legacy:string;legacyRefs:number[];related:string[];
 sources:{name:string;locator:string;url:string}[];
};
export const lives:Record<string,LifeStory>=data;
export const periodId=(n:number)=>"life-period-"+(n+1);
export const momentsByVerse=new Map<string,{label:string;href:string}[]>();
for(const p of household){
 lives[p.id].periods.forEach((part,i)=>{
  for(const verse of part.verses){
   const moments=momentsByVerse.get(verse)??[];
   moments.push({label:p.name+" · "+part.title,href:p.href+"#"+periodId(i)});
   momentsByVerse.set(verse,moments);
  }
 });
}

for(const [id,bio] of Object.entries(early)){
 const person=people.find(p=>p.id===id);
 if(!person)continue;
 bio.episodes.forEach((e,i)=>{
  if(!("verses" in e)||!Array.isArray(e.verses))return;
  for(const ref of e.verses){
   const moments=momentsByVerse.get(ref)??[];
   moments.push({label:person.short+" · "+e.title,href:"/people/"+id+"/#period-"+(i+1)});
   momentsByVerse.set(ref,moments);
  }
 });
}
