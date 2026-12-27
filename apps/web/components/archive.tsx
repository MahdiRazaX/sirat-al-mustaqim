import Link from "next/link";
import { authorOf } from "../lib/authors";
import { authentication } from "../lib/evidence-views";
import { useState, useMemo } from "react";
import type { Heritage, VerseStudy } from "../lib/verse-study";
import {grade,relationships} from "../lib/study-projection";
export {publishedStudies,enrich,grade,relationships} from "../lib/study-projection";
import { topics } from "../lib/topics";
import { evidenceKey } from "../lib/evidence-search";

export function Archive({studies,heritage}: {studies:VerseStudy[];heritage:Heritage[]}) {
  const [collection, setCollection] = useState("");
  const [tradition, setTradition] = useState("");
  const [filter, setFilter] = useState("");
  const [shared, setShared] = useState(false);
  const [routesOnly, setRoutesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [author,setAuthor]=useState("");
  const [subject,setSubject]=useState("");
  const [limit,setLimit]=useState(16);
  const records = useMemo(()=>studies.flatMap(s => s.references.map(ref => ({
    study:s, ref, author:authorOf(ref.work), authenticated:authentication(ref),
    assessment:grade(ref.id) ?? s.guide?.dossier?.witnesses.find(w => w.id === ref.id)?.assessment ?? authentication(ref)
  }))),[studies]);
  const authors=Array.from(new Set(records.map(r=>r.author).filter(Boolean))).sort();
  const terms=evidenceKey(query).split(" ");
  const collections = Array.from(new Set([...records.map(r=>r.ref.work), ...studies.flatMap(s => s.guide?.dossier?.collections ?? []), ...heritage.map(h=>h.collection)])).sort();
  const traditions = Array.from(new Set(records.map(r => r.ref.tradition))).sort();
  const counts = new Map<string, number>();
  for (const {ref} of records) counts.set(ref.id, (counts.get(ref.id) ?? 0) + 1);
  const total = counts.size;
  const visible = records.filter(({study,ref,assessment,author:by,authenticated}) =>
    (!subject||subject===study.id)&&(!author||author===by)&&
    (!routesOnly || ref.transmission) && (!shared || (counts.get(ref.id) ?? 0) > 1) && (!collection || ref.work===collection || study.guide?.dossier?.collections.includes(collection)) && (!tradition || tradition === ref.tradition)
    && (!filter || (filter==="qualified"?authenticated:filter === "attributed" ? assessment : !assessment))
    && terms.every(t => evidenceKey([by,study.title,study.id,ref.work,ref.locator,ref.edition,ref.id,ref.note,ref.transmission?.routes.flat().join(" "),assessment].join(" ")).includes(t)));
  const independent = heritage.filter(h => !subject && !author && !routesOnly && !shared && !tradition && (!filter||filter==="none")
    && (!collection || h.collection===collection)
    && evidenceKey(query).split(" ").every(t => evidenceKey([h.title,h.edition,h.locator,h.id].join(" ")).includes(t)));
  const selection=[collection,author,topics.find(t=>t.id===subject)?.name,tradition].filter(Boolean).join(" · ");
  const unique = Array.from(new Map(visible.map(row => [row.ref.id,row.ref])).values());
  return <section className="archive" id="archive" tabIndex={-1}>
    <p className="eyebrow">Turath · Source catalogue</p>
    <h2>Browse the archive</h2>
    <p>Open a source to check its edition, follow a chain of narrators or compare two accounts. Each verdict lists the records it uses.</p>
    <div className="search-options source-filters" onChange={()=>setLimit(16)}>
      <label>Work or locator{collections.length>0 && ", or narrator"}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Muslim 2408a"/></label>
      {collections.length>0 && <label>Collection<select value={collection} onChange={e=>setCollection(e.target.value)}><option value="">All collections</option>
        {collections.map(c=><option key={c}>{c}</option>)}</select></label>}
      <label>Author or compiler<select value={author} onChange={e=>setAuthor(e.target.value)}><option value="">All authors</option>
        {authors.map(a=><option key={a}>{a}</option>)}</select></label>
      <label>Subject<select value={subject} onChange={e=>setSubject(e.target.value)}><option value="">All subjects</option>
        {topics.filter(t=>studies.some(s=>s.id===t.id)).map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
      <label>Source tradition<select value={tradition} onChange={e=>setTradition(e.target.value)}><option value="">All traditions</option>
        {traditions.map(t=><option key={t}>{t}</option>)}</select></label>
      {collections.length>0 && <label>Assessment<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All records</option>
        <option value="qualified">Meets the Mizan report filter</option><option value="attributed">Attributed assessment</option><option value="none">None recorded here</option></select></label>}
    </div>
    {collections.length>0 && <label className="archive-shared"><input type="checkbox" checked={routesOnly} onChange={e=>{setLimit(16);setRoutesOnly(e.target.checked)}}/> Has a transmission route</label>}
    <label className="archive-shared"><input type="checkbox" checked={shared} onChange={e=>{setLimit(16);setShared(e.target.checked)}}/> Cited in more than one study</label>
    <p role="status">{unique.length+independent.length} of {total+heritage.length} records{selection && " · "+selection}</p>
    <button className="text-link" onClick={()=>{setLimit(16);setSubject("");setAuthor("");setCollection(""); setTradition(""); setFilter(""); setQuery(""); setShared(false); setRoutesOnly(false);}}>Clear filters</button>
    <p className="muted">An absent assessment means no grade is recorded here. The <Link href="/methodology/#filters">Mizan filter</Link> uses attributed grades. An author is shown only where identified.</p>
    {independent.length>0 && <section className="heritage-index">
      <h3>Heritage readings</h3>
      {independent.map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a><br/>{h.locator}</p>)}
    </section>}
    <ul className="report-list">{unique.slice(0,limit).map(ref=>{
      const uses = visible.filter(row=>row.ref.id===ref.id);
      return <li key={ref.id}>
        <p className="eyebrow">{ref.tradition}{authorOf(ref.work)&&" · "+authorOf(ref.work)} · {ref.edition}</p>
        <h3><a href={ref.url}>{ref.work}</a></h3><p>{ref.locator}</p><Routes record={ref}/>
        {uses.map(({study,assessment})=><div key={study.id}>
          {uses.length > 1 && <p className="archive-use"><strong>{study.title}</strong><br/>{study.references.find(item => item.id === ref.id)?.note}</p>}
          {assessment && <p>{assessment}</p>}
          <div className="study-links"><a href={"#"+study.id+"-"+ref.id}>{topics.find(t=>t.id===study.id)?.name ?? study.title}</a>
            {study.references.length > 1 && <a href={pairHash(study,ref.id)!}>Compare sources</a>}
            <Link prefetch={false} href={"/mizan/"+study.id+"/"}>See verdict</Link></div>
        </div>)}
      </li>;
    })}</ul>
    {unique.length>limit&&<button className="main-action" onClick={()=>setLimit(n=>n+16)}>Show more records · {unique.length-limit} left</button>}
  </section>;
}

export function pairHash(study: VerseStudy, selected?: string) {
  const first=selected??study.references[0].id;
  const direct = study.references.find(ref=>ref.id==="ibn-"+study.id);
  const other = study.references.find(ref=>ref.id==="nur-"+study.id);
  if (direct && other && !selected)
    return "#"+study.id+"-pair~"+direct.id+"~"+other.id;
  const second = study.references.find(ref => ref.id !== first);
  return second ? "#" + study.id + "-pair~" + first + "~" + second.id : null;
}

export function SourcePair({study, hash}: {study: VerseStudy; hash: string}) {
  const prefix = study.id + "-pair~";
  if (!hash.startsWith(prefix)) return null;
  const ids = hash.slice(prefix.length).split("~");
  const refs = ids.map(id => study.references.find(ref => ref.id === id));
  const dossier = study.guide?.dossier;
  if (ids.length !== 2 || ids[0] === ids[1] || !refs[0] || !refs[1] ) {
    return <p className="notice" id={hash} tabIndex={-1}>This comparison is unavailable. <a href={"#"+study.id+"-sources"}>Check the study’s records</a></p>;
  }
  const first = refs[0].transmission;
  const second = refs[1].transmission;
  const shared = first && second && [...new Set(first.routes.flat())]
    .filter(name => name !== "his father" && !name.includes(" or ") && second.routes.flat().includes(name));
  return <section className="source-pair" tabIndex={-1} id={hash} aria-labelledby="pair-heading">
    <p className="eyebrow">Turath · Source comparison</p>
    <h3 id="pair-heading">Compare source records</h3>
    <p>{dossier?.proposition ?? study.scope}</p>
    {shared && <p><strong>Names in both records</strong> · {shared.join(", ") || "No matching labels"}. Short names and aliases may obscure identities. Label matches alone establish neither independence nor authenticity.</p>}
    <div className="reading-pair">
      {[refs[0], refs[1]].map((ref, i) => {
        const witness = dossier?.witnesses.find(w => w.id === ref.id);
        return <section key={i}>
          <label>{i ? "Second source" : "First source"}
            <select value={ref.id} onChange={event => {
              const next = [...ids];
              next[i] = event.target.value;
              window.location.hash = prefix + next.join("~");
            }}>
              {study.references.map(r => <option key={r.id} value={r.id} disabled={ids[1-i] === r.id}>{r.work} · {r.locator}</option>)}
            </select>
          </label>
          <h4><a href={ref.url}>{ref.work}</a></h4>
          <p>{ref.locator}<br/>{ref.tradition} · {ref.edition}</p>
          {(ref.note || study.guide) && <p>{ref.note ?? ref.question}</p>}<Routes record={ref}/>
          <p><strong>Attributed assessment</strong> · {witness?.assessment ?? grade(ref.id) ?? "Not assessed here"}</p>
          {witness && <p><strong>Relevance</strong> · {witness.reason}</p>}
          <div className="study-links">
            <a href={"#"+study.id+"-"+ref.id}>Source record</a>
            {witness && <Link href={"/mizan/#"+study.id+"-relation-"+ref.id}>Evidence row</Link>}
          </div>
        </section>;
      })}
    </div>
    <h4>Source relationships across the study</h4>
    <p>{dossier?.dependence ?? relationships[study.id] ?? "Check each chain before treating two reports as independent."}</p>
    <p className="muted">These AI notes summarize the linked editions. Assessments follow their cited methods. A missing assessment leaves the question open.</p>
    <div className="study-links"><a href={"#"+study.id+"-sources"}>Source records</a>
      <Link href={"/mizan/"+study.id+"/"}>See verdict</Link></div>
  </section>;
}

export function Routes({record}: {record: VerseStudy["references"][number]}) {
  const t = record.transmission;
  if (!t) return null;
  return <div className="report-routes">
    <p><strong>Transmission · selected links</strong> · Read toward the earlier source. Omitted links require checking in the edition.</p>
    {t.routes.map((route,i) => <p key={i}>{t.routes.length > 1 && <strong>Route {i+1} · </strong>}{route.join(" → ")}</p>)}
    <p className="muted">{t.note} Based on {record.locator} · Checked {t.checked} · AI research note</p>
    {record.id==="ibnmajah-116" && <a className="text-link" href="https://hadithtransmitters.hawramani.com/علي-بن-زيد-بن-جدعان-ابو-الحسن-القرشي-ال/">Ibn Abī Ḥātim · al-Jarḥ wa-l-taʿdīl · Ibn Judʿān entry</a>}
  </div>;
}
