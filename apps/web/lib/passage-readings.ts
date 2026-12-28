import data from "./checked-passages.json";
import {reportKey} from "./report-path";

export const passages=new Map(data.passages.map(p=>[p.id,p]));
export const comparisons=new Map(data.comparisons.map(c=>[c.study,c]));
export const linkedReadings=[...comparisons.values()].map(c=>({
  ...c, sources:c.ids.map(id=>{
    const p=passages.get(id);
    if(!p)throw new Error("Missing passage "+id);
    const key=reportKey(p.url);
    if(key&&key!==p.id)throw new Error("Mismatched passage "+id);
    return {...p,key};
  })
}));
const indexed=new Map(linkedReadings.map(c=>[c.study,c]));
export function passageReading(id:string,revision:string){
  const c=indexed.get(id);
  return c?.revision===revision?c:undefined;
}
