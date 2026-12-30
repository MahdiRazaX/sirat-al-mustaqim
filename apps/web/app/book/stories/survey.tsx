"use client";
import {useState} from "react";
import Link from "next/link";
import {normalizeReading} from "../../../lib/hijri";
import {verseReference,westernDigits} from "../../../lib/quran-reference";
import {passageBounds} from "../../prophets/references";
type Row={id:string;title:string;verses:string[];aliases:string;keys:string[];question:string;matches:{title:string;href:string;shared:string}[];verseCount:number;chapterCount:number};
export default function Survey({rows}:{rows:Row[]}){
 const [filter,select]=useState("all");
 const [q,query]=useState("");
 const where=verseReference(q);
 const words=normalizeReading(westernDigits(q)).split(" ").filter(Boolean);
 const results=rows.filter(r=>{
  if(filter==="linked"&&!r.matches.length||filter==="open"&&r.matches.length)return false;
  if(where)return r.keys.includes(where.surah+":"+where.ayah);
  const haystack=normalizeReading([r.title,r.question,r.id,r.aliases,...r.verses].join(" "));
  return words.every(word=>haystack.includes(word));
 });
 return <>
  <div className="fb-filters">
   <label>Search stories, people or verses<input value={q} type="search" dir="auto" onChange={e=>query(e.target.value)} placeholder="Mūsā, the cave, 12:93…"/></label>
   <label>Chapter links<select value={filter} onChange={e=>select(e.target.value)}>
    <option value="all">All stories</option><option value="linked">Shares a verse</option><option value="open">No chapter yet</option>
   </select></label>
   <button type="button" onClick={()=>{select("all");query("")}}>Reset</button>
  </div>
  <p role="status">{results.length} of {rows.length} readings</p>
  <div className="fb-survey-summary" aria-label="Index coverage">
   <p><strong>{rows.filter(r=>r.matches.length).length}</strong> proposals already share a Quran verse with a chapter</p>
   <p><strong>{rows.filter(r=>!r.matches.length).length}</strong> remain open questions without a chapter</p>
   <p><strong>{rows.reduce((n,r)=>n+r.verseCount,0)}</strong> verse references are listed across the proposals</p>
  </div>
  <ol>{results.map(r=><li key={r.id} id={r.id}>
   <div><p className="fb-label">{r.matches.length?"Shared verse · chapter available":"Open proposal · no chapter yet"}</p><h2>{r.title}</h2>
    <small>{r.verseCount} Quran reference{r.verseCount===1?"":"s"} · {r.chapterCount} linked chapter{r.chapterCount===1?"":"s"}</small>
   <nav aria-label={"Quran passages for "+r.title}>{r.verses.map(v=>{
    const {surah,first,last,label}=passageBounds(v);
    return <Link prefetch={false} href={last===first?"/quran/"+surah+"/"+first+"/":"/quran/"+surah+"/#verse-"+surah+"-"+first} key={v}>Quran {label} →</Link>;
   })}</nav></div>
   <div><p>{r.question}</p>
    {r.matches.map(m=><Link key={m.href} prefetch={false} href={m.href}>{m.title} · {m.shared} →</Link>)}
   </div>
  </li>)}</ol>
  {!results.length&&<p>Try another name or verse, or reset the filters.</p>}
 </>;
}
