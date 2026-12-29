import {hijriDate, months, type Observance, type Occurrence} from "./observances";

const full=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
const short=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",timeZone:"UTC"});
export const civilLabel=(iso:string,compact=false)=>(compact?short:full).format(new Date(iso));
export const namedMonth=(m:number,y:number)=>months[m-1]+" "+y;
export const monthKey=(m:number,y:number)=>y+"-"+String(m).padStart(2,"0");
export const dateLink=(day:string)=>"/calendar/?date="+day;
export const occasionLink=(id:string,date?:string)=>"/calendar/"+id+"/"+(date?"?date="+date:"");
export const matchDate=(date:string)=>hijriDate(date)?date:"";
export function occasionKey(value:string){
 return value.normalize("NFKD").toLowerCase().replace(/[٠-٩۰-۹]/gu,c=>String(c.charCodeAt(0)%16))
   .replace(/[\p{M}ـ’ʿʾ']/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim()
   .replace(/ghadeer/g,"ghadir").replace(/mubah(il|el|al)ah?/g,"mubahilah").replace(/hus+[ae][iy]?n/g,"husayn")
   .replace(/fatimah/g,"fatima").replace(/kadhim/g,"kazim").replace(/ridha/g,"rida");
}
export function occasionMatches(e:Observance,q:string){
 const v=occasionKey(q);
 if(!v)return !q.trim();
 const hay=occasionKey([e.title,e.arabic,e.rule,e.heading,e.id,months[e.month-1]].join(" "));
 return v.split(" ").every(k=>hay.includes(k));
}
export function chosenOccurrence(rows:Occurrence[],date:string,today:string){
 return rows.find(r=>r.date===date)??rows.find(r=>r.date>=today)??rows.at(-1);
}
export function monthCells(start:string,end:string){
 const first=new Date(start).getUTCDay();
 const n=1+(Date.parse(end)-Date.parse(start))/86400000;
 return Array.from({length:Math.ceil((first+n)/7)*7},(_,k)=>k<first||k>=first+n?"":new Date(Date.parse(start)+(k-first)*86400000).toISOString().slice(0,10));
}
