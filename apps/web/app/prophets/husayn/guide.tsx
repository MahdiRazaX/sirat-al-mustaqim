"use client";

import {useState} from "react";
import Link from "next/link";
import {readingPaths} from "../../../lib/prophet-paths";
import {furtherPassages} from "../../../lib/prophet-passages";
import {evidenceItems} from "../../../lib/prophet-evidence";
import {Passage} from "../passage";

const categories=Array.from(new Set(evidenceItems.map(e=>e.kind)));
const themes=readingPaths.filter(p=>["water","migration","night","shirt","sacrifice","loyalty"].includes(p.id));
const further=readingPaths.filter(p=>["hurr","pregnancy"].includes(p.id));
const groups=[
 {label:"Prophets and figures",items:readingPaths.filter(p=>!themes.includes(p)&&!further.includes(p))},
 {label:"Further passages",items:further},
 {label:"Across the stories",items:themes}
];

export default function Guide({initial,focus,names,covered}:{initial:string;focus:string;names:Record<string,string>;covered:string[]}){
 const [path,setPath]=useState(readingPaths.some(p=>p.id===initial)?initial:"");
 const [kind,setKind]=useState("");
 const [selected,setSelected]=useState(focus);
 const current=readingPaths.find(p=>p.id===path);
 const rows=evidenceItems.filter(e=>(!current||current.evidence.includes(e.id))&&(!kind||kind===e.kind));
 const choices=categories.filter(k=>!current||evidenceItems.some(e=>e.kind===k&&current.evidence.includes(e.id)));
 function choose(id:string){
  setPath(id);
  setKind("");
  setSelected("");
  window.history.replaceState(window.history.state,"","/prophets/husayn/"+(id?"?path="+id:""));
 }
 return <>
  <section className="hg-tools" aria-label="Choose a reading">
   <div className="prophet-filters">
    <label>Reading path<select value={path} onChange={e=>choose(e.target.value)}>
     <option value="">All readings</option>
     {groups.map(g=><optgroup key={g.label} label={g.label}>{g.items.map(p=><option key={p.id} value={p.id}>{p.title}</option>)}</optgroup>)}
    </select></label>
    <label>Connection<select disabled={!choices.length} value={kind} onChange={e=>setKind(e.target.value)}>
     <option value="">All types</option>
     {choices.map(k=><option key={k}>{k}</option>)}
    </select></label>
    <button type="button" onClick={()=>choose("")}>Show all</button>
   </div>
   <p className="hg-status" role="status">{rows.length} of {evidenceItems.length} questions · Evidence types describe the connection. They do not grade authenticity.</p>
  </section>
  <div className="prophet-reading">
   <aside className="prophet-contents">
    <h2 className="prophet-label">Across the stories</h2>
    <ol>{themes.map(p=><li key={p.id}><button type="button" aria-pressed={p.id===path} onClick={()=>choose(p.id===path?"":p.id)}>{p.title}</button></li>)}</ol>
    <details className="hg-method"><summary>How to read the evidence</summary>
     <p><b>Identification</b> asks who a report places at a Quranic event.</p>
     <p><b>Historical account</b> traces later use of a verse or a story.</p>
     <p><b>Transmitted reading</b> follows an application or analogy made in a report.</p>
     <p><b>Thematic comparison</b> follows a parallel suggested by the reader. It carries no claim about the occasion of revelation.</p>
    </details>
   </aside>
   <div className="hg-readings" key={path+kind}>
    {current&&<section className="hg-start">
     <p className="prophet-label">Reading path</p><h2>{current.title}</h2><p>{current.question}</p>
     {current.id==="shith"&&<Link href="/book/prophets/#shith">Compare the accounts of Shīth →</Link>}
     {current.id==="salih"&&<Link href="/book/salih-and-the-calf/">Compare the reports about the calf →</Link>}
     {current.lives.length>0&&<nav className="prophet-links" aria-label="Read the lives">{current.lives.map(id=><Link prefetch={false} key={id} href={"/prophets/"+id+"/"}>{names[id]} →</Link>)}</nav>}
     {furtherPassages[path].length>0&&<details className="hg-ranges">
      <summary>Quran passages · {furtherPassages[path].length}</summary>
      <ul className="prophet-sources">{furtherPassages[path].map(ref=><Passage key={ref} value={ref}/>)}</ul>
     </details>}
    {current.id==="salih"&&<p className="hg-pending">The separate account of a calf in a prayer attributed to al-Ḥusayn is examined in the illustrated book. Its precise wording and chain remain open.</p>}
    {!rows.length&&<p className="hg-pending">Open research question. No specific transmitted connection to al-Ḥusayn is established here.</p>}
    </section>}
    {rows.map((e,i)=><details className="hg-item" id={e.id} key={e.id} open={selected?selected===e.id:i===0}>
     <summary><span className="prophet-label">{e.kind} · {e.verses[0]}</span><span>{e.title}</span></summary>
     <div>
      <p>{e.reading}</p>
      <nav className="prophet-links" aria-label={"Quran references for "+e.title}>{e.verses.flatMap(v=>[<Link key={v} prefetch={false} href={"/quran/"+v.replace(":","/")+"/"}>Quran {v} →</Link>,...(covered.includes(v)?[<Link key={v+"-tafsir"} prefetch={false} href={"/quran/"+v.replace(":","/")+"/#tafsir"}>Tafsir {v} →</Link>]:[])])}</nav>
      <p className="hg-limit"><b>What remains open</b> {e.limit}</p>
      <p className="prophet-label">Sources and related reading</p>
      <ul>{e.sources.map(([label,url])=><li key={url}>{url.startsWith("/")?<Link prefetch={false} href={url}>{label} →</Link>:<a href={url}>{label} ↗</a>}</li>)}</ul>
     </div>
    </details>)}
   </div>
  </div>
 </>;
}
