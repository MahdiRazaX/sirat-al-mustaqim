import Link from "next/link";
import {notFound} from "next/navigation";
import {Suspense} from "react";
import {dateNote,occasionReading,citations,rizvi} from "../../../lib/calendar-context";
import {categories,observances,occurrences} from "../../../lib/observances";
import {occasionLink} from "../../../lib/calendar";
import {annualConnections,calendarCoverage} from "../../../lib/calendar-crosswalk";
import {calendarLink} from "../../../lib/calendar-index";
import {OccurrencePicker} from "./occurrence-picker";
import "../calendar.css";

type Props={params:Promise<{id:string}>};
export const generateStaticParams=()=>observances.map(({id})=>({id}));
export const dynamicParams=false;
async function lookup({params}:Props){
 const {id}=await params;
 return observances.find(e=>e.id===id)??notFound();
}
export async function generateMetadata(props:Props){
 const e=await lookup(props);
 return {title:e.title+" · "+e.rule,description:"Compare sources for "+e.title+" and explore related readings, calendar dates and people.",alternates:{canonical:occasionLink(e.id)}};
}
export default async function Occasion(props:Props){
 const e=await lookup(props);
 const {question,links,people}=occasionReading(e.id);
 const variants=e.variants.map(id=>observances.find(x=>x.id===id)!);
 const note=dateNote(e.id);
 const sources=citations(e);
 const crosswalk=annualConnections(e.id);
 return <div className="page-container cal">
  <header className="cal-hero cal-occasion">
   <div>
    <p>{categories[e.category]} · {e.rule}</p>
    <h1>{e.title}</h1>
   </div>
   {e.arabic&&<span lang="ar" dir="rtl">{e.arabic}</span>}
  </header>
  <Suspense fallback={<p>Calculated dates · 2025–2032</p>}><OccurrencePicker id={e.id}/></Suspense>
  <div className="cal-columns">
   <section>
    <h2>Read alongside</h2>
    {question&&<p>{question}</p>}
    <nav aria-label="Connected readings" className="cal-read">{links.map(l=>
      <Link key={l.href} href={l.href} prefetch={false}>{l.title} <span aria-hidden="true">→</span></Link>)}</nav>
    {!!people.length&&<><h3>People</h3><nav className="cal-links" aria-label="People in this reading">
     {people.map(p=><Link href={p.href} key={p.id}>{p.name}</Link>)}
    </nav></>}
    <p className="cal-key">Reading links explore the theme. The date sources are listed separately.</p>
   </section>
   <aside aria-label="Calendar evidence">
    <h2>Why this date?</h2>
    <p>{e.rule} · Annual observance</p>
    {sources.map(s=><div className="cal-source" key={s.url}>
     <a href={s.url}>{s.label} ↗</a>
     <p>{s.locator}</p>{s.note&&<p>{s.note}</p>}
    </div>)}
    {note&&<p>{note} {["hadi-birth","hadi-birth-dhul-hijjah","rida-birth"].includes(e.id)&&<a href={rizvi}>Rizvi · Lesson 17 ↗</a>}</p>}
    {!!variants.length&&<><h3>{e.id.startsWith("qadr-")?"Other nights":e.id==="prophet-hasan"?"Another date for al-Ḥasan":"Other reported dates"}</h3>
     <nav className="cal-links" aria-label="Other dates">{variants.map(v=>
      <Link key={v.id} href={occasionLink(v.id)}>{v.rule} · {v.title}</Link>)}</nav></>}
    <section aria-label="Connected calendar comparison">
     <h3>Compare the reading calendar</h3>
     {crosswalk.length?crosswalk.map(c=><div className="cal-source" key={c.readingId}>
      <Link href={calendarLink(c.readingId)}>{c.readingDate} · {c.readingTitle} →</Link>
      <p>{c.note}</p>
      {!!c.sources.length&&<details><summary>Sources and limits</summary>{c.sources.map(s=><p key={s.href}><a href={s.href}>{s.locator} ↗</a><br/>{s.text}</p>)}</details>}
     </div>):<p>This occasion has no corresponding dedicated reading in the {calendarCoverage.reading}-entry reading calendar. Its annual record and references remain available.</p>}
    </section>
    <details><summary>Calendar record</summary><p>Shia Jafari Calendar · 29 December 2026 export · Recurring observances, line {e.line}. Civil Hijri calculation · {occurrences.filter(r=>r.event.id===e.id).length} occurrences in 2025–2032. AI-assisted reference check. Local practice can differ.</p></details>
   </aside>
  </div>
  <nav className="cal-links" aria-label="Browse further"><Link href="/calendar/">Upcoming dates</Link><Link href="/calendar/?view=all">All occasions</Link><Link href="/calendar/readings/">Connected calendar readings</Link><Link href="/book/">Illustrated book</Link><Link href="/timeline/">Timeline</Link><Link href="/quran/stories/">Quran stories</Link></nav>
 </div>;
}
