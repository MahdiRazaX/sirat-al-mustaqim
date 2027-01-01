import {closeReadings,imprint,kamilEdition} from "../lib/edition-matches";
import Link from "next/link";
import {reportKey,reportPath} from "../lib/report-path";
import {byId} from "../lib/report-directory";
import type {Guide} from "../lib/turath-paths";

export function EditionNote({guide}:{guide:Guide}){
 const record=kamilEdition(guide.locator);
 if(!record)return null;
 return <section className="fw-text">
  <h2>Compare the numbering</h2>
  <p>{record.note}</p>
  <p><a href={imprint}>Arabic imprint · p. 2 ↗</a></p>
  <details className="fw-fold"><summary>Digital cross-reference · {guide.locator.split(" · ")[0]}</summary>
   <p><a href={guide.url}>{guide.edition} ↗</a> · {guide.locator}</p>
   <p>Translation credit belongs to the linked digital edition. The Arabic page above is a separate witness. A different name or number alone cannot establish how a reading arose.</p>
  </details>
 </section>;
}

export function PassageComparison({collection,id}:{collection:"karbala"|"guides";id:string}){
 const item=closeReadings[collection][id];
 if(!item)return null;
 return <details className="passage-comparison">
  <summary>{item.title}</summary>
  <p>{item.reading}</p>
  <p><strong>Weigh the evidence</strong> · {item.challenge}</p>
  <ol>{item.sources.map((source,i)=>{
   const ref=source.url.match(/^https:\/\/thaqalayn\.com\/hadith\/(\d+\/\d+\/\d+\/\d+)$/)?.[1];
   const key=reportKey(source.url);
   const report=key&&byId.get(key);
   return <li key={i}><a href={source.url}>{source.name} ↗</a> · {source.locator}
    {report?<Link href={reportPath(report.id)} prefetch={false}> · Compare report</Link>:ref&&<Link href={"/turath/library/?q="+ref} prefetch={false}> · Find locator in report index</Link>}</li>;
  })}</ol>
  <small>Original AI analysis · {item.reviewedOn??"30 December 2026"} · Independent review pending</small>
 </details>;
}
