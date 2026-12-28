import Link from "next/link";
import {connection} from "next/server";
import {collection,type Query} from "../../lib/research";
import {statuses} from "../../lib/cumulative";
import {searchDossiers,series,subjects} from "../../lib/dossier-collection";
import {briefPath,reviewHome} from "../../lib/scholarly-review";
import "./review.css";

export const metadata={title:"Independent review · Ṣirāṭ",robots:{index:false}};

export default async function Page({searchParams}:{searchParams:Promise<Query>}){
  await connection();
  const p=await searchParams;
  const q=typeof p.q==="string"?p.q.trim().slice(0,100):"";
  const group=subjects.find(s=>s===p.group)??"";
  const status=statuses.find(s=>s===p.status)??"";
  const rows=await collection();
  const pool=new Set(searchDossiers(q,group).map(s=>s.id));
  const found=rows.filter(s=>pool.has(s.id)&&(!status||s.note.status===status));
  const open=rows.filter(s=>s.note.status==="Open");
  const selected=!!(q||group||status);
  return <article className="sr-desk">
    <header>
      <p className="sr-label">Ṣirāṭ · Independent review pending</p>
      <h1>Review a study</h1>
      <p>Start with the {open.length} open questions or find a study below. Compare both readings, check the cited passages and suggest a correction.</p>
      <details><summary>What do the findings mean?</summary>
        <p>These labels describe the AI assessment from a Twelver Shia perspective. An open question remains unresolved. A narrowed finding limits an earlier claim. An upheld finding keeps it. All three still await independent review.</p>
        <p>Each brief identifies one revision. A correction enters the contribution process only if you choose to submit it. Independent endorsement requires separate, accountable review.</p>
        <Link href="/methodology/">Read the methodology →</Link>
      </details>
    </header>
    <form action={reviewHome} role="search" key={JSON.stringify([q,group,status])}>
      <label>Verse or topic<input name="q" type="search" dir="auto" maxLength={100} defaultValue={q} placeholder="2:124, Ghadīr, Karbala…"/></label>
      <label>Subject<select name="group" defaultValue={group}><option value="">All subjects</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label>
      <label>AI finding<select name="status" defaultValue={status}><option value="">All findings</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <button type="submit">Find studies</button>
    </form>
    <div className="sr-line"><span>{found.length} of {rows.length} briefs</span>
      {selected?<Link href={reviewHome}>Clear filters</Link>:<Link href="/mizan/review/">Cumulative findings →</Link>}</div>
    {rows.length<series.length&&<p>{series.length-rows.length} withheld until the study and evidence match.</p>}
    {!found.length&&<p>No matching briefs. Try a different verse or clear the filters.</p>}
    {statuses.map(name=>{
      const matches=found.filter(s=>s.note.status===name);
      if(!matches.length)return null;
      return <details key={name+JSON.stringify([q,status,group])} className="sr-list" open={selected||name==="Open"||!open.length}>
        <summary>{name} · {matches.length}</summary>
        {matches.map(({id,topic,note,dossier})=><Link key={id} prefetch={false} href={briefPath(id)} data-brief={id}>
          <span>{topic.name}<small>{topic.related?"Related verse":"Quran"} {topic.verse}</small></span>
          <span>{dossier.decision.question}</span>
          <small>{note.evidence.length} citations →</small>
        </Link>)}
      </details>;
    })}
  </article>;
}
