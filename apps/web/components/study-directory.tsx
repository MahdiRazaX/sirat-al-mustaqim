import Link from "next/link";
import { useState } from "react";
import type { Heritage, VerseStudy } from "../lib/verse-study";
import { topics } from "../lib/topics";
import { readerURL } from "../lib/quran-reference";
import { scaleState } from "../lib/mizan";
import { evidenceKey } from "../lib/evidence-search";
import { Scale } from "./dossier";

export function StudyDirectory({studies,mizan,heritage}: {studies:VerseStudy[];mizan:boolean;heritage:Heritage[]}) {
  const [query, setQuery] = useState("");
  const matches = (text:string) => evidenceKey(query).split(" ").every(word=>evidenceKey(text).includes(word));
  const [collection, setCollection] = useState("");
  const collections = Array.from(new Set([...studies.flatMap(s => s.guide?.dossier?.collections ?? []), ...heritage.map(h=>h.collection)])).sort();
  const records = mizan ? [] : heritage.filter(h=>(!collection || h.collection===collection) && matches([h.title,h.locator,h.collection].join(" ")));
  const available = topics.flatMap(topic => {
    const study = studies.find(s => s.id === topic.id && s.surah + ":" + s.ayah === topic.verse);
    return study && matches([topic.name,topic.verse,study.title,study.id,study.guide?.dossier?.proposition].join(" ")) && (!collection || study.guide?.dossier?.collections.includes(collection)) ? [{study,topic}] : [];
  });
  return <section className="study-directory" id="directory" tabIndex={-1}>
    <div className="directory-heading">
      <div><h2>{mizan ? "Research questions" : "Accounts and collections"}</h2>
        <p>{mizan ? "Read the named positions, inspect each witness and examine objections. Read the AI assessment for each published question. A level scale means no position has been ranked."
          : "Explore the editions, locators and sources behind each account. AI assessments are labelled separately from working notes."}</p>
        <div className="study-links">
          {mizan ? <Link href="/methodology/">How the scale works</Link> : <a href="#archive">Browse all source records</a>}
          <Link href="/search/">Search the collection</Link>
        </div>
      </div>
      {mizan && <Scale state={scaleState("pending","pending_review")}/>}
    </div>
    <div className="search-options directory-search">
      <label>Find a study by topic or verse<input type="search" value={query} placeholder="Fadak, Saqifah, 2:255…" onChange={e=>setQuery(e.target.value)}/></label>
      {query && <button type="button" className="text-link" onClick={()=>setQuery("")}>Clear search</button>}
    </div>
    {!mizan && collections.length>0 && <div className="collection-filters" role="group" aria-label="Filter accounts">
      {["", ...collections].map(c => <button key={c} aria-pressed={c===collection} onClick={()=>setCollection(c)}>{c || "All accounts"}</button>)}
    </div>}
    <p className="muted" role="status">{available.length} of {studies.length} studies{!mizan && heritage.length>0 && " · "+records.length+" of "+heritage.length+" independent records"}</p>
    {records.length>0 && <section className="heritage-index">
      <h3>Heritage readings</h3>
      <p>Draft accounts and catalogue notes · No Mizan finding</p>
      {records.map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a><br/><span className="muted">{h.collection} · {h.edition}</span></p>)}
    </section>}
    <ol>{available.map(({topic,study}) => <li key={study.id}>
      <div>
        <p className="eyebrow">{mizan ? (study.edition ? "Published AI analysis" : "Working notes") : study.guide?.dossier?.collections.join(" · ")}</p>
        <h3><a href={"#"+study.id}>{topic.name}</a></h3>
        <p>{mizan ? study.title : study.guide?.dossier?.setting ?? study.scope}</p>
        {mizan && (study.guide?.dossier || study.edition) && <details className="scale-preview">
          <summary>Inspect the scale</summary>
          <div className="assessment-head">
            <div><strong>{study.guide?.dossier?.proposition ?? study.scope}</strong>
            {study.edition && <p>{study.edition.answer}</p>}<p>What would clarify it? {study.guide?.dossier?.test ?? study.edition?.test}</p></div>
            <Scale state={scaleState("pending","pending_review")}/>
          </div>
          <a href={"#"+study.id+(study.guide?"-positions":"-sources")}>Compare sources</a>
        </details>}
      </div>
      <div className="study-links">
        <Link href={readerURL(study.surah,study.ayah)}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
        <a href={"#"+study.id+(mizan ? "-matrix" : "-sources")}>{mizan ? "Weigh the evidence" : "Source records"} ({study.references.length})</a>
        <Link href={mizan ? "/turath/#"+study.id : "/mizan/#"+study.id}>{mizan ? "Turath" : "Mizan"}</Link>
      </div>
    </li>)}</ol>
  </section>;
}

export function HeritageAccount({hash, records}: {hash:string; records:Heritage[]}) {
  const item = records.find(h=>"heritage-"+h.id===hash);
  const topic = topics.find(t=>t.id===item?.related);
  if (!item) return <p id={hash} tabIndex={-1} className="notice">Record unavailable. <a href="#directory">All accounts</a></p>;
  return <article className="heritage-account" id={hash} tabIndex={-1}>
    <p className="eyebrow">{item.collection} · Draft · Pending review</p>
    <h2>{item.title}</h2>
    <p>{item.narrative}</p>
    <h3>What remains open</h3>
    <p>{item.limits}</p>
    <h3>Source and locator</h3>
    <p><a href={item.url}>{item.edition}</a><br/>{item.locator}</p>
    <p className="muted">Reference checked <time dateTime={item.checked}>{item.checked}</time>. This is an editorial summary. Text and images remain with the linked source. Attribution and authenticity have not been independently assessed here.</p>
    {item.id==="mingana-1572a" && <nav className="study-links" aria-label="Read the corresponding Quran passages">
      {[ [18,17],[19,91],[20,1] ].map(([s,a])=><Link key={s} href={readerURL(s,a)}>Quran {s}:{a}</Link>)}
    </nav>}
    {topic && <div className="study-links">
      <a href={"#"+topic.id}>Related study · {topic.name}</a>
      <Link href={"/mizan/#"+topic.id+"-matrix"}>Mizan · {topic.name}</Link>
    </div>}
    <DraftVersion id={hash} digest={item.draftHash}/>
    <h3>Continue in Turath</h3>
    {records.filter(h=>h.id!==item.id).map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a></p>)}
    <a href="#directory">All accounts</a>
  </article>;
}

export function DraftVersion({id,digest}:{id:string;digest?:string}) {
  if (!digest) return null;
  return <details className="draft-version">
    <summary>Check draft version</summary>
    <p>This link checks the current record against the saved SHA-256 digest. It does not preserve a copy of a withdrawn draft or certify approval.</p>
    <code>{digest}</code>
    <p><a href={"#review~"+id+"~"+digest}>Open version check</a></p>
  </details>;
}
