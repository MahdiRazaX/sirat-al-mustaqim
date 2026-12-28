import Link from "next/link";
import { useState } from "react";
import type { Heritage, VerseStudy } from "../lib/verse-study";
import { grade, relationships } from "../lib/archive-records";
export { grade, relationships, publishedStudies, enrich } from "../lib/archive-records";
import {sourcesById} from "../lib/reassessment";
import {authentication} from "../lib/evidence-views";
import comparisonSources from "../lib/comparison-sources.json";
import { topics } from "../lib/topics";
import { evidenceKey } from "../lib/evidence-search";

type Citation=VerseStudy["references"][number];

// The same Thaqalayn entries have short IDs in the earlier catalogue. Match
// both the newer ID and the exact report URL before reusing a critic's note.
function earlierGrade(ref:Citation){
  if(ref.id==="kafi-1-4-80-1" && ref.url==="https://thaqalayn.com/hadith/1/4/80/1")return grade("kafi-80");
  for(const id of ["kafi-80-5","kafi-126-1"] as const){
    if(ref.id==="kafi-1-4-"+id.slice(5) && ref.url===comparisonSources[id].url)return grade(id);
  }
}

export function citationAssessment(ref:Citation,witness?:string) {
  const recorded=grade(ref.id) ?? earlierGrade(ref);
  const basis=authentication(ref);
  const collection=basis && /^(bukhari|muslim)-/.test(ref.id);
  // Preserve the dossier wording and named disagreements. Tirmidhi 2999
  // has separate assessments in the archive and the authenticated view.
  const assessments=new Set([witness,recorded,
    (!recorded||ref.id==="tirmidhi-2999")&&!collection?basis:undefined].filter(Boolean));
  if(assessments.size)return {kind:"attributed",label:"Attributed assessment",text:[...assessments].join(" ")};
  if(collection)return {kind:"collection",label:"Collection record",
    text:basis+". The study relies on inclusion in this collection. It gives no separate grade for this chain."};
  const kind=sourcesById.get(ref.id)?.kind;
  if(ref.tradition==="Arabic grammar")return {kind:"reference",label:"Arabic grammar",
    text:"Check the word’s form and its role in the sentence. Hadith grades do not apply to a grammatical analysis."};
  if(kind==="Tafsir"||/^(ibn-|nur-|kathir-|light-|reflective-|tafsir-|tabari-)/.test(ref.id)){
    return {kind:"reference",label:"Quran commentary",
      text:"Compare the author’s reading with the verse. Any reports cited in the commentary need their own chain checks."};
  }
  if(kind==="Hadith"||ref.transmission||/^https:\/\/(sunnah\.com\/|thaqalayn\.com\/hadith\/)/.test(ref.url)){
    return {kind:"none",label:"Report transmission",
      text:"This record cites no scholar’s grade for this report. Check the chain and any grading notes in the linked edition before judging its reliability."};
  }
  if(/^(tarikh-|irshad-|baladhuri-)/.test(ref.id))return {kind:"reference",label:"Historical account",
    text:"Check whom the author cites and how close that witness was to the event. The citation alone cannot confirm what happened."};
  if(ref.id.startsWith("nahj-"))return {kind:"reference",label:"Attributed text",
    text:"Check the wording in the linked edition. Establishing who said or wrote it requires earlier evidence."};
  return {kind:"reference",label:"Source context",
    text:"Read the passage in context and check the evidence the author uses for this claim."};
}

export function SourceAssessment({study,record}:{study:VerseStudy;record:Citation}){
  const witness=study.guide?.dossier?.witnesses.find(w=>w.id===record.id);
  const assessment=citationAssessment(record,witness?.assessment);
  return <>
    <p><strong>{assessment.label}</strong> · {assessment.text}</p>
    <p className="muted">Citation checked in the linked edition on <time dateTime={record.checked}>{record.checked}</time></p>
  </>;
}

export function Archive({studies,heritage}: {studies:VerseStudy[];heritage:Heritage[]}) {
  const [collection, setCollection] = useState("");
  const [tradition, setTradition] = useState("");
  const [filter, setFilter] = useState("");
  const [shared, setShared] = useState(false);
  const [routesOnly, setRoutesOnly] = useState(false);
  const [query, setQuery] = useState("");
  const records = studies.flatMap(s => s.references.map(ref => ({
    study: s, ref, assessment:citationAssessment(ref,s.guide?.dossier?.witnesses.find(w => w.id === ref.id)?.assessment)
  })));
  const collections = Array.from(new Set([...records.map(r=>r.ref.work), ...studies.flatMap(s => s.guide?.dossier?.collections ?? []), ...heritage.map(h=>h.collection)])).sort();
  const traditions = Array.from(new Set(records.map(r => r.ref.tradition))).sort();
  const counts = new Map<string, number>();
  for (const {ref} of records) counts.set(ref.id, (counts.get(ref.id) ?? 0) + 1);
  const total = counts.size;
  const visible = records.filter(({study,ref,assessment}) =>
    (!routesOnly || ref.transmission) && (!shared || (counts.get(ref.id) ?? 0) > 1) && (!collection || ref.work===collection || study.guide?.dossier?.collections.includes(collection)) && (!tradition || tradition === ref.tradition)
    && (!filter || filter===assessment.kind)
    && evidenceKey(query).split(" ").every(t => evidenceKey([ref.work,ref.locator,ref.edition,ref.id,ref.note,ref.transmission?.routes.flat().join(" "),assessment.label,assessment.kind==="attributed"||assessment.kind==="collection"?assessment.text:""].join(" ")).includes(t)));
  const independent = heritage.filter(h => !routesOnly && !shared && !tradition && (!filter||filter==="reference")
    && (!collection || h.collection===collection)
    && evidenceKey(query).split(" ").every(t => evidenceKey([h.title,h.edition,h.locator,h.id].join(" ")).includes(t)));
  const unique = Array.from(new Map(visible.map(row => [row.ref.id,row.ref])).values());
  return <section className="archive" id="archive" tabIndex={-1}>
    <p className="eyebrow">Turath · Source catalogue</p>
    <h2>Browse the archive</h2>
    <p>Open a source to check its edition, follow a chain of narrators or compare two accounts. Each verdict lists the records it uses.</p>
    <div className="search-options">
      <label>Work or locator{collections.length>0 && ", or narrator"}<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Muslim 2408a"/></label>
      {collections.length>0 && <label>Collection<select value={collection} onChange={e=>setCollection(e.target.value)}><option value="">All collections</option>
        {collections.map(c=><option key={c}>{c}</option>)}</select></label>}
      <label>Source tradition<select value={tradition} onChange={e=>setTradition(e.target.value)}><option value="">All traditions</option>
        {traditions.map(t=><option key={t}>{t}</option>)}</select></label>
      {collections.length>0 && <label>Assessment<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All records</option>
        <option value="attributed">Attributed assessment</option>
        <option value="collection">Ṣaḥīḥ collection inclusion</option>
        <option value="none">Reports without a cited grade</option>
        <option value="reference">Commentary, grammar and other texts</option></select></label>}
    </div>
    {collections.length>0 && <label className="archive-shared"><input type="checkbox" checked={routesOnly} onChange={e=>setRoutesOnly(e.target.checked)}/> Has a transmission route</label>}
    <label className="archive-shared"><input type="checkbox" checked={shared} onChange={e => setShared(e.target.checked)}/> Cited in more than one study</label>
    <p role="status">{unique.length+independent.length} of {total+heritage.length} records · {total+heritage.length-unique.length-independent.length} excluded by filters</p>
    <button className="text-link" onClick={()=>{setCollection(""); setTradition(""); setFilter(""); setQuery(""); setShared(false); setRoutesOnly(false);}}>Clear filters</button>
    <p className="muted">A citation check locates a passage. A grade records a critic’s judgment about transmission. A report without a cited grade may still have been assessed elsewhere.</p>
    {independent.length>0 && <section className="heritage-index">
      <h3>Heritage readings</h3>
      {independent.map(h=><p key={h.id}><a href={"#heritage-"+h.id}>{h.title}</a><br/>{h.locator}</p>)}
    </section>}
    <ul className="report-list">{unique.map(ref=>{
      const uses = visible.filter(row=>row.ref.id===ref.id);
      return <li key={ref.id}>
        <p className="eyebrow">{ref.tradition} · {ref.edition}</p>
        <h3><a href={ref.url}>{ref.work}</a></h3><p>{ref.locator}</p><Routes record={ref}/>
        {uses[0].assessment.kind==="collection"&&<p>{uses[0].assessment.text}</p>}
        {uses.map(({study,assessment})=><div key={study.id}>
          {uses.length > 1 && <p className="archive-use"><strong>{study.title}</strong><br/>{study.references.find(item => item.id === ref.id)?.note}</p>}
          {assessment.kind==="attributed"&&<p>{assessment.text}</p>}
          <div className="study-links"><a href={"#"+study.id+"-"+ref.id}>{topics.find(t=>t.id===study.id)?.name ?? study.title}</a>
            {study.references.length > 1 && <a href={pairHash(study,ref.id)!}>Compare sources</a>}
            <Link prefetch={false} href={"/mizan/"+study.id+"/"}>See verdict</Link></div>
        </div>)}
      </li>;
    })}</ul>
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
          <SourceAssessment study={study} record={ref}/>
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
    <p className="muted">These AI notes summarize the linked editions. A grade addresses transmission. Compare the wording and context separately to judge what each passage supports.</p>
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
