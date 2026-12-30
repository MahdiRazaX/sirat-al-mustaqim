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
