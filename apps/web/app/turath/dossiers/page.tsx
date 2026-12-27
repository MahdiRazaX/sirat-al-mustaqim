import Link from "next/link";
import {dossierPath} from "../../../lib/foundations";
import {series,subjects,searchDossiers} from "../../../lib/dossier-collection";
import "../reports/reports.css";
import "./dossiers.css";

export const metadata={title:"Evidence dossiers · Turāth"};
const root="/turath/dossiers/";
type Params=Record<string,string|string[]|undefined>;
export default async function Dossiers({searchParams}:{searchParams:Promise<Params>}){
  const params=await searchParams;
  const q=typeof params.q==="string"?params.q.trim().slice(0,100):"";
  const group=subjects.find(s=>s===params.group)??"";
  const matches=searchDossiers(q,group);
  const href=(name:string)=>root+"?"+new URLSearchParams({...(name?{group:name}:{}),...(q?{q}:{})});
  return <article className="rr fd fd-index">
    <nav><Link href="/turath/reports/">Hadith and transmission</Link><Link href="/mizan/">Compare arguments</Link></nav>
    <header><p className="rr-tag">Turāth · {series.length} studies</p><h1>Evidence dossiers</h1>
      <p>Start with a verse or question. Compare Sunni and Twelver readings, trace their sources and see what could change the finding.</p>
    </header>
    <form role="search" action={root} key={q+"-"+group}>
      <label>Search all subjects<input name="q" type="search" dir="auto" maxLength={100} defaultValue={q} placeholder="3:61, Karbala, أنفسنا…"/></label>
      <button type="submit">Search</button>
    </form>
    <nav className="fd-browse" aria-label="Filter by subject">
      {["",...subjects].map(name=><Link key={name} prefetch={false} href={href(name)}
        aria-current={group===name?"true":undefined}>{name||"All"} <span>{series.filter(s=>!name||s.group===name).length}</span></Link>)}
    </nav>
    {!q&&!group&&<nav aria-label="Suggested starting points">Start with
      <Link href={dossierPath("context-2-30")}>Divine appointment</Link>
      <Link href={dossierPath("mubahilah")}>“Ourselves” in 3:61</Link>
      <Link href={dossierPath("water-order")}>Water at Karbala</Link>
    </nav>}
    <div className="fd-count"><b>{matches.length} {matches.length===1?"dossier":"dossiers"}{q&&<> for <bdi>{q}</bdi></>}</b>
      {(group||q)&&<Link href={root}>Clear filters</Link>}</div>
    {!matches.length&&<p>Try a shorter term, a root in Arabic or a verse number. Searching again checks all subjects.</p>}
    {subjects.map(name=>{
      const rows=matches.filter(s=>s.group===name);
      if(!rows.length)return null;
      return <details className="fd-group" key={name+"-"+group+"-"+q} open={!!group||!!q||name==="Foundations"}>
        <summary>{name} · {rows.length}</summary>
        <div className="rr-list">{rows.map(({id,topic,question})=>
          <Link href={dossierPath(id)} prefetch={false} key={id}>
            <span className="rr-tag">Quran {topic.verse}</span><strong>{topic.name}</strong><span>{question} →</span>
          </Link>)}</div>
      </details>;
    })}
    <p className="rr-fine">AI analysis · Each study appears once. Related passages, shared reports and alternate editions can illuminate the same question without adding independent testimony.</p>
  </article>;
}
