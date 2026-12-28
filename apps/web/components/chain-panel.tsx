import Link from "next/link";
import {chainIndex,sharedNames,type ChainReading} from "../lib/chain-reading";

export function ChainPanel({reading}:{reading:ChainReading}){
  const {card,reports,people,links}=reading;
  const sources=new Map(links.map(s=>[s.id,s]));
  function references(ids:string[]){
    return <ul className="cr-links">{ids.map(id=>{
      const ref=sources.get(id)!;
      return <li key={id}><a href={ref.url}>{ref.name} ↗</a></li>;
    })}</ul>;
  }
  return <section id="chains" className="cr" aria-labelledby="cr-title">
    <p className="rr-tag">Hadith transmission · Quran {card.verse} · Open</p>
    <h2 id="cr-title">{card.title}</h2>
    <p className="cr-lead">{card.result}</p>
    <p>{card.context}</p>
    <details><summary>Read the commentaries</summary>{references(card.sources)}</details>
    <h3>Where the accounts overlap</h3>
    <p>{card.overlap}</p>
    <h3>Trace the reports</h3>
    <p className="rr-fine">Open a report for its wording, chain and grading. Read each path from the collector’s side back to the reported source.</p>
    {reports.map(r=>{
      const shared=sharedNames(r.paths);
      return <details key={r.id} data-chain={r.id}>
        <summary><span><small>{r.tradition} · {sources.get(r.source)!.name.split(" · ").at(-1)}</small>{r.label}</span></summary>
        <p>{r.claim}</p>
        <div className="cr-paths">
          {r.paths.map((path,i)=><div key={i}>
            {r.paths.length>1&&<b>Path {i+1}</b>}
            <ol>{path.map((n,j)=><li key={j}>{shared.has(n)?<mark>{n}</mark>:n}</li>)}</ol>
          </div>)}
        </div>
        {shared.size>0&&<p className="rr-fine">Highlighted names recur across these paths.</p>}
        <p><strong>Assessment</strong> · {r.grade}</p>
        <p>{r.detail}</p>
        {references([r.source,...r.sources])}
      </details>;
    })}
    <h3>What the critics said</h3>
    {people.map(p=><details key={p.id} data-critic={p.id}>
      <summary><span>{p.name}<bdi lang="ar" dir="rtl">{p.arabic}</bdi></span></summary>
      <p>{p.comment}</p>{references(p.sources)}
    </details>)}
    <div className="rr-pair cr-arguments">
      <section><h3>The Twelver argument</h3><p>{card.support}</p></section>
      <section><h3>The strongest challenge</h3><p>{card.challenge}</p></section>
    </div>
    <h3>What could settle it?</h3><p>{card.test}</p>
    <details><summary>Method and limits · {links.length} source locations</summary>
      <p>These are original summaries of linked editions. A grouped name preserves a branch. A second collection or a matching name alone cannot prove independence.</p>
      <p>Ṣaḥīḥ means sound in the stated system, ḥasan means good, and gharīb indicates rarity at a point in transmission. Omission from a selection is not a negative grade. Criticism of one narrator does not settle the whole report.</p>
      <p>The grading panels are secondary references. Only selected narrators and digital texts were checked. Full print and manuscript collation, identities, meetings and chain grades remain incomplete. This reading leaves the Mīzān assessment unchanged.</p>
      {references(links.map(s=>s.id))}
    </details>
    <p className="rr-fine">Original AI analysis and self-review · OpenAI Codex · 27 December 2026. Independent scholarly review pending.</p>
    <nav><Link href={chainIndex}>All chain reviews →</Link><a href="#review">Back to the finding ↑</a></nav>
  </section>;
}
