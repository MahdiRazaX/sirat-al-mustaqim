"use client";

import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {journeys,journeyURL} from "../lib/journeys";
import {setReading,useSetting,StorageNote} from "./reading";

function MarkRead({id,title}:{id:string;title:string}){
  const completed=useSetting("completed");
  return <label className="mark-read">
    <input type="checkbox" aria-label={"Read · "+title} checked={completed.includes(id)}
      onChange={e=>setReading({completed:e.target.checked?[...completed,id]:completed.filter(step=>step!==id)})}/>
    Read
  </label>;
}

export function JourneyList(){
  const completed=useSetting("completed");
  return <>
    <nav className="study-links" aria-label="Choose a journey">{journeys.map(j=><a key={j.id} href={"#"+j.id}>{j.title}</a>)}</nav>
    {journeys.map((j,i)=>{
      const done=j.steps.filter(([id])=>completed.includes(id)).length;
      const next=j.steps.find(([id])=>!completed.includes(id));
      return <section key={j.id} className="reading-route" id={j.id} tabIndex={-1}>
        <div className="parallel-top"><span className="section-kicker">Journey 0{i+1}</span><span className="credit">{done} of {j.steps.length} read</span></div>
        <h2>{j.title}</h2><p>{j.lead}</p>
        <progress value={done} max={j.steps.length} aria-label={j.title+" progress"}/>
        {next?<Link prefetch={false} href={journeyURL(j.id,next[0])} className="main-action">{done?"Continue":"Start"} · {next[1]} →</Link>
          :<p className="complete" role="status">Journey complete. Revisit any reading below.</p>}
        <ol>{j.steps.map(([id,title,prompt],idx)=><li key={id}>
          <Link prefetch={false} href={journeyURL(j.id,id)}><span>{idx+1}</span><span>{title}<small>{prompt}</small></span></Link>
          <MarkRead id={id} title={title}/>
        </li>)}</ol>
        {done>0&&<button className="text-link" onClick={()=>setReading({completed:completed.filter(id=>!j.steps.some(s=>s[0]===id))})}>Reset this journey</button>}
      </section>;
    })}
    <StorageNote/>
  </>;
}

export function JourneyStep({id,end=false}:{id:string;end?:boolean}){
  const key=useSearchParams().get("journey");
  const j=journeys.find(j=>j.id===key);
  if(!j)return null;
  const index=j.steps.findIndex(step=>step[0]===id);
  if(index<0)return null;
  const title=j.steps[index][1],prev=j.steps[index-1],next=j.steps[index+1];
  return <nav className="journey-step" aria-label={end?"Continue this journey":"Reading journey"}>
    <Link className="step-title" href={"/journeys/#"+j.id}>{j.title} · {index+1} of {j.steps.length}</Link>
    <div className="parallel-top">
      {prev?<Link prefetch={false} href={journeyURL(j.id,prev[0])}>← Previous</Link>:<span>Step 1</span>}
      <MarkRead id={id} title={title}/>
      <Link prefetch={false} href={next?journeyURL(j.id,next[0]):"/journeys/#"+j.id}>{next?"Next →":"Overview →"}</Link>
    </div>
    <StorageNote/>
  </nav>;
}
