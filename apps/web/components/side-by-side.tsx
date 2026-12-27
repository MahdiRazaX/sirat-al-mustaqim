"use client";

import Link from "next/link";
import {useState} from "react";
import type {VerseStudy} from "../lib/verse-study";
import {debateFor} from "../lib/debates";
import {evidenceFor,authentication} from "../lib/evidence-views";
import {grade} from "../lib/study-projection";
import crossReadings from "../lib/cross-readings.json";

const sections=["Arguments","Commentary","Other sources","Grades"] as const;
const isCommentary=(work:string)=>/ibn kathīr|tafs[īi]r|commentary|nūr al-qur|jāmiʿ al-bayān/i.test(work);

export function SideBySide({study}:{study:VerseStudy}){
  const [step,setStep]=useState(0);
  const [split,setSplit]=useState(false);
  const decision=debateFor(study);
  if(!decision)return null;
  const left=evidenceFor(study,"sunni",decision),right=evidenceFor(study,"shia",decision);
  if(!left||!right)return null;
  const entry=decision.review??crossReadings.find(x=>x.id===study.id && x.digest===decision.digest);
  const sides=[
    {label:"Sunni",summary:entry?.sunni??left.reason,items:left.records},
    {label:"Twelver Shia",summary:entry?.shia??right.reason,items:right.records}
  ];
  function move(n:number){
    setStep(n);
    const target=document.getElementById(study.id+"-compare");
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:"start"});
  }
  const focus=study.surah+":"+study.ayah;
  const verse=evidenceFor(study,"quran",decision);
  return <section className="parallel" aria-label="Compare the arguments" tabIndex={-1} id={study.id+"-compare"}>
    <div className="parallel-top">
      <span className="section-kicker">Mizan · Comparison</span>
      <a href={"#"+study.id+"-matrix"}>Close comparison</a>
    </div>
    <h3>{decision.question}</h3>
    <p className="credit">One question, two sets of sources. The readings can agree. The labels identify the sources used in this study.</p>
    <div className="parallel-switch" role="group" aria-label="Compare both traditions by">
      {sections.map((label,i)=><button key={label} type="button" aria-pressed={step===i} onClick={()=>setStep(i)}>{label}</button>)}
    </div>
    <button type="button" className="split-choice text-link" aria-pressed={split} onClick={()=>setSplit(!split)}>Side by side <span aria-hidden="true">{split?"✓":"⇄"}</span></button>
    <div className="parallel-content" aria-live="polite">
      <p className="credit">{[
        "AI summaries of the two readings. Check the sources before weighing the claims.",
        "Read each commentary at its own verse. References to other passages provide context.",
        "Reports and other works cited for this question. Two records can share a transmitter.",
        "Grades follow the named sources or critics. A chain grade alone cannot decide the meaning."
      ][step]}</p>
      <div className={split?"parallel-grid split":"parallel-grid"}>
        {sides.map(side=>{
          const refs=side.items.filter(ref=>step===1?isCommentary(ref.work):!isCommentary(ref.work));
          return <section key={side.label} aria-label={side.label+" · "+sections[step]}>
            <h4>{side.label}</h4>
            {step===0?<p>{side.summary}</p>:refs.length?<ul>{refs.map(ref=><li key={ref.id}>
              <a href={ref.url}>{ref.work} · {ref.locator}</a>
              <small>{step===3?grade(ref.id)??authentication(ref)??"No grade recorded here.":ref.edition}</small>
            </li>)}</ul>:<p>No records in this section for this study. The wider tradition may hold other evidence.</p>}
          </section>;
        })}
      </div>
    </div>
    {study.id==="prophetic-choice"&&<Link className="research-bridge" href="/appointment/">Test the premise of divine appointment →</Link>}
    <nav aria-label="Shared Quran passages" className="study-links">
      <strong>Read together</strong>
      {(verse?.verses??[focus]).map(v=><Link key={v} prefetch={false} href={"/quran/?ref="+v}>{v}</Link>)}
    </nav>
    <details><summary>What would change the conclusion?</summary><p>{decision.test}</p></details>
    <div className="parallel-top">
      <button className="text-link" type="button" disabled={step===0} onClick={()=>move(step-1)}>← Previous</button>
      <span>{step+1} of {sections.length}</span>
      {step<sections.length-1?<button className="text-link" type="button" onClick={()=>move(step+1)}>Next →</button>:<a href={"#"+study.id+"-matrix"}>Verdict ↑</a>}
    </div>
  </section>;
}
