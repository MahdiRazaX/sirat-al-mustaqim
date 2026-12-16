import Link from "next/link";
import { useState } from "react";
import type { VerseStudy } from "../lib/verse-study";
import { topics } from "../lib/topics";
import { evidenceKey } from "../lib/evidence-search";

export function Archive({studies}: {studies:VerseStudy[]}) {
  const [collection, setCollection] = useState("");
  const [tradition, setTradition] = useState("");
  const [filter, setFilter] = useState("");
  const [shared, setShared] = useState(false);
  const [query, setQuery] = useState("");
  const records = studies.flatMap(s => s.references.map(ref => ({
    study: s, ref, assessment:s.guide?.dossier?.witnesses.find(w => w.id === ref.id)?.assessment
  })));
  const collections = Array.from(new Set(studies.flatMap(s => s.guide?.dossier?.collections ?? []))).sort();
  const traditions = Array.from(new Set(records.map(r => r.ref.tradition))).sort();
  const counts = new Map<string, number>();
  for (const {ref} of records) counts.set(ref.id, (counts.get(ref.id) ?? 0) + 1);
  const total = counts.size;
  const visible = records.filter(({study,ref,assessment}) =>
    (!shared || (counts.get(ref.id) ?? 0) > 1) && (!collection || study.guide?.dossier?.collections.includes(collection)) && (!tradition || tradition === ref.tradition)
    && (!filter || (filter === "attributed" ? assessment : !assessment))
    && evidenceKey(query).split(" ").every(t => evidenceKey([ref.work,ref.locator,ref.edition,ref.id,assessment].join(" ")).includes(t)));
  const unique = Array.from(new Map(visible.map(row => [row.ref.id,row.ref])).values());
  return <section className="archive" id="archive" tabIndex={-1}>
    <p className="eyebrow">Turath · Source catalogue</p>
    <h2>Browse the archive</h2>
    <p>One record per digital locator. Open a study to see its account, variants and sources. Draft notes await review.</p>
    <div className="search-options">
      <label>Work or locator<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Muslim 2408a"/></label>
      <label>Collection<select value={collection} onChange={e=>setCollection(e.target.value)}><option value="">All collections</option>
        {collections.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Source tradition<select value={tradition} onChange={e=>setTradition(e.target.value)}><option value="">All traditions</option>
        {traditions.map(t=><option key={t}>{t}</option>)}</select></label>
      <label>Assessment<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All records</option>
        <option value="attributed">Attributed assessment</option><option value="none">None recorded here</option></select></label>
    </div>
    <label className="archive-shared"><input type="checkbox" checked={shared} onChange={e => setShared(e.target.checked)}/> Cited in more than one study</label>
    <p role="status">{unique.length} of {total} records · {total-unique.length} excluded by filters</p>
    <button className="text-link" onClick={()=>{setCollection(""); setTradition(""); setFilter(""); setQuery(""); setShared(false);}}>Clear filters</button>
    <p className="muted">An absent assessment means no grade is recorded here. Assessments use their named scholar’s or edition’s criteria.</p>
    <ul className="report-list">{unique.map(ref=>{
      const uses = visible.filter(row=>row.ref.id===ref.id);
      return <li key={ref.id}>
        <p className="eyebrow">{ref.tradition} · {ref.edition}</p>
        <h3><a href={ref.url}>{ref.work}</a></h3><p>{ref.locator}</p>
        {uses.map(({study,assessment})=><div key={study.id}>
          {uses.length > 1 && <p className="archive-use"><strong>{study.title}</strong><br/>{study.references.find(item => item.id === ref.id)?.note}</p>}
          {assessment && <p>{assessment}</p>}
          <div className="study-links"><a href={"#"+study.id+"-"+ref.id}>{topics.find(t=>t.id===study.id)?.name ?? study.title}</a>
            <Link href={"/mizan/#"+study.id+"-matrix"}>Compare in Mizan</Link></div>
        </div>)}
      </li>;
    })}</ul>
  </section>;
}
