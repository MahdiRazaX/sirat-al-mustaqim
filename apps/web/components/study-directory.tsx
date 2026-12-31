import Link from "next/link";
import {wordLabels} from "./word-finder";
import {useSearchParams} from "next/navigation";
import { Suspense, useState } from "react";
import type { Heritage, VerseStudy } from "../lib/verse-study";
import { topics } from "../lib/topics";
import { readerURL } from "../lib/quran-reference";
import { evidenceKey } from "../lib/evidence-search";
import { extended, groups } from "../lib/expanded";
import {areas,sections,reassessments} from "../lib/reassessment";
import { debateFor, originals } from "../lib/debates";

type DirectoryProps={originalsOnly?:boolean;studies:VerseStudy[];mizan:boolean;heritage:Heritage[]};
export function StudyDirectory(props:DirectoryProps){
  return <Suspense fallback={<p>Preparing the index…</p>}><Directory {...props}/></Suspense>;
}
function Directory({studies,mizan,heritage,originalsOnly=false}:DirectoryProps) {
  const params=useSearchParams();
  const read=(key:string)=>params.get(key)?.slice(0,120)??"";
  function filter(changes:Record<string,string>){
    const url=new URL(window.location.href);
    for(const [k,v] of Object.entries({show:"",...changes})){
      if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
    }
    window.history.replaceState(null,"",url);
  }
  const showAll=read("show")==="all";
  const result=mizan?read("finding"):"";
  const outcomes=new Map(studies.map(s=>[s.id,debateFor(s)]));
  const states=Array.from(outcomes.values());
  const tally=[
    ["","All",studies.length],
    ["finding","Findings",states.filter(s=>s&&!s.open).length],
    ["open","Open",states.filter(s=>s?.open).length],
    ["pending","Pending",states.filter(s=>!s).length]
  ] as const;
  const options=Array.from(reassessments.values()).filter(r=>outcomes.has(r.id));
  const subjects=areas.filter(name=>options.some(r=>r.area===name));
  const subject=subjects.includes(read("subject"))?read("subject"):"";
  const branches=sections.filter(name=>options.some(s=>s.section===name&&s.area===subject));
  const section=branches.includes(read("section"))?read("section"):"";
  const compact=read("display")!=="summary";
  const [query,setQuery]=useState(read("q"));
  const matches=(text:string)=>evidenceKey(query).split(" ").every(word=>evidenceKey(text).includes(word));
  const area=originalsOnly?"":read("series");
  const confidence=mizan?read("confidence"):"";
  const collection=mizan?"":read("collection");
  const verseCount=topics.filter(t=>t.id.startsWith("context-")).length;
  const advanced=!!(area||confidence||collection);
  const collections = Array.from(new Set([...studies.flatMap(s => s.guide?.dossier?.collections ?? []), ...heritage.map(h=>h.collection)])).sort();
  const records = mizan || area || subject ? [] : heritage.filter(h=>(!collection || h.collection===collection) && matches([h.title,h.locator,h.collection].join(" ")));
  const available = topics.flatMap(topic => {
    const classification=reassessments.get(topic.id);
    if(subject && classification?.area!==subject)return [];
    if(section && classification?.section!==section)return [];
    const group=extended.get(topic.id)?.group ?? (topic.id.startsWith("context-")?"Verse studies":"Original debates");
    if (area==="Additional questions" ? !extended.has(topic.id) : area && area!==group) return [];
    const study = studies.find(s => s.id === topic.id && s.surah + ":" + s.ayah === topic.verse);
    const decision=outcomes.get(topic.id);
    if(result&&result!==(!decision?"pending":decision.open?"open":"finding"))return [];
    return study && (!mizan || !confidence || decision?.assessment.confidence===confidence) && matches([topic.name,topic.verse,wordLabels(topic.id),study.title,study.id,classification?.area,classification?.section,...topic.aliases,decision?.question,decision?.winner,decision?.loser,decision?.review?.alignment,study.guide?.dossier?.proposition].join(" ")) && (!collection || study.guide?.dossier?.collections.includes(collection)) ? [{study,topic}] : [];
  });
  function changeSubject(value:string){
    filter({subject:value,section:"",collection:""});
  }
  const filtered=!!(query||subject||advanced||result);
  const list=showAll?available:available.slice(0,20);
  return <section className="study-directory study-layout" id="directory" tabIndex={-1}>
    <div className="directory-heading">
      {mizan?<><nav className="study-links" aria-label="Study tools">
        {originalsOnly&&<Link href="/mizan/">← All {topics.length} studies</Link>}
        <Link href="/dalalah/">Word studies</Link><Link href="/mizan/review/">Cumulative reviews</Link><Link href="/methodology/">Method</Link>
      </nav>
      <p className="credit">These are edition-specific AI scale findings, not cumulative review results. Independent scholarly review pending.</p>
      {originalsOnly&&<p>The first {studies.length} questions are one collection within Mizan. Counts reflect the current edition.</p>}
      <div className="dl-counts" role="group" aria-label="Filter by finding">
        {tally.map(([key,label,count])=>key==="pending"&&!count?null:
          <button type="button" key={key} aria-pressed={key===result} onClick={()=>filter({finding:key})}>
            <strong>{count}</strong> {label}
          </button>)}
      </div>
      {!originalsOnly&&<details className="dl-fold dl-scope">
        <summary>About the {topics.length} studies</summary>
        <p>The collection began with {originals.size} debates. We added {verseCount} verse studies and {extended.size} further questions. Each of the {topics.length} studies weighs one claim. A finding favours an argument on that claim. An open question has no clear winner.</p>
        <Link href="/mizan/verdicts/">Browse the original debates →</Link>
      </details>}
      </>:<a href="#archive">Browse all source records →</a>}
    </div>
    <div className="dl-catalogue">
    <div className="topic-shelf">
      <p className="eyebrow">Subjects</p>
      <div className="topic-areas" role="group" aria-label="Browse by subject">
        {["",...subjects].map(name=>
          <button key={name} type="button" aria-pressed={subject===name} onClick={()=>changeSubject(name)}>
            {name||"All subjects"} <span>{name?options.filter(r=>r.area===name).length:options.length}</span>
          </button>)}
      </div>
    </div>
    <div className="dl-results">
    <div className="search-options directory-search">
      <label>Find a topic or verse<input type="search" dir="auto" maxLength={120} value={query} placeholder="Mubāhalah, 3:61, Karbala…" onChange={e=>{setQuery(e.target.value);filter({q:e.target.value})}}/></label>
      <label className="dl-mobile">Subject<select aria-label="Subject" value={subject} onChange={e=>changeSubject(e.target.value)}>
        <option value="">All subjects</option>
        {subjects.map(name=><option key={name} value={name}>{name} ({options.filter(o=>o.area===name).length})</option>)}
      </select></label>
      <details className="dl-filter" open={advanced||undefined}>
        <summary>Filters{advanced?" · on":""}</summary>
        <div>
        {!originalsOnly && <label>Study area<select value={area} onChange={e=>filter({series:e.target.value,collection:""})}>
          <option value="">All studies</option>
          <option value="Original debates">Original debates ({originals.size})</option>
          <option value="Verse studies">Verse studies ({verseCount})</option>
          <option value="Additional questions">Additional questions ({extended.size})</option>
          <optgroup label="Within additional questions">{groups.map(name=><option key={name}>{name}</option>)}</optgroup>
        </select></label>}
        {mizan && <label>Verdict confidence<select value={confidence} onChange={e=>filter({confidence:e.target.value})}>
          <option value="">All levels</option>
          {["High","Moderate","Limited"].map(level=><option key={level}>{level}</option>)}
        </select></label>}
        </div>
      </details>
    </div>
    {subject&&<div className="topic-sections" role="group" aria-label="Subcategories">
      {["",...branches].map(name=><button type="button" key={name} aria-pressed={section===name}
        onClick={()=>filter({section:name})}>{name||"All in "+subject}</button>)}
    </div>}
    {!mizan && !area && !subject && collections.length>0 && <div className="collection-filters" role="group" aria-label="Filter accounts">
      {["", ...collections].map(c => <button key={c} aria-pressed={c===collection} onClick={()=>filter({collection:c})}>{c || "All accounts"}</button>)}
    </div>}
    <div className="directory-actions">
      <p className="muted" role="status">Showing {list.length} of {available.length} {mizan?"studies":"topics"}{!mizan && !area && !subject && heritage.length>0 && " · "+records.length+" of "+heritage.length+" independent records"}</p>
      {mizan&&!!list.length&&<button className="text-link" type="button" onClick={()=>filter({display:compact?"summary":"",show:showAll?"all":""})}>{compact?"Show argument summaries":"Show questions only"}</button>}
      {filtered&&<button className="text-link" type="button" onClick={()=>{setQuery("");filter({subject:"",q:"",section:"",confidence:"",series:"",finding:"",collection:""})}}>Clear filters</button>}
    </div>
    {!available.length&&!records.length&&<p>No results. Clear a filter or try a different word.</p>}
    {records.length>0 && <section className="heritage-index">
      <h3>Heritage readings</h3>
      <p>Draft accounts and catalogue notes · No Mizan finding</p>
      {records.map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a><br/><span className="muted">{h.collection} · {h.edition}</span></p>)}
    </section>}
    <ol className={compact?"questions-only":""}>{list.map(({topic,study}) => {
      const verdict = mizan && outcomes.get(study.id);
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
        <div className="study-links dl-row-links">
          {mizan ? <Link href={href} prefetch={false}>Read assessment →</Link> : <a href={"#"+study.id+"-sources"}>Open sources →</a>}
          <Link href={readerURL(study.surah,study.ayah)}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
          {mizan ? <Link href={"/turath/#"+study.id+"-sources"}>{study.references.length} sources</Link>
            : <Link href={href} prefetch={false}>Debate verdict</Link>}
        </div>
      </li>;
    })}</ol>
    {available.length>20&&<button type="button" className="dl-more" onClick={()=>{filter({show:showAll?"":"all"});if(showAll)document.getElementById("directory")?.focus()}}>{showAll?"Show first 20":"Show all "+available.length+(mizan?" studies":" topics")}</button>}
    </div></div>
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
