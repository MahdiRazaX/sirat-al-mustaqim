"use client";

import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {dateZones,daylight,dateLabel,hijriMonths,localHijri,minYear,maxYear,monthLength,normalizeReading,readingDay,type HijriDate} from "../../../lib/hijri";
import {calendarSources} from "../../../lib/prophet-observances";
import type {DateEntry} from "../../../lib/calendar-index";
import {westernDigits} from "../../../lib/quran-reference";

type Settings=HijriDate&{zone:string;view:"month"|"list";event:string};
type Props={records:DateEntry[];params:Record<string,string>;now:number};
function initial({records,params,now}:Props):Settings{
 const zone=dateZones.find(([,z])=>z===params.zone)?.[1]??dateZones[0][1];
 const today=localHijri(new Date(now),zone);
 const item=records.find(r=>r.id===params.event);
 const valid=(key:string,min:number,max:number,fallback:number)=>{
  const n=Number(params[key]);
  return Number.isInteger(n)&&n>=min&&n<=max?n:fallback;
 };
 const year=valid("year",minYear,maxYear,today.year);
 const month=item?.month??valid("month",1,12,today.month);
 const same=year===today.year&&month===today.month;
 const day=item?readingDay(item,year):valid("day",1,monthLength(year,month),same?today.day:1);
 return {year,month,day,zone,view:params.view==="list"?"list":"month",event:item?.id??""};
}
function shortDate(r:DateEntry){return r.dateRule==="first-thursday-evening"?"First Thursday evening of Rajab":r.day+" "+hijriMonths[r.month-1][0]}
function hrefFor(s:Settings){
 const p=new URLSearchParams({year:String(s.year),month:String(s.month),day:String(s.day)});
 if(s.event)p.set("event",s.event);
 if(s.view==="list")p.set("view","list");
 if(s.zone!==dateZones[0][1])p.set("zone",s.zone);
 return "/calendar/readings/?"+p.toString();
}
export default function Calendar(props:Props){
 const {records:sourceRecords}=props;
 const [selected,set]=useState(()=>initial(props));
 const [clock,tick]=useState(props.now);
 const [query,find]=useState("");
 const [kind,filter]=useState("");
 const panel=useRef<HTMLElement>(null);
 const {year,month,day,zone,view}=selected;
 const records=sourceRecords.map(r=>({...r,day:readingDay(r,year)})).sort((a,b)=>a.month-b.month||a.day-b.day);
 const today=localHijri(new Date(clock),zone);
 const current=month===today.month&&year===today.year;
 const length=monthLength(year,month);
 const first=daylight(year,month,1),last=daylight(year,month,length);
 const [name,arabic]=hijriMonths[month-1];
 const rows=records.filter(r=>r.month===month&&r.day<=length);
 const onDay=rows.filter(r=>r.day===day);
 const focus=onDay.find(r=>r.id===selected.event);
 const entries=focus?[focus,...onDay.filter(r=>r!==focus)]:onDay;
 const nextEntry=records.find(item=>item.month>month||(item.month===month&&item.day>day));
 const monthLabel=(d:Date)=>dateLabel(d,{month:"short",year:"numeric"});
 const words=normalizeReading(westernDigits(query)).split(" ").filter(Boolean);
 const matches=records.filter(r=>(!kind||r.kind===kind)&&words.every(word=>r.terms.includes(word)));
 useEffect(()=>{
  const id=setInterval(()=>tick(Date.now()),60000);
  return ()=>clearInterval(id);
 },[]);
 function change(state:Partial<Settings>,reveal=false){
  const update={...selected,event:"",...state};
  set(update);
  window.history.replaceState(window.history.state,"",hrefFor(update));
  if(reveal)requestAnimationFrame(()=>{
   panel.current?.focus({preventScroll:true});
   if(window.innerWidth<960||(panel.current?.getBoundingClientRect().top??0)<60||(panel.current?.getBoundingClientRect().top??0)>window.innerHeight-120)panel.current?.scrollIntoView({block:"start"});
  });
 }
 function open(r:DateEntry){
  change({day:r.day,month:r.month,event:r.id,view:"month"},true);
 }
 function move(newMonth:number,newYear=year){
  const year=newYear+(newMonth<1?-1:newMonth>12?1:0);
  const month=newMonth<1?12:newMonth>12?1:newMonth;
  if(year<minYear||year>maxYear)return;
  const nearest=sourceRecords.filter(r=>r.month===month&&readingDay(r,year)<=monthLength(year,month)).sort((a,b)=>readingDay(a,year)-readingDay(b,year))[0];
  change({year,month,day:nearest?readingDay(nearest,year):1});
 }
 function showDate(d:number){
  const time=daylight(year,month,d);
  const items=rows.filter(r=>r.day===d);
  const active=d===day;
  const isToday=current&&today.day===d;
  const label=d+" "+name+" · "+dateLabel(time)+(items.length?" · "+items.map(i=>i.title).join(", "):"");
  return <button key={d} type="button" aria-pressed={active} aria-label={label}
   className={"hc-day"+(items.length?" hc-marked":"")} aria-current={isToday?"date":undefined}
   style={d===1?{gridColumnStart:first.getUTCDay()+1}:undefined}
   onClick={()=>change({day:d},true)}>
    <span>{d}</span>
    <small>{dateLabel(time,time.getUTCDate()===1||d===1?{day:"numeric",month:"short"}:{day:"numeric"})}</small>
    {items.length>0&&<i aria-hidden="true"/>}
   </button>;
 }
 function eventLink(r:DateEntry){
  const occurs=r.day<=monthLength(year,r.month);
  return <li key={r.id}>
   <button type="button" className="hc-entry" onClick={()=>open(r)} disabled={!occurs}>
    <span>{shortDate(r)}<small>{occurs?dateLabel(daylight(year,r.month,r.day))+(r.dateRule?" · evening":""):"No corresponding day"}</small></span>
    <span>{r.title}<small>{r.kind}</small></span><span aria-hidden="true">→</span>
   </button>
  </li>;
 }
 return <>
  <div className="hc-tools">
   <div className="hc-switch" role="group" aria-label="Calendar view">
    <button type="button" aria-pressed={view==="month"} onClick={()=>change({view:"month"})}>Month</button>
    <button type="button" aria-pressed={view==="list"} onClick={()=>change({view:"list"})}>All dates</button>
   </div>
   <div className="hc-place">
    <label><span className="sr-only">Time zone</span>
     <select value={zone} onChange={e=>{
      const zone=e.target.value;
      const followToday=current&&day===today.day&&!selected.event;
      change({zone,...(followToday?localHijri(new Date(clock),zone):{event:selected.event})});
     }}>{dateZones.map(([label,z])=><option value={z} key={z}>{label}</option>)}</select>
    </label>
    <button type="button" onClick={()=>change({...localHijri(new Date(),zone),view:"month"})}>Today</button>
   </div>
  </div>
  <p className="hc-estimate">Calculated Hijri dates · Local sightings may differ. <a href="#date-method">Method</a></p>
  <div className="hc-heading">
   <button type="button" aria-label={view==="month"?"Previous month":"Previous year"} disabled={year===minYear&&(month===1||view==="list")} onClick={()=>view==="month"?move(month-1):change({year:year-1,day:1})}>←</button>
   <div>
    {view==="month"&&<label><span className="sr-only">Hijri month</span><select value={month} onChange={e=>move(Number(e.target.value))}>{hijriMonths.map(([n],i)=><option key={n} value={i+1}>{n}</option>)}</select></label>}
    <label><span className="sr-only">Hijri year</span><select value={year} onChange={e=>move(month,Number(e.target.value))}>
     {Array.from({length:maxYear-minYear+1},(_,i)=><option key={i} value={minYear+i}>{minYear+i} AH</option>)}
    </select></label>
   </div>
   <button type="button" aria-label={view==="month"?"Next month":"Next year"} disabled={year===maxYear&&(month===12||view==="list")} onClick={()=>view==="month"?move(month+1):change({year:year+1,day:1})}>→</button>
  </div>
  {view==="list"?<section className="hc-list">
   <h2>Dates across the year</h2>
   <div className="hc-filters">
    <label>Search events and people<input dir="auto" type="search" placeholder="Ghadir, Husayn, Ramadan…" value={query} onChange={e=>find(e.target.value)}/></label>
    <label>Type<select value={kind} onChange={e=>filter(e.target.value)}>
     <option value="">All types</option>{Array.from(new Set(records.map(r=>r.kind))).sort().map(type=><option key={type}>{type}</option>)}
    </select></label>
   </div>
   <p role="status">{matches.length} {matches.length===1?"entry":"entries"}{!matches.length&&" · Try another name or month."}</p>
   <ul>{matches.map(eventLink)}</ul>
  </section>:<div className="hc-layout">
   <section aria-label={name+" "+year+" AH"}>
    <div className="hc-caption"><span lang="ar" dir="rtl">{arabic}</span><span>{monthLabel(first)}{monthLabel(first)!==monthLabel(last)&&" – "+monthLabel(last)}</span></div>
    <div className="hc-week" aria-hidden="true">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(label=><span key={label}>{label}</span>)}</div>
    <div className="hc-grid" role="group" aria-label="Choose a day">{Array.from({length},(_,i)=>showDate(i+1))}</div>
    <div className="hc-key"><span><i/> Linked date</span><span>Large · Hijri</span><span>Small · Gregorian</span></div>
   </section>
   <section className="hc-panel" ref={panel} tabIndex={-1} aria-label="Selected day">
    <p className="hc-kicker" aria-live="polite">{day} {name} {year} AH</p>
    <p className="hc-selected">{dateLabel(daylight(year,month,day),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>
    <p className="hc-eve">Begins at sunset on {dateLabel(new Date(daylight(year,month,day).valueOf()-86400000),{day:"numeric",month:"short"})}.</p>
    {entries.map(r=>{
     const source=calendarSources[r.source];
     const other=r.related?records.filter(a=>a.related===r.related&&a.id!==r.id):[];
     return <article key={r.id} className="hc-reading">
      <p className="hc-kicker">{r.kind}</p><h2>{r.title}</h2>{r.dateRule&&<p className="hc-eve">This selection is the Thursday daylight date; the observance begins that evening, not the preceding sunset.</p>}<p>{r.note}</p>
      {other.length>0&&<div className="hc-alternate">{r.related==="qadr"?"Other nights of Qadr":"Related dates in the sources"}
       {other.map(alt=><button key={alt.id} type="button" onClick={()=>open(alt)}>{shortDate(alt)} →</button>)}</div>}
      <p className="hc-source"><a href={source.url}>{source.title} ↗</a><br/>{r.locator}</p>
      {r.additionalSource&&<p className="hc-source"><a href={calendarSources[r.additionalSource.source].url}>{calendarSources[r.additionalSource.source].title} ↗</a><br/>{r.additionalSource.locator}</p>}
      {r.connection&&<section aria-label="Annual calendar comparison">
       <h3>Compare the annual record</h3>
       <p><Link href={"/calendar/"+r.connection.annualId+"/"}>{r.connection.annualRule} · {r.connection.annualTitle} →</Link></p>
       <p>{r.connection.note}</p>
       {!!r.connection.sources.length&&<details><summary>Sources and limits</summary>{r.connection.sources.map(s=><p key={s.href}><a href={s.href}>{s.locator} ↗</a><br/>{s.text}</p>)}</details>}
      </section>}
      {r.links.length>0&&<nav aria-label={r.title+" · linked reading"}>
       {r.id==="ashura"&&<Link href="/book/night/">One more night · Illustrated chapter →</Link>}
       {r.id==="karbala-water"&&<Link href="/book/water/">A handful of water · Illustrated chapter →</Link>}
       {r.id==="mubahalah"&&<Link href="/book/mubahalah/">Whom he brought · Illustrated chapter →</Link>}
       {r.id==="ashura"&&<Link href="/prophets/husayn/">The Prophets and Imam Ḥusayn →</Link>}
       {r.id==="karbala-water"&&<Link href="/prophets/husayn/?path=water">Water, deliverance and thirst →</Link>}
       {r.links.map(({href,text})=><Link key={href} prefetch={false} href={href}>{text} →</Link>)}
      </nav>}
     </article>;
    })}
    {!entries.length&&<div className="hc-none"><p>No entry is linked to this day.</p>
     {nextEntry?<><p className="hc-kicker">Next in the calendar</p><ul>{eventLink(nextEntry)}</ul></>:<button type="button" onClick={()=>change({view:"list"})}>Browse the year</button>}
    </div>}
   </section>
   <section className="hc-month-list"><h2>In {name}</h2>
    {rows.length?<ul>{rows.map(eventLink)}</ul>:<p>No dated entries for this month in this edition.</p>}
   </section>
  </div>}
 </>;
}
