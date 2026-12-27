"use client";

import Link from "next/link";
import {Children,useState,useEffect,useRef,type ReactNode} from "react";
import {events,people} from "../lib/history";
import {topics} from "../lib/topics";

const years=Array.from(new Set(events.map(row=>row[0])));
const related:Record<string,string>={
  "event-1":"mawla-meaning","event-2":"prophetic-choice",
  "event-3":"successor-precedents","event-4":"successor-precedents","event-5":"civil-conflict",
  "event-jamal":"basra-authority","event-6":"siffin-responsibility","event-7":"civil-conflict",
  "event-8":"successor-precedents","event-9":"water-order"
};

export function TimelineFilter({children}:{children:ReactNode}){
  const [year,setYear]=useState("");
  const [person,setPerson]=useState("");
  const [chosen,setChosen]=useState("");
  const rail=useRef<HTMLDivElement>(null);
  const sections=Children.toArray(children);
  const matches=events.filter(([date,,,ids])=>(!year||year===date)&&(!person||ids.some(id=>id===person)));
  const index=Math.max(0,matches.findIndex(e=>e[5]===chosen));
  const active=matches[index];
  const count=matches.length;
  const topic=active && (related[active[5]]??active[4]);
  useEffect(()=>{
    const follow=()=>{
      const id=location.hash.slice(1);
      if(events.some(row=>row[5]===id)){
        setChosen(id);
        setYear("");setPerson("");
        requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));
      }
    };
    follow();
    window.addEventListener("hashchange",follow);
    return ()=>window.removeEventListener("hashchange",follow);
  },[]);
  useEffect(()=>{
    const selected=rail.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    if(selected && rail.current)rail.current.scrollLeft=selected.offsetLeft-(rail.current.clientWidth-selected.offsetWidth)/2;
  },[active]);
  function selectEvent(id:string){
    setChosen(id);
    const here=new URL(location.href);
    if(here.hash!==""||id!==""){
      here.hash=id;
      history.replaceState(history.state,"",here);
    }
  }
  const reset=()=>{setYear("");setPerson("");selectEvent("")};
  return <>
    <div className="time-filters">
      <label>Year<select value={year} onChange={e=>{setYear(e.target.value);selectEvent("")}}><option value="">All years</option>
        {years.map(y=><option key={y} value={y}>{y} CE</option>)}</select></label>
      <label>Person<select value={person} onChange={e=>{setPerson(e.target.value);selectEvent("")}}><option value="">Everyone</option>
        {people.map(p=><option key={p.id} value={p.id}>{p.short}</option>)}</select></label>
      <button className="text-link" onClick={reset}>Reset</button>
    </div>
    <p className="credit" role="status">{count} of {events.length} events{!count&&". Change the year or person to see more."}</p>
    {active && <section className="time-explorer" aria-label="Explore the timeline">
      <div className="time-rail" role="group" aria-label="Select an event" ref={rail}>
        {matches.map(([date,title,,,,id])=><button type="button" key={id} aria-label={date+" · "+title} aria-pressed={active[5]===id} onClick={()=>selectEvent(id)}>
          <strong>{date}</strong><span aria-hidden="true"/><small>{title.split(" · ")[0]}</small>
        </button>)}
      </div>
      <div className="time-feature" aria-live="polite">
        <div className="parallel-top">
          <strong className="gold-label">{active[0]} CE</strong><span className="credit">{index+1} of {count}</span>
        </div>
        <h2>{active[1]}</h2>
        <div className="study-links">{active[3].map(id=><Link key={id} prefetch={false} href={"/people/"+id+"/"}>{people.find(p=>p.id===id)?.short}</Link>)}</div>
        {active[5]==="event-0"?<Link className="event-question" href="/quran/?ref=9:40">Read the cave passage · 9:40 →</Link>:<Link className="event-question" href={"/mizan/"+topic+"/"}>Debate · {topics.find(t=>t.id===topic)?.name} →</Link>}
      </div>
      <div className="parallel-top time-step">
        <button disabled={!index} onClick={()=>selectEvent(matches[index-1][5])}>← Earlier</button>
        <a href={"#"+active[5]} onClick={e=>{
          e.preventDefault();
          history.replaceState(history.state,"","#"+active[5]);
          const target=document.getElementById(active[5]);
          target?.focus({preventScroll:true});target?.scrollIntoView({block:"start"});
        }}>Event sources</a>
        <button disabled={index===count-1} onClick={()=>selectEvent(matches[index+1][5])}>Later →</button>
      </div>
    </section>}
    <div className="chronology">{sections.map((item,i)=>matches.includes(events[i])&&item)}</div>
  </>;
}
