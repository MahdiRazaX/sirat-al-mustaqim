import Link from "next/link";
import {connection} from "next/server";
import {publicResearch,released} from "../../../lib/public-reader";
import {publishedStudies} from "../../../lib/archive-records";
import {collectionDossier,searchDossiers,series,subjects} from "../../../lib/dossier-collection";
import {dossierPath} from "../../../lib/foundations";
import {cumulative,reviewPath,statuses} from "../../../lib/cumulative";
import "../../turath/reports/reports.css";
import "../../turath/dossiers/dossiers.css";

export const metadata={title:"Cumulative review · Mīzān",robots:{index:false}};
type Params=Record<string,string|string[]|undefined>;

export default async function ReviewIndex({searchParams}:{searchParams:Promise<Params>}){
  await connection();
  const params=await searchParams;
  const q=typeof params.q==="string"?params.q.trim().slice(0,100):"";
  const group=subjects.find(s=>s===params.group)??"";
  const data=released?await publicResearch():null;
  const studies=new Map((data?publishedStudies(data):[]).map(s=>[s.id,s]));
  const reviews=new Map(series.map(({id})=>{
    const study=studies.get(id);
    const dossier=study&&collectionDossier(study);
    return [id,dossier?cumulative(dossier):null];
  }));
  const total=[...reviews.values()].filter(Boolean).length;
  const options=total===series.length?statuses:[...statuses,"Withheld"];
  const selected=options.find(s=>s===params.status)??"";
  const pool=searchDossiers(q,group);
  const forStatus=(name:string)=>pool.filter(s=>!name||(reviews.get(s.id)?.status??"Withheld")===name);
  const rows=forStatus(selected);
  const query=(name:string)=>reviewPath+"?"+new URLSearchParams({...(q&&{q}),...(group&&{group}),...(name&&{status:name})});
  return <article className="rr fd fd-index">
    <nav><Link href="/mizan/">← Mīzān</Link><Link href="/research/?view=compare">Evidence map</Link><Link href="/turath/dossiers/">Evidence dossiers</Link><Link href="/turath/chains/">Hadith chains</Link><Link href="/turath/witnesses/">Compare accounts</Link><Link href="/turath/witnesses/?view=tests">Test the evidence</Link></nav>
    <header><p className="rr-tag">Mīzān · Cumulative AI review · {total} of {series.length} available</p>
      <h1>What holds up?</h1>
      <p>Compare each finding with the wider Sunni and Twelver evidence. Follow a question to its reasoning, strongest objection and source passages.</p>
      <p className="rr-tag">Independent scholarly review pending · Cumulative statuses are not filtered scale results.</p>
    </header>
    <details><summary>How to read the results</summary>
      <p><b>Upheld</b> keeps the original conclusion. <b>Narrowed</b> keeps the stronger argument within a smaller claim. <b>Open</b> means neither alternative settles the question. A mismatched edition or source record withholds the review.</p>
      <p>We compare what a verse says, what a commentator infers and what a report attributes to a speaker. Shared narrators and parallel editions add no extra votes. Questions overlap, so adding them up would misrepresent the case for either school.</p>
      <p>Original AI analysis · OpenAI Codex · 27 December 2026. These cumulative readings leave the earlier scales and their evidence filters intact. Full chain grading and print comparison are outstanding.</p>
    </details>
    <nav aria-label="Questions about authority"><Link href="/scholarship/">Review a study →</Link>{["context-2-30","imamate","ghadir-khumm","thaqalayn","succession"].map((id,i)=>
      <Link key={id} prefetch={false} href={dossierPath(id)+"#review"}>{["Divine appointment","Abraham’s covenant","Ghadīr","The two trusts","Succession"][i]} →</Link>)}</nav>
    <form action={reviewPath} role="search" key={q+group+selected} style={{gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,14rem),1fr))"}}>
      <label>Verse or topic<input type="search" name="q" maxLength={100} dir="auto" defaultValue={q} placeholder="2:124, Ghadīr, Karbala…"/></label>
      <label>Subject<select name="group" defaultValue={group}><option value="">All subjects</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label>
      {selected&&<input type="hidden" name="status" value={selected}/>}
      <button type="submit">Search</button>
    </form>
    <nav className="fd-browse" aria-label="Filter review results">{["",...options].map(name=>
      <Link key={name} prefetch={false} aria-current={name===selected?"true":undefined} href={query(name)}>{name||"All"} <span>{forStatus(name).length}</span></Link>)}</nav>
    <div className="fd-count"><b>{rows.length} {rows.length===1?"question":"questions"}</b>{(q||group||selected)&&<Link href={reviewPath}>Clear filters</Link>}</div>
    {!rows.length&&<p>Try a verse number, a shorter search or a different subject.</p>}
    {subjects.map(name=>{
      const found=rows.filter(s=>s.group===name);
      if(!found.length)return null;
      return <details key={name+q+group+selected} className="fd-group" open={!!(q||group||selected)||name==="Foundations"}>
        <summary>{name} · {found.length}</summary>
        <div className="rr-list">{found.map(({id,topic,question})=>
          <Link key={id} prefetch={false} href={dossierPath(id)+"#review"} data-review={id}>
            <span className="rr-tag">{reviews.get(id)?.status??"Withheld"} · Quran {topic.verse}</span>
            <strong>{topic.name}</strong><span>{question}</span>
          </Link>)}</div>
      </details>;
    })}
  </article>;
}
