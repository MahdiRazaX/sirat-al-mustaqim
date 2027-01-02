// Civil (tabular) Hijri, Friday epoch. Day numbers represent daytime calendar
// labels, never a sighting, a local sunset or a timestamp of a past event.
export const hijriMonths=[
 ["Muḥarram","محرم"],["Ṣafar","صفر"],["Rabīʿ I","ربيع الأول"],["Rabīʿ II","ربيع الآخر"],
 ["Jumādā I","جمادى الأولى"],["Jumādā II","جمادى الآخرة"],["Rajab","رجب"],["Shaʿbān","شعبان"],
 ["Ramaḍān","رمضان"],["Shawwāl","شوال"],["Dhū al-Qaʿdah","ذو القعدة"],["Dhū al-Ḥijjah","ذو الحجة"]
] as const;
export const dateZones=[
 ["Toronto","America/Toronto"],["Vancouver","America/Vancouver"],["New York","America/New_York"],
 ["Los Angeles","America/Los_Angeles"],["London","Europe/London"],["Najaf","Asia/Baghdad"],
 ["Mecca","Asia/Riyadh"],["Tehran","Asia/Tehran"],["Dubai","Asia/Dubai"],
 ["Karachi","Asia/Karachi"],["Delhi","Asia/Kolkata"],["Sydney","Australia/Sydney"],["UTC","UTC"]
] as const;
export const minYear=1300,maxYear=1600;
export type HijriDate={year:number;month:number;day:number};
const dayMs=86400000;
const epoch=Date.UTC(622,6,19);
const years=(y:number)=>354*(y-1)+Math.floor((3+11*y)/30);
function start(y:number,m:number){return years(y)+Math.ceil((m-1)*29.5)}
export function monthLength(year:number,month:number){
 if(!Number.isInteger(year)||year<1||!Number.isInteger(month)||month<1||month>12)throw new RangeError("Invalid Hijri month");
 return (month===12?years(year+1):start(year,month+1))-start(year,month);
}
export function daylight(year:number,month:number,day:number){
 if(!Number.isInteger(day)||day<1||day>monthLength(year,month))throw new RangeError("Invalid Hijri day");
 return new Date(epoch+(start(year,month)+day-1)*dayMs);
}
export function localHijri(now:Date,timeZone:string):HijriDate{
 const fields=new Intl.DateTimeFormat("en-CA",{timeZone,year:"numeric",month:"numeric",day:"numeric",calendar:"gregory"}).formatToParts(now);
 const read=(name:string)=>Number(fields.find(field=>field.type===name)?.value);
 const n=(Date.UTC(read("year"),read("month")-1,read("day"))-epoch)/dayMs;
 const year=Math.floor((30*n+10646)/10631);
 let month=1;
 while(month<12&&n>=start(year,month+1))month++;
 return {year,month,day:n-start(year,month)+1};
}
export function dateLabel(day:Date,options:Intl.DateTimeFormatOptions={day:"numeric",month:"short",year:"numeric"}){
 return day.toLocaleDateString("en-GB",{...options,timeZone:"UTC"});
}
export function normalizeReading(s:string){
 return s.normalize("NFD").replace(/\p{M}|[ʿʾ‘’']/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
}

// The annual rule identifies the Thursday civil day and its following evening.
// In the tabular reading view, resolve the weekday afresh for the selected year.
export function readingDay(item:{month:number;day:number;dateRule?:"first-thursday-evening"},year:number){
 if(item.dateRule!=="first-thursday-evening")return item.day;
 return 1+(4-daylight(year,item.month,1).getUTCDay()+7)%7;
}
