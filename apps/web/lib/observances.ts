import catalogue from "./observances-data.json";

export const categories:Record<string,string>={
  birth:"Births",death:"Martyrdoms & passing",other:"Occasions",dua:"Dua & worship",
  ziyarat:"Ziyarat",quran:"Quran",history:"History"
};
export type Category="birth"|"death"|"other"|"dua"|"ziyarat"|"quran"|"history";

export type Observance={
  id:string; title:string; heading:string; arabic:string; category:Category;
  month:number; rule:string; line:number; source:string|null; variants:string[]; evening:boolean;
};
export type HijriDate={year:number;month:number;day:number};
export type Occurrence=HijriDate & {date:string;hijri:string;event:Observance};
export type CalendarDay={date:string;items:Occurrence[]};

export const months=catalogue.months;
// Both endpoints are included. The final month ends at the publication horizon.
export const hijriMonths=catalogue.periods;
export const observances:Observance[]=catalogue.entries.map(row=>{
  if(!Object.hasOwn(categories,row.category))throw new Error("Unknown observance category");
  const {id,title,heading,arabic,month,rule,line,source,variants,evening}=row;
  return {id,title,heading,arabic,category:row.category as Category,month,rule,line,source,variants,evening};
});

const dayLength=86400000;
const isoDay=(t:number)=>new Date(t).toISOString().slice(0,10);
function isCivilDay(date:string){
  if(!/^\d{4}-\d\d-\d\d$/.test(date))return false;
  const time=Date.parse(date);
  return Number.isFinite(time)&&isoDay(time)===date;
}

// The time zone selects the reader's current civil day only. A date from the
// calendar is a local label and must never be projected as a midnight instant.
export function localDay(now=new Date(),timeZone?:string):string{
  const fmt=new Intl.DateTimeFormat("en-US",{
    year:"numeric",month:"2-digit",day:"2-digit",calendar:"gregory",numberingSystem:"latn",timeZone
  });
  const fields=Object.fromEntries(fmt.formatToParts(now).map(({type,value})=>[type,value]));
  return fields.year+"-"+fields.month+"-"+fields.day;
}

export function hijriDate(date:string):HijriDate|null{
  if(!isCivilDay(date))return null;
  const period=hijriMonths.find(p=>date>=p.start&&date<=p.end);
  if(!period)return null;
  return {year:period.year,month:period.month,day:1+(Date.parse(date)-Date.parse(period.start))/dayLength};
}

export const occurrences:Occurrence[]=catalogue.entries.flatMap((row,index)=>{
  const event=observances[index];
  const night=event.rule.startsWith("Night of ");
  return row.dates.map(date=>{
    // A named night's displayed civil date is already its starting evening.
    // Laylat al-Raghaib is explicitly Thursday evening in the recurrence.
    const named=hijriDate(night?isoDay(Date.parse(date)+dayLength):date);
    if(!named||named.month!==event.month)throw new Error("Civil date outside the named month for "+event.id);
    const hijri=(night?"Night of ":"")+named.day+" "+months[named.month-1]+" "+named.year;
    return {...named,hijri,date,event};
  });
}).sort((a,b)=>a.date.localeCompare(b.date)||Number(a.event.evening)-Number(b.event.evening));

export function groupDates(rows:readonly Occurrence[]):CalendarDay[]{
  const grouped=new Map<string,CalendarDay>();
  for(const item of rows){
    let group=grouped.get(item.date);
    if(!group){
      group={date:item.date,items:[]};
      grouped.set(item.date,group);
    }
    group.items.push(item);
  }
  return Array.from(grouped.values()).sort((a,b)=>a.date.localeCompare(b.date));
}
const dates=groupDates(occurrences);

/** At most count distinct local dates, including all of today's entries. */
export function nextDates(today:string,count=3):CalendarDay[]{
  if(!isCivilDay(today)||!Number.isSafeInteger(count)||count<1)return [];
  const start=dates.findIndex(d=>d.date>=today);
  return start===-1?[]:dates.slice(start,start+count);
}
