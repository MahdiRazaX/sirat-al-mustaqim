import {observances,type Observance} from "./prophet-observances";
import {topics} from "./topics";
import {household} from "./household";
import {events} from "./history";
import {prophetRecords} from "./prophet-records";
import {hijriMonths,normalizeReading} from "./hijri";
import {readingConnection,type CalendarConnection} from "./calendar-crosswalk";

export const dates=[...observances].sort((a,b)=>a.month-b.month||a.day-b.day);
export const calendarLink=(id:string)=>"/calendar/readings/?event="+encodeURIComponent(id);
export const hijriLabel=(item:Observance)=>item.dateRule==="first-thursday-evening"?"First Thursday evening of Rajab":item.day+" "+hijriMonths[item.month-1][0];
export type DateEntry=Observance&{links:{text:string;href:string}[];terms:string;connection?:CalendarConnection};

export function linkedDate(item:Observance):DateEntry{
 const links:{text:string;href:string}[]=[];
 const terms=[item.title,item.id,item.kind,item.note,...hijriMonths[item.month-1]];
 const add=(text:string,href:string)=>{links.push({text,href});terms.push(text)};
 for(const ref of item.verses??[])add("Quran "+ref,"/quran/"+ref.replace(":","/")+"/");
 for(const id of item.prophets??[]){
  const p=prophetRecords.find(p=>p.id===id);
  if(p){add("Life of "+p.name,"/prophets/"+id+"/");terms.push(p.aliases,p.arabic)}
 }
 for(const id of item.people??[]){
  const person=household.find(p=>p.id===id);
  if(person){add(person.name,person.href);terms.push(person.arabic,...person.aliases)}
 }
 if(item.event){
  const event=events.find(e=>e[5]===item.event);
  if(event)add("Timeline · "+event[1],"/timeline/#"+event[5]);
 }
 for(const id of item.studies??[]){
  const study=topics.find(s=>s.id===id);
  if(study)add("Mizan · "+study.name,"/mizan/"+id+"/");
 }
 if(item.reading)add("Read in Turath",item.reading);
 return {...item,links,connection:readingConnection(item.id),terms:normalizeReading(terms.join(" "))};
}
