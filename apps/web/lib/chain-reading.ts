import {createHash} from "node:crypto";
import type {cumulative} from "./cumulative";
import records from "./chain-readings.json";
import seals from "./chain-pins.json";

export const chainIndex="/turath/chains/";
export const chainStudies=records.studies.map(s=>s.id);
type Data=typeof records;
type Review=ReturnType<typeof cumulative>;
type Card=Data["studies"][number];
type Source={name:string;url:string};
type Report=Data["reports"]["meal"];
type Profile=Data["people"]["abu"];
const pins:Record<string,string>=seals;

function resolve<T>(keys:string[],table:Record<string,T>){
  return keys.flatMap(id=>Object.hasOwn(table,id)?[{id,...table[id]}]:[]);
}

// Never show an old reading alongside a changed assessment or a different citation.
export function chainReading(note:Review, data:Data=records){
  if(!note||note.status!=="Open")return null;
  const matches=data.studies.filter(row=>row.id===note.id);
  if(matches.length!==1)return null;
  const card:Card=matches[0];
  const reports=resolve<Report>(card.reports,data.reports);
  const people=resolve<Profile>(card.people,data.people);
  if(reports.length!==card.reports.length||people.length!==card.people.length||
    !["Sunni","Twelver Shia"].every(t=>reports.some(r=>r.tradition===t)))return null;
  const keys=[...new Set([...card.sources,...reports.flatMap(r=>[r.source,...r.sources]),...people.flatMap(p=>p.sources)])];
  const links=resolve<Source>(keys,data.sources);
  if(links.length!==keys.length||links.some(s=>!s.name||!s.url.startsWith("https://")))return null;
  const snapshot=[note.id,note.status,note.pin,note.reason,note.refs,card,reports,people,links];
  if(createHash("sha256").update(JSON.stringify(snapshot)).digest("hex")!==pins[note.id])return null;
  return {card,reports,people,links};
}
export type ChainReading=NonNullable<ReturnType<typeof chainReading>>;

export function sharedNames(paths:string[][]){
  const counts=new Map<string,number>();
  for(const path of paths)for(const name of new Set(path))counts.set(name,(counts.get(name)??0)+1);
  return new Set([...counts].filter(([,n])=>n>1).map(([name])=>name));
}
