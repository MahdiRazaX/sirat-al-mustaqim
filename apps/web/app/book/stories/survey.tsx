"use client";
import {useState} from "react";
import Link from "next/link";
import {normalizeReading} from "../../../lib/hijri";
import {verseReference,westernDigits} from "../../../lib/quran-reference";
import {passageBounds} from "../../prophets/references";
import type {SurveyAudit} from "../../../lib/book-survey-audits";
import type {ChapterFit} from "../../../lib/book-chapter-fit";
type Row={audit?:SurveyAudit;id:string;title:string;verses:string[];aliases:string;keys:string[];question:string;matches:{title:string;href:string;shared:string;fit?:ChapterFit}[];verseCount:number;chapterCount:number};
export default function Survey({rows}:{rows:Row[]}){
 const [filter,select]=useState("all");
 const [q,query]=useState("");
 const where=verseReference(q);
 const words=normalizeReading(westernDigits(q)).split(" ").filter(Boolean);
 const results=rows.filter(r=>{
  if(filter==="linked"&&!r.matches.length||filter==="open"&&r.matches.length||filter==="audited"&&!r.audit||filter==="limited"&&!r.matches.some(m=>m.fit&&m.fit.kind!=="Directly relevant"))return false;
  if(where)return r.keys.includes(where.surah+":"+where.ayah);
  const haystack=normalizeReading([r.title,r.question,r.id,r.aliases,r.audit?.people.map(p=>p.name).join(" "),...r.verses].join(" "));
  return words.every(word=>/\p{Script=Arabic}/u.test(word)?haystack.includes(word):haystack.split(" ").includes(word));
 });
 return <>
  <div className="fb-filters">
   <label>Search stories, people or verses<input value={q} type="search" dir="auto" onChange={e=>query(e.target.value)} placeholder="Mūsā, the cave, 12:93…"/></label>
   <label>Chapter links<select value={filter} onChange={e=>select(e.target.value)}>
    <option value="all">All stories</option><option value="linked">Shares a verse</option><option value="open">No chapter yet</option><option value="audited">Source comparison available</option><option value="limited">Partial or context-only links</option>
   </select></label>
   <button type="button" onClick={()=>{select("all");query("")}}>Reset</button>
  </div>
  <p role="status">{results.length} of {rows.length} readings</p>
  <div className="fb-survey-summary" aria-label="Index coverage">
   <p><strong>{rows.filter(r=>r.matches.length).length}</strong> proposals already share a Quran verse with a chapter</p>
   <p><strong>{rows.filter(r=>!r.matches.length).length}</strong> proposals do not yet have an illustrated chapter</p>
   <p><strong>{rows.filter(r=>r.audit).length}</strong> source-specific comparisons · independent review pending</p>
   <p><strong>{rows.filter(r=>r.matches.length&&!r.audit).length}</strong> chapter overlaps still need a source-specific review</p>
   <p><strong>{rows.flatMap(r=>r.matches).filter(m=>m.fit).length}</strong> chapter links reviewed for topical fit · not source authentication</p>
  </div>
  <ol>{results.map(r=><li key={r.id} id={r.id}>
   <div><p className="fb-label">{r.matches.length?"Shared verse · chapter available":"Open proposal · no chapter yet"}</p><h2>{r.title}</h2>
    <small>{r.verseCount} Quran reference{r.verseCount===1?"":"s"} · {r.chapterCount} linked chapter{r.chapterCount===1?"":"s"}</small>
   <nav aria-label={"Quran passages for "+r.title}>{r.verses.map(v=>{
    const {surah,first,last,label}=passageBounds(v);
    return <Link prefetch={false} href={last===first?"/quran/"+surah+"/"+first+"/":"/quran/"+surah+"/#verse-"+surah+"-"+first} key={v}>Quran {label} →</Link>;
   })}</nav></div>
   <div><p>{r.question}</p>
    {r.matches.map(m=><div className="fb-fit" key={m.href}><Link prefetch={false} href={m.href}>{m.title} · {m.shared} →</Link>{m.fit&&<p><strong>{m.fit.kind}:</strong> {m.fit.note}</p>}</div>)}
    {r.audit&&<details className="fb-audit">
     <summary>Source comparison · AI research</summary>
     <h3>Quran and tafsir</h3><p>{r.audit.context}</p>
     <h3>Reports and parallels</h3><p>{r.audit.comparison}</p>
     <h3>Limitations and contrary evidence</h3><p>{r.audit.challenge}</p>
     <h3>Read the source editions</h3>
     {r.audit.sources.map(s=><a key={s.url} href={s.url}>{s.name} · {s.locator} ↗</a>)}
     <h3>Continue reading</h3>
     <Link href={"/quran/stories/"+r.audit.guide+"/"}>Quran narrative guide →</Link>
     {r.audit.people.map(p=><Link key={p.href} href={p.href}>{p.name} →</Link>)}
     <small>{r.audit.checked} · Original AI analysis · Independent review pending</small>
    </details>}
   </div>
  </li>)}</ol>
  {!results.length&&<p>Try another name or verse, or reset the filters.</p>}
 </>;
}
