import Link from "next/link";
import {connection} from "next/server";
import {notFound} from "next/navigation";
import {series} from "../../../lib/dossier-collection";
import {compare,type Query} from "../../../lib/research";
import {readerURL} from "../../../lib/quran-reference";
import {briefPath,currentBrief,correctionPath,pinned,reviewHome} from "../../../lib/scholarly-review";
import "../review.css";

type Props={params:Promise<{id:string}>;searchParams:Promise<Query>};
export async function generateMetadata({params}:Props){
  const {id}=await params;
  return {title:(series.find(e=>e.id===id)?.topic.name??"Study")+" · Review brief",robots:{index:false}};
}
export default async function ReviewBrief({params,searchParams}:Props){
  await connection();
  const {id}=await params;
  if(!series.some(s=>s.id===id))notFound();
  const {rev}=await searchParams;
  const b=await currentBrief(id);
  if(!b||rev!==undefined&&rev!==b.revision)return <article className="sr-desk">
    <Link href={reviewHome}>← All briefs</Link><h1>Revision unavailable</h1>
    {b?<><p>The requested revision does not match the current evidence. Check the new brief before making a correction.</p>
      <Link href={briefPath(id)}>Read the current brief →</Link></>:<p>The source record and review must match before we show this study.</p>}
  </article>;
  const [s,a]=b.verse.split(":").map(Number);
  return <article className="sr-desk sr-brief">
    <nav aria-label="Review navigation"><Link href={reviewHome}>← All briefs</Link>
      <Link href={readerURL(s,a)}>{b.related?"Related verse":"Quran"} {b.verse}</Link><Link href={compare(id)}>Compare evidence →</Link></nav>
    <header>
      <p className="sr-label">{b.title} · Independent review pending</p>
      <h1>{b.question}</h1>
      <p>AI analysis from a Twelver Shia perspective. No signed scholarly endorsement is attached to this brief.</p>
      <div className="sr-actions"><a href="#citations">Check {b.references.length} citations ↓</a>
        <a className="sr-primary" href={briefPath(id)+"worksheet/?rev="+b.revision} download>Download worksheet (.txt)</a></div>
    </header>
    <div className="sr-pair">
      <section><h2>Sunni reading</h2><p>{b.sunni}</p></section>
      <section><h2>Twelver Shia reading</h2><p>{b.shia}</p></section>
    </div>
    <section className="sr-finding">
      <div><h2>AI finding · {b.status}</h2><p>{b.reason}</p></div>
      <div><h3>Strongest objection</h3><p>{b.objection}</p><h3>What could change it?</h3><p>{b.test}</p></div>
    </section>
    {b.chain&&<section className="sr-chain"><p className="sr-label">Transmission check</p>
      <h2>{b.chain.title}</h2><p>{b.chain.result}</p><p>{b.chain.overlap}</p>
      <h3>Next check</h3><p>{b.chain.test}</p>
      <Link href={"/turath/dossiers/"+id+"/#chains"}>Inspect the chains →</Link>
    </section>}
    <section id="citations">
      <h2>Check the citations</h2>
      <p>These are the sources used in the cumulative finding. Verify the edition and locator, then explain any discrepancy in a private draft.</p>
      <ol>{b.references.map((r,i)=><li key={r.id}>
        <div><small>{r.tradition} · {r.edition}</small>
          <a href={r.url} rel="noreferrer"><bdi dir="auto">{r.work} ↗</bdi></a>
          <span dir="auto">{r.locator}</span></div>
        <Link prefetch={false} href={correctionPath(b,r.id)}>Suggest a correction<span className="sr-ordinal"> · {i+1}</span></Link>
      </li>)}</ol>
    </section>
    <footer><p className="sr-label">Review record{b.issued?" · Study issued "+b.issued:""}</p>
      <p>Save this link with your notes. It will warn you if the evidence or analysis changes.</p>
      <Link href={pinned(b)}>Link to this revision →</Link>
      <code>{b.revision}</code>
      <Link href={reviewHome}>← All review briefs</Link>
    </footer>
  </article>;
}
