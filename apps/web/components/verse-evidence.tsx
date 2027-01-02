import Link from "next/link";
import {kamilMatchFromUrl} from "../lib/edition-matches";
import {type StudyEvidence,type CloseReading} from "../lib/verse-evidence";

export function ReadTogether({note}:{note:CloseReading}){
 const checked=note.supplementalContext?.map(s=>s.checked).sort().at(-1)??note.checked??"2026-12-30";
 return <section className="ve-note">
  <small>Close reading · AI analysis · {checked}</small>
  <h3>{note.title}</h3>
  <p>{note.context}</p>
  <div className="ve-pair">{[note.sunni,note.shia].map((text,i)=><div key={i}>
   <h4>{i?"Nūr al-Qurʾān":"Ibn Kathīr"}</h4>
   <p>{text}</p>
   <a href={note.sources[i].url}>{note.sources[i].locator} ↗</a>
   <small>{note.sources[i].name}</small>
  </div>)}</div>
  <h4>What follows from the comparison?</h4>
  <p>{note.test}</p>
  {note.supplementalContext?.map(s=><details key={s.id} className="ve-review">
   <summary>Supplemental passage audit · {s.checked}</summary>
   <p>{s.note}</p><small>Source record {s.id} · Supplemental annotation, not a revised Mizan dossier</small>
  </details>)}
  {note.editionNote&&<aside className="ve-related"><h4>Check the translation</h4><p>{note.editionNote}</p></aside>}
  {note.sources.length>2&&<ul>{note.sources.slice(2).map(s=>{
   const kamil=kamilMatchFromUrl(s.url);
   return <li key={s.url+s.locator}><a href={s.url}>{s.name} · {s.locator} ↗</a>{kamil&&<Link href={"/turath/library/?q="+kamil.pointer} prefetch={false}> · Arabic edition comparison</Link>}</li>})}</ul>}
  {note.related?.length? <nav aria-label="Continue this comparison" className="vr-links">{note.related.map(link=><Link key={link.href} prefetch={false} href={link.href}>{link.label} →</Link>)}</nav>:null}
  <small>Editorial paraphrases · Independent review pending</small>
 </section>;
}

export function TafsirNotes({rows}:{rows:StudyEvidence[]}){
 return <>{rows.map(r=><details key={r.id} className="ve-review">
  <summary>{r.question}</summary>
  <h4>Reading the Quran in context</h4>
  <p>{r.context}</p>
  {r.direct.length>0&&<div className="ve-pair">{r.direct.map(c=><div key={c.id}>
   <h4>{c.tradition}</h4>
   {c.note&&<p>{c.note}</p>}
   <a href={c.url}>{c.work} ↗</a>
   <small>{c.edition} · {c.locator}</small>
  </div>)}</div>}
  <h4>How the evidence fits</h4>
  <p>{r.reading}</p>
  <h4>Objection</h4><p>{r.challenge}</p>
  <h4>What would change the reading?</h4><p>{r.test}</p>
  {!!(r.extra.length+r.notes.length)&&<>
   <h4>Other commentary cited in this study</h4>
   <p>Check each locator. Some commentaries discuss a parallel verse.</p>
   <ul>{[...r.extra,...r.notes].map(c=><li key={c.id}>
    <a href={c.url}>{c.work} · {c.locator} ↗</a>
    <small>{c.edition} · {c.note?.startsWith("Verse locator")?"Locator only":c.note||"Consult the linked edition"}</small>
   </li>)}</ul>
  </>}
  <div className="vr-links"><Link prefetch={false} href={"/mizan/"+r.id+"/"}>Full Mizan assessment →</Link>
   <Link prefetch={false} href={"/turath/dossiers/"+r.id+"/"}>Evidence dossier →</Link></div>
  <small>AI analysis · Independent review pending</small>
 </details>)}</>;
}

export function ReportNotes({rows}:{rows:StudyEvidence[]}){
 return <>{rows.filter(r=>r.reports.length||r.pairs.length).map(r=>
  <details key={r.id} className="ve-review">
   <summary>{r.question}</summary>
   <h4>How the reports bear on the question</h4><p>{r.reportNote}</p>
   <h4>Which witnesses overlap?</h4><p>{r.overlap}</p>
   {r.reports.map(s=><details key={s.id} className="ve-route">
    <summary>{s.tradition} · {s.work} · {s.locator}</summary>
    {s.transmission&&<>
     <h4>Transmitters recorded in the study</h4>
     {s.transmission.routes.map((route,i)=><p key={i}>{route.join(" → ")}</p>)}
     <p>{s.transmission.note}</p>
    </>}
    {!s.transmission&&<p>The route has yet to be mapped here.</p>}
    {s.note&&s.note!==s.transmission?.note&&<p>{s.note}</p>}
    <p><strong>Grading and collection</strong> · {s.grade||"No named assessment recorded here. This leaves the grade open."}</p>
    <div className="vr-links"><a href={s.url}>{s.edition} ↗</a>
    {s.url.startsWith("https://thaqalayn.com/hadith/")&&<Link prefetch={false} href={"/turath/library/?q="+s.url.split("/hadith/")[1]}>Open in Turath →</Link>}</div>
   </details>)}
   {r.pairs.map(p=><div className="ve-related" key={p.title}>
    <h4>A thematic comparison · {p.title}</h4>
    <div className="vr-links"><a href={p.sunniURL}>{p.sunni} ↗</a><a href={p.shiaURL}>{p.shia} ↗</a></div>
    <small>Shared subject matter alone cannot establish a common event or an independent chain.</small>
   </div>)}
   <Link href={"/turath/dossiers/"+r.id+"/"} prefetch={false}>Read the evidence dossier →</Link>
   <small>AI analysis · Grades belong to the named sources · Independent review pending</small>
  </details>)}</>;
}
