import {Suspense} from "react";
import Link from "next/link";
import Calendar from "./reader";
import {months,observances} from "../../lib/observances";
import {citations,occasionReading} from "../../lib/calendar-context";
import {calendarCoverage} from "../../lib/calendar-crosswalk";
import {occasionLink} from "../../lib/calendar";
import "./calendar.css";

export const metadata={
 title:"Shia calendar · Hijri observances and connected readings",
 description:"Browse Twelver Shia anniversaries, nights of worship and ziyarat. Check calculated dates against the cited traditions and follow their stories.",
 alternates:{canonical:"/calendar/"}
};
export default function CalendarPage(){
 const sourced=observances.filter(e=>citations(e).length).length;
 const variants=observances.filter(e=>e.variants.length).length;
 const connected=observances.filter(e=>occasionReading(e.id).links.length).length;
 return <div className="page-container cal">
  <header className="cal-hero">
   <div><p>Turath · Commemorations</p><h1>Shia calendar</h1></div>
   <span lang="ar" dir="rtl">التقويم الهجري</span>
  </header>
  <nav className="cal-links" aria-label="Calendar collections"><Link href="/calendar/readings/">Explore connected calendar readings →</Link></nav>
  <section className="cal-audit" aria-label="Calendar coverage">
   <h2>What the calendar records</h2>
   <p>Each occasion keeps its own date rule and source. Connected readings are navigation aids and do not create an additional historical witness.</p>
   <ul><li><strong>{sourced}</strong> of {observances.length} occasions have a linked citation</li>
    <li><strong>{variants}</strong> occasions preserve one or more reported date variants</li>
    <li><strong>{connected}</strong> occasions connect to a Quran, biography, story or Turath reading</li>
    <li><strong>{calendarCoverage.reading}</strong> dedicated reading records correspond to {calendarCoverage.matchedAnnual} annual occasions; {calendarCoverage.annual-calendarCoverage.matchedAnnual} have no dedicated counterpart. {calendarCoverage.differentDates} reading records retain a different date.</li></ul>
  </section>
  <Suspense fallback={<p className="cal-intro">Calculated Hijri dates · Local sightings may differ.</p>}><Calendar/></Suspense>
  <noscript><h2>All occasions by Hijri month</h2>
   {months.map((month,i)=><section key={month}><h3>{month}</h3>
    <ul>{observances.filter(e=>e.month===i+1).map(e=><li key={e.id}>
     <a href={occasionLink(e.id)}>{e.rule} · {e.title}</a>
    </li>)}</ul>
   </section>)}
  </noscript>
  <footer className="cal-note">
   <h2>About these dates</h2>
   <p>We use the civil Hijri calculation for 2025–2032. Check local moon announcements before observing a date. A named night starts at local sunset on the Gregorian date shown. No sunset time is inferred.</p>
   <p>Each entry links to a calendar or text that records its observance. Anniversaries can differ from historical accounts. Only entries with a supporting reference appear here.</p>
   <nav><Link href="/calendar/readings/">Connected calendar readings</Link><Link href="/book/">Illustrated book</Link><Link href="/prophets/">Lives of the Prophets</Link><Link href="/timeline/">Historical timeline</Link><Link href="/quran/stories/">Quran story index</Link><Link href="/turath/duas/">Duas</Link><Link href="/turath/ziyarat/">Ziyarat</Link></nav>
  </footer>
 </div>;
}
