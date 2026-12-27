import Link from "next/link";
import { useState } from "react";
import type { Heritage, VerseStudy } from "../lib/verse-study";
import { topics } from "../lib/topics";
import { readerURL } from "../lib/quran-reference";
import { evidenceKey } from "../lib/evidence-search";
import { extended, groups } from "../lib/expanded";
import {areas,sections,reassessments} from "../lib/reassessment";
import { debateFor } from "../lib/debates";

export function StudyDirectory({studies,mizan,heritage,originalsOnly=false}: {originalsOnly?:boolean;studies:VerseStudy[];mizan:boolean;heritage:Heritage[]}) {
  const [subject,setSubject]=useState("");
  const [section,setSection]=useState("");
  const [compact,setCompact]=useState(true);
  const options=Array.from(reassessments.values()).filter(r=>!originalsOnly||studies.some(s=>s.id===r.id));
  const branches=sections.filter(name=>options.some(s=>s.section===name&&s.area===subject));
  const [query, setQuery] = useState("");
  const matches = (text:string) => evidenceKey(query).split(" ").every(word=>evidenceKey(text).includes(word));
  const [area,setArea]=useState("");
  const [confidence, setConfidence] = useState("");
  const [collection, setCollection] = useState("");
  const collections = Array.from(new Set([...studies.flatMap(s => s.guide?.dossier?.collections ?? []), ...heritage.map(h=>h.collection)])).sort();
  const records = mizan || area || subject ? [] : heritage.filter(h=>(!collection || h.collection===collection) && matches([h.title,h.locator,h.collection].join(" ")));
  const available = topics.flatMap(topic => {
    const classification=reassessments.get(topic.id);
    if(subject && classification?.area!==subject)return [];
    if(section && classification?.section!==section)return [];
    const group=extended.get(topic.id)?.group ?? (topic.id.startsWith("context-")?"Verse studies":"Original debates");
    if (area && area!==group) return [];
    const study = studies.find(s => s.id === topic.id && s.surah + ":" + s.ayah === topic.verse);
    const decision=study && debateFor(study);
    return study && (!mizan || !confidence || decision?.assessment.confidence===confidence) && matches([topic.name,topic.verse,study.title,study.id,classification?.area,classification?.section,...topic.aliases,decision?.question,decision?.winner,decision?.loser,decision?.review?.alignment,study.guide?.dossier?.proposition].join(" ")) && (!collection || study.guide?.dossier?.collections.includes(collection)) ? [{study,topic}] : [];
  });
  function changeSubject(value:string){
    setSubject(value);setSection("");setArea("");setCollection("");
  }
  return <section className="study-directory" id="directory" tabIndex={-1}>
    <div className="directory-heading">
      <div>
        <p>{originalsOnly ? "Each AI verdict weighs the individual texts, the combined evidence and the consistency of both arguments. Open a question to see the Sunni and Twelver Shia cases side by side." : mizan ? "Choose a subject, then narrow it to a question. Each scale compares two arguments. A level scale means the evidence leaves the question open."
          : "Read Sunni and Twelver Shia sources by topic, compare two reports or explore how each report was transmitted."}</p>
        <div className="study-links">
          {mizan && <Link href="/mizan/prophetic-choice/">Who was to lead after the Prophet? →</Link>}
          {mizan && (originalsOnly ? <Link href="/mizan/">All 100 studies</Link> : <Link className="review-index-link" href="/mizan/verdicts/">16 cumulative verdicts →</Link>)}
          {mizan ? <Link href="/methodology/">How we decide</Link> : <a href="#archive">Browse all source records</a>}
          <Link href="/turath/readings/">The Household in Quran and practice</Link>
          <Link href="/turath/readings/#books">Browse the new books</Link>
          <Link href="/search/">Search the collection</Link>
        </div>
      </div>
    </div>
    <div className="topic-shelf">
      <div className="topic-areas" role="group" aria-label="Browse by subject">
        {["",...areas.filter(name=>options.some(r=>r.area===name))].map(name=>
          <button key={name} type="button" aria-pressed={subject===name} onClick={()=>changeSubject(name)}>
            {name||"All subjects"} <span>{name?options.filter(r=>r.area===name).length:options.length}</span>
          </button>)}
      </div>
      {subject&&<div className="topic-sections" role="group" aria-label="Subcategories">
        {["",...branches].map(name=><button type="button" key={name} aria-pressed={section===name}
          onClick={()=>setSection(name)}>{name||"All in "+subject}</button>)}
      </div>}
    </div>
    <div className="search-options directory-search">
      <label>Find a topic or verse<input type="search" value={query} placeholder="Fadak, Saqifah, 2:255…" onChange={e=>setQuery(e.target.value)}/></label>
      {!originalsOnly && <label>Study area<select value={area} onChange={e=>{setSubject("");setSection("");setArea(e.target.value);setCollection("")}}>
        <option value="">All studies</option>
        {["Original debates","Verse studies",...groups].map(name=><option key={name}>{name}</option>)}
      </select></label>}
      {mizan && <label>Verdict confidence<select value={confidence} onChange={e=>setConfidence(e.target.value)}>
        <option value="">All levels</option>
        {["High","Moderate","Limited"].map(level=><option key={level}>{level}</option>)}
      </select></label>}
      {query && <button type="button" className="text-link" onClick={()=>setQuery("")}>Clear search</button>}
    </div>
    {!mizan && !area && collections.length>0 && <div className="collection-filters" role="group" aria-label="Filter accounts">
      {["", ...collections].map(c => <button key={c} aria-pressed={c===collection} onClick={()=>setCollection(c)}>{c || "All accounts"}</button>)}
    </div>}
    <p className="muted" role="status">{available.length} of {studies.length} {mizan ? "debates" : "topics"}{!mizan && !area && !subject && heritage.length>0 && " · "+records.length+" of "+heritage.length+" independent records"}</p>
    {records.length>0 && <section className="heritage-index">
      <h3>Heritage readings</h3>
      <p>Draft accounts and catalogue notes · No Mizan finding</p>
      {records.map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a><br/><span className="muted">{h.collection} · {h.edition}</span></p>)}
    </section>}
    {originalsOnly && <p className="credit">26 December 2026 · OpenAI Codex · AI self-review</p>}
    <div className="directory-actions">
      <button className="text-link" type="button" onClick={()=>setCompact(!compact)}>{compact?"Show argument summaries":"Show questions only"}</button>
      {(area||query||confidence||subject||collection)&&<button className="text-link" type="button" onClick={()=>{changeSubject("");setQuery("");setConfidence("")}}>Clear filters</button>}
    </div>
    <ol className={compact?"questions-only":""}>{available.map(({topic,study}) => {
      const verdict = mizan && debateFor(study);
      const href = "/mizan/"+study.id+"/";
      return <li key={study.id}>
        <div>
          <p className="eyebrow">{reassessments.get(study.id)?.section} · {mizan ? topic.name : study.references.length + " source records"}</p>
          <h3>{mizan ? <Link href={href} prefetch={false}>{verdict ? verdict.question : study.title}</Link>
            : <a href={"#"+study.id}>{topic.name}</a>}</h3>
          {verdict ? <div className="outcome-preview">
            <p><strong>{verdict.open?"Argument A":"Winner"}</strong> {verdict.winner}</p><p><strong>{verdict.open?"Argument B":"Loser"}</strong> {verdict.loser}</p>
          </div> : <p>{mizan ? "Verdict pending for this edition." : study.title}</p>}
          {verdict && <p className="credit verdict-confidence">{verdict.open?"Open · ":null}{verdict.assessment.confidence} confidence · <Link prefetch={false} href={href+"#"+study.id+"-criteria"}>Five criteria</Link></p>}
          {verdict && !verdict.open && verdict.review && <p className="position-note">{verdict.review.alignment}</p>}
        </div>
        <div className="study-links">
          {mizan ? <Link href={href} prefetch={false}>Read assessment →</Link> : <a href={"#"+study.id+"-sources"}>Open sources →</a>}
          <Link href={readerURL(study.surah,study.ayah)}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
          {mizan ? <Link href={"/turath/#"+study.id+"-sources"}>{study.references.length} sources</Link>
            : <Link href={href} prefetch={false}>Debate verdict</Link>}
        </div>
      </li>;
    })}</ol>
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
