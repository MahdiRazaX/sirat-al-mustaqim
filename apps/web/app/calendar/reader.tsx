"use client";
import Link from "next/link";
import {useSearchParams,useRouter} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {categories,groupDates,hijriDate,hijriMonths,months,nextDates,observances,occurrences,type CalendarDay} from "../../lib/observances";
import {civilLabel,matchDate,monthCells,monthKey,namedMonth,occasionLink,occasionMatches} from "../../lib/calendar";
import {useCalendarClock,setCalendarZone} from "../../components/calendar-clock";

type Period=typeof hijriMonths[number];
const monthId=(m:Period)=>monthKey(m.month,m.year);
const calendarURL=(params:Record<string,string>)=>{
 const query=new URLSearchParams(Object.entries(params).filter(([,value])=>value)).toString();
 return "/calendar/"+(query?"?"+query:"");
};
const byCivilDay=new Map(groupDates(occurrences).map(g=>[g.date,g]));
function Dates({days}:{days:CalendarDay[]}){
 return <div className="cal-days">{days.map(d=>
  <section key={d.date} className="cal-day">
   <h3><time dateTime={d.date}>{civilLabel(d.date)}</time></h3>
   <div>{d.items.map(({event:e,hijri})=>
    <Link href={occasionLink(e.id,d.date)} prefetch={false} className="cal-row" key={e.id}>
     <span><small>{hijri} AH{e.evening?" · From local sunset":""}</small>
      <strong>{e.title}</strong></span>
     <span className="cal-type">{categories[e.category]}</span>
     <span aria-hidden="true">→</span>
    </Link>)}</div>
  </section>)}</div>;
}

function CalendarGrid({period,today,selected,kind,q}:{period:Period;today:string;selected:string;kind:string;q:string}){
 const cells=monthCells(period.start,period.end);
 return <div className="cal-grid" role="group" aria-label="Choose a day">
  {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(w=><span key={w}>{w}</span>)}
  {cells.map((date,i)=>{
   if(!date)return <span className="cal-blank" key={i}/>;
   const n=byCivilDay.get(date)?.items.filter(({event})=>(!kind||event.category===kind)&&occasionMatches(event,q)).length||0;
   const number=hijriDate(date)!.day;
   return <Link key={date} prefetch={false} href={calendarURL({date,kind,q})} scroll={false}
     className={(n?"cal-mark ":"")+(today===date?"cal-now":"")} aria-current={selected===date?"date":undefined}
     aria-label={number+" "+months[period.month-1]+", "+civilLabel(date)+", "+n+" observances"+(today===date?", today":"")}>
     <span>{number}</span><small>{civilLabel(date,true)}</small>
   </Link>;
  })}
 </div>;
}
function TimeZone({saved,zone,today}:{saved:string;zone:string;today:string}){
 const [all,setAll]=useState<string[]>([]);
 return <details className="cal-clock" onToggle={e=>{
  if(e.currentTarget.open&&!all.length)setAll(["UTC",...(Intl.supportedValuesOf?.("timeZone")??[zone]).filter(v=>v!=="UTC"&&v)]);
 }}>
  <summary>Time zone · {zone?.replaceAll("_"," ")||"Device time"}</summary>
  <p>Local moon sightings may differ. The time zone sets which day counts as today. Your choice stays on this device.</p>
  <label>Time zone <select aria-label="Time zone" value={saved} onChange={e=>setCalendarZone(e.target.value)}>
   <option value="">Use device time</option>
   {all.map(v=><option key={v} value={v}>{v.replaceAll("_"," ")}</option>)}
  </select></label>
  {today&&<span>Local date · {civilLabel(today)}</span>}
 </details>;
}
export default function Calendar(){
 const clock=useCalendarClock(),{today}=clock;
 const params=useSearchParams(),router=useRouter();
 const date=matchDate(params.get("date")||"");
 const q=(params.get("q")||"").trim().slice(0,80);
 const k=params.get("kind")||"",kind=Object.hasOwn(categories,k)?k:"";
 const active=hijriMonths.find(m=>date>=m.start&&date<=m.end)??hijriMonths.find(m=>monthId(m)===params.get("month"));
 const view=active?"month":params.get("view")==="all"||q||kind?"all":"upcoming";
 const current=hijriMonths.find(m=>today>=m.start&&today<=m.end);
 const period=active??current??(today>hijriMonths.at(-1)!.end?hijriMonths.at(-1)!:hijriMonths[0]);
 const index=hijriMonths.indexOf(period);
 const matching=observances.filter(e=>(!kind||kind===e.category)&&occasionMatches(e,q));
 const monthRows=occurrences.filter(o=>(date?o.date===date:o.date>=period.start&&o.date<=period.end)&&matching.includes(o.event));
 const selected=groupDates(monthRows);
 const upcoming=nextDates(today,8);
 const next=(p:Period)=>calendarURL({month:monthId(p),q,kind});
 const span=(delta:number)=>{
  const m=hijriMonths[index+delta],label=delta>0?"Next month":"Previous month";
  return m?<Link scroll={false} aria-label={label} href={next(m)} prefetch={false}>{delta>0?"→":"←"}</Link>:<span aria-hidden="true">·</span>;
 };
 const now=hijriDate(today);
 const selectedRef=useRef<HTMLElement>(null);
 useEffect(()=>{
  const panel=selectedRef.current;
  if(date&&panel&&panel.getBoundingClientRect().top<60)panel.scrollIntoView({block:"start"});
 },[date]);
 const search=(
  <form className="cal-form" method="get" action="/calendar/" role="search" aria-label="Calendar search" key={q+":"+kind}>
   {active?<input type="hidden" name="month" value={monthId(active)}/>:<input type="hidden" name="view" value="all"/>}
   <label>Find an occasion<input name="q" type="search" dir="auto" defaultValue={q} maxLength={80} placeholder="Ashura, رجب, 24 Dhu al-Hijjah…"/></label>
   <label>Type<select name="kind" defaultValue={kind}><option value="">All types</option>
    {Object.entries(categories).map(([key,name])=><option key={key} value={key}>{name}</option>)}
   </select></label><button>Search</button>
  </form>);
 const invalid=(params.has("month")||params.has("date"))&&!active;
 return <>
  <div className="cal-status">
   {now&&<p>{now.day} {namedMonth(now.month,now.year)} AH · {civilLabel(today)}</p>}
   <TimeZone {...clock}/>
  </div>
  <nav className="cal-tabs" aria-label="Calendar views">
   <Link scroll={false} aria-current={view==="upcoming"?"page":undefined} href="/calendar/">Upcoming</Link>
   <Link scroll={false} aria-current={view==="month"?"page":undefined} href={calendarURL({month:monthId(period)})}>Month</Link>
   <Link scroll={false} aria-current={view==="all"?"page":undefined} href="/calendar/?view=all">All occasions</Link>
  </nav>
  {invalid&&<p role="status">This date is outside the calendar. Choose a date between 2025 and 2032.</p>}
  {active?<details className="cal-month-filter"><summary>Filter this month</summary>{search}</details>:search}
  {(q||kind)&&<p className="cal-reset">Filtered by {[q,kind&&categories[kind]].filter(Boolean).join(" · ")} · <Link href={calendarURL(active?{month:monthId(active)}:{view:"all"})}>Clear filters</Link></p>}
  {view==="upcoming"?<>
   <h2>Next dates</h2>
   {upcoming.length?<Dates days={upcoming}/>:<p>{today?"No later dates in this edition. Browse all occasions for 2025–2032.":"Checking your local date…"}</p>}
  </>:view==="month"?<>
   <div className="cal-month">
    <section>
     <div className="cal-steps">{span(-1)}
      <select aria-label="Hijri month" value={monthId(period)} onChange={e=>router.push(calendarURL({month:e.target.value,kind,q}),{scroll:false})}>
       {hijriMonths.map(m=><option value={monthId(m)} key={monthId(m)}>{namedMonth(m.month,m.year)}</option>)}
      </select>{span(1)}
     </div>
     <p className="cal-range">{civilLabel(period.start)} – {civilLabel(period.end)}</p>
     <CalendarGrid period={period} today={today} selected={date} kind={kind} q={q}/>
     <p className="cal-key">A dot marks an observance. Night entries appear on the evening they begin.</p>
     {current&&<Link prefetch={false} scroll={false} href={calendarURL({date:today})}>Go to today</Link>}
    </section>
    <section ref={selectedRef} aria-live="polite" className={date?"cal-selected cal-single":"cal-selected"}>
     <div className="cal-caption"><h2>{date?"Selected date":"This month"}</h2>
      {date&&<Link scroll={false} href={next(period)}>See whole month</Link>}</div>
     {selected.length?<Dates days={selected}/>:<p>{date?civilLabel(date)+" · ":""}No matching observances in this edition.</p>}
    </section>
   </div>
  </>:<>
    <h2>{matching.length} {matching.length===1?"occasion":"occasions"}</h2>
    {matching.length?<><nav className="cal-jump" aria-label="Months with results">{months.map((name,i)=>matching.some(e=>e.month===i+1)?<a key={name} href={"#month-"+(i+1)}>{name}</a>:null)}</nav>
     {months.map((name,i)=>{
      const list=matching.filter(e=>e.month===i+1);
      if(!list.length)return null;
      return <section className="cal-day" key={name} id={"month-"+(i+1)}><h3>{name}</h3><div>
       {list.map(e=><Link className="cal-row" href={occasionLink(e.id)} prefetch={false} key={e.id}>
        <span><small>{e.rule}</small><strong>{e.title}</strong></span><span className="cal-type">{categories[e.category]}</span><span aria-hidden="true">→</span></Link>)}
      </div></section>;
     })}</>:<p>No matching dates. Try the name of a person or a Hijri month.</p>}
  </>}
 </>;
}
