"use client";
import Link from "next/link";
import {useCalendarClock} from "./calendar-clock";
import {nextDates} from "../lib/observances";
import {civilLabel,dateLink,occasionLink} from "../lib/calendar";
import "./upcoming.css";
export function Upcoming(){
 const {today}=useCalendarClock();
 const days=nextDates(today);
 return <section className="upcoming" aria-labelledby="up-title">
   <div className="up-top"><h2 id="up-title">Upcoming dates</h2><Link href="/calendar/">Calendar →</Link></div>
   {days.length>0?<nav aria-label="Upcoming dates">{days.map(({date,items})=>{
    const item=items[0];
    return <Link key={date} prefetch={false} href={items.length>1?dateLink(date):occasionLink(item.event.id,date)}>
     <time dateTime={date}><span>{item.hijri.replace(/ \d{4}$/,"")}</span><b>{civilLabel(date,true)}</b></time>
     <span>{item.event.title}{items.length>1&&<small> +{items.length-1} more</small>}</span>
    </Link>
   })}</nav>:<p className="up-edge">{today?"No future dates in the 2025–2032 edition.":"Browse observances by Hijri month."}</p>}
   <p>Calculated Hijri dates · Local moon sightings may differ</p>
 </section>;
}
