import Link from "next/link";
import { useState } from "react";
import { readEdition, readStudies, type Heritage, type VerseStudy } from "../lib/verse-study";
import crossReadings from "../lib/cross-readings.json";
import {sourcesById,studySources} from "../lib/reassessment";
import {authentication} from "../lib/evidence-views";
import { originals } from "../lib/debates";
import comparisonSources from "../lib/comparison-sources.json";
import { topics } from "../lib/topics";
import { evidenceKey } from "../lib/evidence-search";

const supplements = [
  [
    "manzilah",
    "maani-30-1",
    "Al-Ṣadūq · Maʿānī al-akhbār",
    "Book 1 · Chapter 30 · Report 1",
    "https://thaqalayn.com/hadith/28/1/30/1",
    "Yaḥyā ibn Kathīr|his father|Abū Hārūn al-ʿAbdī|Jābir ibn ʿAbd Allāh",
    "Jābir is asked what the analogy means. The extension beyond death belongs to his attributed answer. The quoted prophetic wording ends earlier."
  ],
  [
    "manzilah",
    "maani-30-2",
    "Al-Ṣadūq · Maʿānī al-akhbār",
    "Book 1 · Chapter 30 · Report 2",
    "https://thaqalayn.com/hadith/28/1/30/2",
    "Jaʿfar ibn Muḥammad ibn ʿUmārah|his father|Abū Khālid al-Kābulī",
    "The response attributed to Imam ʿAlī ibn al-Ḥusayn (peace be upon him) cites Saʿīd ibn al-Musayyib from Saʿd. That embedded citation returns to the Companion in the Sunni versions."
  ],
  [
    "manzilah",
    "bukhari-3706",
    "Ṣaḥīḥ al-Bukhārī",
    "Hadith 3706",
    "https://sunnah.com/bukhari:3706",
    "Shuʿbah|Saʿd|Ibrāhīm ibn Saʿd|Saʿd ibn Abī Waqqāṣ",
    "This short form preserves the analogy without specifying the expedition or the exception. Silence in a shorter version cannot disprove the longer wording."
  ],
  [
    "manzilah",
    "muslim-2404b",
    "Ṣaḥīḥ Muslim",
    "Hadith 2404b",
    "https://sunnah.com/muslim:2404b",
    "Shuʿbah|al-Ḥakam|Muṣʿab ibn Saʿd|Saʿd ibn Abī Waqqāṣ",
    "Tabuk and the exception concerning prophecy occur together. Different sons transmitting from Saʿd still represent one Companion."
  ],
  [
    "mubahilah",
    "uyun-23-1",
    "Al-Ṣadūq · ʿUyūn akhbār al-Riḍā",
    "Volume 1 · Book 2 · Chapter 23 · Report 1 · Third verse",
    "https://thaqalayn.com/hadith/11/2/23/1",
    "Muḥammad ibn ʿAbd Allāh al-Ḥimyarī|his father|al-Rayyān ibn al-Ṣalt",
    "The debate attributes the identification of ʿAlī to Imam al-Riḍā (peace be upon him). His interlocutors take the term to mean the Prophet himself. This preserves an interpretive dispute."
  ],
  [
    "saqifah",
    "bukhari-7219",
    "Ṣaḥīḥ al-Bukhārī",
    "Hadith 7219",
    "https://sunnah.com/bukhari:7219",
    "Maʿmar|al-Zuhrī|Anas ibn Mālik",
    "Anas distinguishes a pledge at Saqīfah from a public pledge at the pulpit. The latter cannot tell us who had a voice in the first meeting."
  ],
  [
    "ghadir-khumm",
    "ibnmajah-116",
    "Sunan Ibn Mājah",
    "Introduction · Hadith 116",
    "https://sunnah.com/ibnmajah:116",
    "Ḥammād ibn Salamah|ʿAlī ibn Zayd ibn Judʿān|ʿAdī ibn Thābit|al-Barāʾ ibn ʿĀzib",
    "The question about priority precedes the declaration. This version names neither 5:67 nor Khumm. Abū Ḥātim would record Ibn Judʿān’s reports but would not rely on him alone.",
    "Darussalam grades this report weak (ḍaʿīf)."
  ],
  [
    "thaqalayn",
    "muslim-2408d",
    "Ṣaḥīḥ Muslim",
    "Hadith 2408d",
    "https://sunnah.com/muslim:2408d",
    "Saʿīd ibn Masrūq|Yazīd ibn Ḥayyān|Zayd ibn Arqam",
    "This variant stresses the Book and gives a narrower answer about household membership. The answer to the visitors belongs to Zayd."
  ]
];

const routes: Record<string,string[]> = {
  "muslim-2404d":["Ḥātim ibn Ismāʿīl|Bukayr ibn Mismār|ʿĀmir ibn Saʿd|Saʿd ibn Abī Waqqāṣ","The third merit identifies the family as a group."],
  "tirmidhi-2999":["Ḥātim ibn Ismāʿīl|Bukayr ibn Mismār|ʿĀmir ibn Saʿd|Saʿd ibn Abī Waqqāṣ","The Arabic chain describes Bukayr as trustworthy (thiqah). That appraisal concerns one transmitter.","Al-Tirmidhī calls the report ḥasan gharīb ṣaḥīḥ in the concluding notice."],
  "muslim-2408a":["Abū Ḥayyān|Yazīd ibn Ḥayyān|Zayd ibn Arqam","Compare the command concerning the Book with the reminder about duties toward the family."],
  "tirmidhi-3788":["al-Aʿmash|ʿAṭiyyah|Abū Saʿīd;al-Aʿmash|Ḥabīb ibn Abī Thābit|Zayd ibn Arqam","Two Companion lines pass through al-Aʿmash. The combined presentation leaves the exact wording of each branch uncertain.","Al-Tirmidhī calls it ḥasan gharīb. Darussalam grades it ṣaḥīḥ."],
  "kafi-1-4-64-4":["Ibn Abī ʿUmayr|ʿUmar ibn Udhaynah|Zurārah|Abū Jaʿfar;Ibn Abī ʿUmayr|ʿUmar ibn Udhaynah|al-Fuḍayl ibn Yasār|Abū Jaʿfar","Two of six named branches are shown. Ibn Udhaynah gathers these accounts from students of the same Imam.","Al-Majlisī, Mirʾāt al-ʿuqūl 3/250, grades it ḥasan. Al-Behbūdī omits it without a reason here."],
  "kafi-1-4-64-1":["Yūnus|Ibn Muskān|Abū Baṣīr|Abū ʿAbd Allāh;Yaḥyā ibn ʿImrān al-Ḥalabī|Ayyūb ibn al-Ḥurr|Abū Baṣīr|Abū ʿAbd Allāh","Both paths converge at Abū Baṣīr. The second refers back to the first text, limiting word-by-word comparison.","Al-Majlisī grades both chains ṣaḥīḥ in Mirʾāt al-ʿuqūl 3/213. Al-Behbūdī also records it as ṣaḥīḥ."],
  "tirmidhi-3713":["Shuʿbah|Salamah ibn Kuhayl|Abū al-Ṭufayl|Abū Sarīḥah or Zayd ibn Arqam","Shuʿbah is uncertain which Companion was named in this route. Treat the alternatives as a single attribution."],
};
export const relationships: Record<string,string> = {
  manzilah:"The Tabuk reports converge on Saʿd. Jābir’s attributed explanation supplies the stronger succession reading. An independent, reliable report placing that extension in the Prophet’s own words would carry more weight.",
  mubahilah:"Muslim 2404d and Tirmidhī 2999 share the same line from Ḥātim to Saʿd. The debate in ʿUyūn assigns a specific role explicitly, but reports a later interpretation. Compare it with an independent account of the event.",
  saqifah:"Bukhārī 7219 separates two pledges. Evidence of later public assent cannot establish the scope of earlier consultation. Look for testimony identifying the participants and procedure.",
  "ghadir-khumm":"Ibn Mājah 116 supports the sequence of the authority argument with a different named Companion, subject to a weak chain. Al-Kāfī supplies the verse connection. An independent report joining both elements would strengthen the inference.",
  thaqalayn:"Muslim 2408a and 2408d share Yazīd and Zayd. Tirmidhī 3788 adds another Companion line. To establish an identical command for both objects, isolate the wording of each branch.",
  purification:"The paths in al-Kāfī converge on Abū Baṣīr. Even a sound chain for inclusion leaves a separate question about exclusion. Look for explicit language defining the group’s limits.",
  wilayah:"Al-Kāfī brings several students together under one transmitter. Multiple students may corroborate an interpretation without establishing separate eyewitness accounts of the occasion."
};
const checked = "2026-12-25";
export function enrich(study: VerseStudy) {
  if (!study.edition || study.guide) return;
  for(const ref of studySources(study.id,study.edition.digest)){
    if(!study.references.some(r=>r.id===ref.id))study.references.push(ref);
  }
  for (const [topic,id,work,locator,url] of supplements) {
    if (topic!==study.id || study.references.some(r=>r.id===id||r.url===url)) continue;
    const shia=url.startsWith("https://thaqalayn.com/");
    study.references.push({id,work,locator,url,checked,question:work,tradition:shia?"Twelver Shia":"Sunni",edition:shia?"Thaqalayn · Supplement":"Sunnah.com · Supplement"});
  }
  // Add individually inspected cross-study records to the reader only.
  // No supplementary witness changes the original catalogue or its permissions.
  const decision=originals.get(study.id);
  if (decision?.digest===study.edition.digest) {
    for (const [id,reference] of Object.entries(comparisonSources)) {
      if (decision.refs.includes(id) && !study.references.some(r=>r.id===id || r.url===reference.url)) {
        study.references.push({id,...reference,question:reference.work,checked:"2026-12-26"});
      }
    }
  }
  const reading=crossReadings.find(d=>d.id===study.id && d.digest===study.edition?.digest);
  for (const ref of study.references) {
    if(reading && ref.id===reading.refs[0])ref.note=reading.sunni;
    if(reading && ref.id===reading.refs[1])ref.note=reading.shia;
    // Verified alternate locators in the same editions. Preserve the published catalogue
    // and its digest. The treebank endpoint for 53:3 currently opens 1:1.
    if (ref.id === "grammar-infallibility" && ref.url === "https://corpus.quran.com/treebank.jsp?chapter=53&verse=3") {
      ref.url = "https://corpus.quran.com/grammar.jsp?chapter=53&verse=3";
      ref.locator = "53:3 · Grammar (إعراب)";
      ref.checked = checked;
    }
    if (ref.id === "muslim-1759a" && ref.url === "https://sunnah.com/muslim:1759a") {
      ref.url = "https://sunnah.com/muslim/32/61";
      ref.checked = checked;
    }
    if (study.id==="mubahilah" && ref.id === "muslim-2404d" && ref.url === "https://sunnah.com/muslim:2404d") {
      ref.url = "https://sunnah.com/muslim/44/50";
      ref.checked = checked;
    }
    if (ref.id === "bukhari-7222" && ref.url === "https://sunnah.com/bukhari:7222") {
      ref.url = "https://sunnah.com/bukhari/93/82";
      ref.locator = "Hadith 7222–7223 · Book 93 · Report 82";
      ref.checked = "2026-12-26";
    }
    const row=supplements.find(r=>r[1]===ref.id);
    const info=row?.slice(5) ?? routes[ref.id];
    if(info) ref.transmission={routes:info[0].split(";").map(s=>s.split("|")),note:info[1],checked};
  }
}
export function publishedStudies(data: {studies:unknown; editions?:unknown}) {
  const index = readStudies(data.studies);
  const notes = Array.isArray(data.editions) ? data.editions.map(readEdition) : [];
  for (const s of index) {
    s.edition = notes.find(e => e.id === s.id && e.verse === s.surah+":"+s.ayah);
    enrich(s);
  }
  return index;
}

export function grade(id:string) {
  const extra:Record<string,string>={
    "ahmad-883":"Darussalam grades the family succession report weak in this edition.",
    "ahmad-1371":"Darussalam grades this report weak, citing the unknown standing of Rabīʿah ibn Nājidh.",
    "kafi-126-1":"Al-Majlisī, Mirʾāt al-ʿuqūl 6/203, grades it ṣaḥīḥ. Al-Behbūdī’s omission gives no reason here.",
    "kafi-130-5":"Al-Majlisī, Mirʾāt al-ʿuqūl 6/267, grades it majhūl (uncertain standing).",
    "kafi-80":"Al-Majlisī, Mirʾāt al-ʿuqūl 4/33, reports an uncertain or weak chain according to the common view.",
    "kafi-80-5":"Al-Majlisī, Mirʾāt al-ʿuqūl 4/39, grades it majhūl (uncertain standing).",
    "tirmidhi-3712":"Darussalam grades this report ḥasan in the linked edition.",
  };
  return extra[id] ?? routes[id]?.[2] ?? supplements.find(r=>r[1]===id)?.[7];
}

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
