"use client";

import {useRef,useState,type ReactNode} from "react";
type Source={id:string;work:string;url:string;locator:string;edition:string;tradition:string};
type Props={sources:Source[];heading:ReactNode;sunni:string;shia:string;extra:ReactNode;map:ReactNode};
const schools=["Sunni","Twelver Shia"];
function Citations({sources,side,onChange}:{sources:Source[];side:number;onChange:(n:number)=>void}){
  return <>
    <div className="rc-options" role="group" aria-label="Source tradition">
      {schools.map((s,i)=><button type="button" key={s} aria-pressed={i===side} onClick={()=>onChange(i)}>{s}</button>)}
    </div>
    <ol aria-live="polite">{sources.filter(r=>r.tradition===schools[side]).map(r=><li key={r.id}>
      <a href={r.url} target="_blank" rel="noopener noreferrer"><bdi>{r.work}</bdi> ↗</a>
      <span dir="auto">{r.locator}</span><small dir="auto">{r.edition}</small>
    </li>)}</ol>
    <small>Sources open in a new tab so your place is preserved.</small>
  </>;
}
export function ReadingComparison({sources,heading,sunni,shia,extra,map}:Props){
  const [reading,setReading]=useState(-1);
  const [side,setSide]=useState<number|null>(null);
  const panel=useRef<HTMLDialogElement>(null);
  const rail=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement|null>(null);
  function inspect(i:number,button:HTMLButtonElement){
    trigger.current=button;
    setSide(i);
    if(window.matchMedia("(max-width: 920px)").matches)panel.current?.showModal();
    else requestAnimationFrame(()=>{
      rail.current?.scrollTo(0,0);
      rail.current?.focus({preventScroll:true});
    });
  }
  function back(){
    if(panel.current?.open)panel.current.close();
    setSide(null);
    trigger.current?.focus({preventScroll:true});
  }
  const records=side===null?null:<Citations side={side} sources={sources} onChange={setSide}/>;
  return <div className="rp-layout rc">
    <section>
      {heading}
      <div className="rc-options rc-switch" role="group" aria-label="Show readings">
        {["Both",...schools].map((s,i)=><button key={s} type="button" aria-pressed={reading===i-1}
          onClick={()=>setReading(i-1)}>{s}</button>)}
      </div>
      <div className="rp-pair" data-reading={reading}>{schools.map((s,i)=>{
        const count=sources.filter(r=>r.tradition===s).length;
        return <section key={s}>
          <h2>{s} reading</h2><p>{i===0?sunni:shia}</p>
          <button type="button" aria-label={count+(count===1?" source":" sources")+" · "+s} onClick={e=>inspect(i,e.currentTarget)}>
            {count} {count===1?"source":"sources"} <span aria-hidden="true">→</span>
          </button>
        </section>;
      })}</div>
      {extra}
    </section>
    <div className="rc-rail" ref={rail} tabIndex={-1} role="region" aria-label="Study evidence">
      {side!==null&&<div className="rc-records">
        <button type="button" onClick={back}>← Back to evidence map</button>
        <h2>Cited sources</h2>{records}
      </div>}
      <div className={side!==null?"rc-alternate":""}>{map}</div>
    </div>
    <dialog ref={panel} aria-labelledby="rc-title" onCancel={back}>
      <div className="rc-top"><h2 id="rc-title">Cited sources</h2><button type="button" onClick={back}>Close</button></div>
      {records}
    </dialog>
  </div>;
}
