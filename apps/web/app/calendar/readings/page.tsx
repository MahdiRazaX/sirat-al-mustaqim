import Link from "next/link";
import {dates,linkedDate} from "../../../lib/calendar-index";
import {calendarCoverage} from "../../../lib/calendar-crosswalk";
import Calendar from "./reader";
import {notesByVerse} from "../../../lib/verse-evidence";
import "./calendar.css";

export const metadata={
 title:"Connected calendar readings · Dates and commemorations",
 description:"Browse Hijri months, examine alternative dates and follow commemorations into the Quran, biographies and historical evidence.",
 alternates:{canonical:"/calendar/readings/"}
};
// Add a distinct direct link to the comparative note without replacing the Quran reader link.
const entries=dates.map(item=>{
 const entry=linkedDate(item);
 const comparisons=(item.verses??[]).filter(ref=>notesByVerse[ref]).map(ref=>({text:"Comparative tafsir · "+ref+" · "+notesByVerse[ref].title,href:"/quran/"+ref.replace(":","/")+"/#tafsir"}));
 return {...entry,links:[...entry.links,...comparisons]};
});
type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
export default async function CalendarPage({searchParams}:Props){
 const input=await searchParams;
 const picked:Record<string,string>={};
 for(const key of ["event","year","month","day","zone","view"]){
  const value=input[key];
  if(typeof value==="string"&&value.length<90)picked[key]=value;
 }
 return <article className="hc-page">
  <header className="hc-intro">
   <div><p className="hc-kicker">Turath · Days of remembrance</p>
   <h1>Connected calendar readings</h1></div>
   <nav aria-label="Read across time"><Link href="/calendar/">← Full Shia calendar</Link><Link href="/prophets/">Lives of the Prophets →</Link>
    <Link href="/timeline/">Early Islamic history →</Link></nav>
  </header>
  <p>{calendarCoverage.reading} reading records linked to {calendarCoverage.matchedAnnual} of {calendarCoverage.annual} annual occasions. Date variants, named nights and combined commemorations remain distinct.</p>
  <Calendar key={JSON.stringify(picked)} params={picked} records={entries} now={new Date().getTime()}/>
  <details id="date-method" className="hc-method">
   <summary>How dates and sources work</summary>
   <p>The civil Hijri calculation uses a repeating 30-year cycle with 11 leap years. Gregorian dates identify the daytime part of each observance. A night begins at local sunset on the preceding civil day. The calendar clock changes at midnight in the selected time zone.</p>
   <p>Local moon sightings can shift the dates. Consult your community for observance times. The original Hijri day and month remain attached to the source. A historical account may differ from the annual commemoration.</p>
   <p>The dates are drawn from the sources named on each entry. Verses and studies offer context. They do not by themselves establish the date. Links to prayers and devotional texts identify readings, without prescribing a practice.</p>
   <p>Original AI reading guide · 28 December 2026 · <Link href="/methodology/">Methodology</Link> · <Link href="/licenses/">Source rights</Link></p>
  </details>
 </article>;
}
