"use client";
import {useSearchParams,useRouter} from "next/navigation";
import Link from "next/link";
import {useCalendarClock} from "../../../components/calendar-clock";
import {occurrences} from "../../../lib/observances";
import {chosenOccurrence,civilLabel,dateLink,occasionLink} from "../../../lib/calendar";

export function OccurrencePicker({id}:{id:string}){
 const {today}=useCalendarClock();
 const requested=useSearchParams().get("date")||"";
 const router=useRouter();
 const rows=occurrences.filter(r=>r.event.id===id);
 const occurrence=chosenOccurrence(rows,requested,today);
 if(!occurrence||(!today&&!requested))return <p>Calculated dates · 2025–2032</p>;
 return <section className="cal-picked" aria-label="Calculated occurrence">
  <div>
   <p>{occurrence.hijri} AH{occurrence.event.evening?" · From local sunset":""}</p>
   <small>Calculated civil Hijri date · Local sightings may differ</small>
   {requested&&requested!==occurrence.date&&<p role="status">The requested day does not match this observance. Showing another occurrence.</p>}
   {!requested&&occurrence.date<today&&<p>Last date in this edition</p>}
  </div>
  <select value={occurrence.date} aria-label="Occurrence date" onChange={e=>router.replace(occasionLink(id,e.target.value),{scroll:false})}>
   {rows.map(r=><option key={r.date} value={r.date}>{civilLabel(r.date)} · {r.year} AH</option>)}
  </select>
  <Link href={dateLink(occurrence.date)}>See this day →</Link>
 </section>;
}
