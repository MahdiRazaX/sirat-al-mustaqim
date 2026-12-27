"use client";

import {Children,useState,useEffect,type ReactNode} from "react";
import {events,people} from "../lib/history";

export function TimelineFilter({children}:{children:ReactNode}){
  const [year,setYear]=useState("");
  const [person,setPerson]=useState("");
  const sections=Children.toArray(children);
  const visible=events.map(([date,,,ids])=>(!year||year===date)&&(!person||ids.some(id=>id===person)));
  const count=visible.filter(Boolean).length;
  useEffect(()=>{
    function follow(){
      const id=location.hash.slice(1);
      if(events.some(row=>row[5]===id)){
        setYear("");setPerson("");
        requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));
      }
    }
    window.addEventListener("hashchange",follow);
    return ()=>window.removeEventListener("hashchange",follow);
  },[]);
  return <>
    <div className="time-filters">
      <label>Year<select value={year} onChange={e=>setYear(e.target.value)}><option value="">All years</option>
        {Array.from(new Set(events.map(row=>row[0]))).map(y=><option key={y} value={y}>{y} CE</option>)}</select></label>
      <label>Person<select value={person} onChange={e=>setPerson(e.target.value)}><option value="">Everyone</option>
        {people.map(p=><option key={p.id} value={p.id}>{p.short}</option>)}</select></label>
      <button className="text-link" onClick={()=>{setYear("");setPerson("")}}>Reset</button>
    </div>
    <p className="credit" role="status">{count} of {events.length} events{!count&&". Change the year or person to see more."}</p>
    <div className="chronology">{sections.map((item,i)=>visible[i]&&item)}</div>
  </>;
}
