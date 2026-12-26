"use client";

import { StudyDirectory, HeritageAccount, DraftVersion } from "./study-directory";
import { ReadingScale, Dossier } from "./dossier";
import { enrich, grade, relationships, Archive, Routes, pairHash, SourcePair } from "./archive";
import { StudyPassages } from "./quran-reader";
import { ReadingGuide, PassageLinks } from "./study-guide";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { readerURL } from "../lib/quran-reference";
import { readEdition, readHeritage, type Heritage, readStudies, type VerseStudy } from "../lib/verse-study";

import { readingId } from "../lib/evidence-search";
import { topics } from "../lib/topics";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

export function SourceStudies({ module }: { module: "Mizan" | "Turath" }) {
  const fragment = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const review = fragment.startsWith("review~");
  return <ResearchView key={review ? fragment : "reader"} fragment={fragment} mizan={module==="Mizan"}/>;
}

function ResearchView({fragment,mizan}:{fragment:string; mizan:boolean}) {
  const pinned = fragment.startsWith("review~");
  const [,target,expected] = fragment.split("~");
  const hash = pinned ? target : fragment;
  const topic = hash ? topics.find(t => hash === t.id || hash.startsWith(t.id + "-")) : undefined;
  const nextTopic = topic ? topics[(topics.indexOf(topic) + 1) % topics.length] : undefined;

  const directory = !hash || hash === "directory";
  const archive = !mizan && hash === "archive";
  const [studies, setStudies] = useState<VerseStudy[] | null>(null);
  const study = studies?.find(s => s.id === topic?.id && s.surah + ":" + s.ayah === topic.verse);
  const [failure, setFailure] = useState(false);
  const [heritage, setHeritage] = useState<Heritage[]>([]);
  const version = study?.id === hash ? study.draftHash :
    !mizan ? heritage.find(h=>"heritage-"+h.id===hash)?.draftHash : undefined;
  const mismatch = pinned && (!version || expected!==version || fragment.split("~").length!==3);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function fetchStudies() {
      try {
        const response = await fetch("/api/research/source-preview/", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (data.status !== "staged") throw new Error();
        const index = readStudies(data.studies);
        const notes = (Array.isArray(data.editions) ? data.editions as unknown[] : []).map(readEdition);
        for (const s of index) s.edition=notes.find(e=>e.id===s.id && e.verse===s.surah+":"+s.ayah);
        index.forEach(enrich);
        if (!controller.signal.aborted) { setHeritage(readHeritage(data.heritage)); setStudies(index); }
      } catch { if (!controller.signal.aborted) setFailure(true); }
    }
    void fetchStudies();
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    if (pinned && studies) {
      const message = document.getElementById("version-check");
      message?.focus({preventScroll:true});
      message?.scrollIntoView({block:"start"});
      return;
    }
    if (hash === "directory" && studies) document.getElementById("directory")?.focus();
    if (studies && hash.startsWith("heritage-")) document.getElementById(hash)?.focus();
    if (archive && studies) document.getElementById("archive")?.focus();
    if (study && hash) {
      const target = document.getElementById(hash) ?? document.getElementById(study.id);
      if (target?.matches(".source-pair, .matrix") && target.contains(document.activeElement)) return;
      if (target) { target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start" }); }
    }
  }, [study, hash, archive, studies, pinned]);

  return <div className="page-container source-index">
    <header className="study-header">
      <p className="eyebrow">Ṣirāṭ al-Mustaqīm</p>
      <h1>{mizan ? "Mizan" : "Turath"} <span className="study-wordmark" lang="ar" dir="rtl">{mizan ? "الميزان" : "التراث"}</span></h1>
      <p className="eyebrow">{mizan ? "The weight of evidence" : "The heritage archive"}</p>
    </header>
    {!directory && <nav className="study-nav" aria-label="Study topics">
      <a href="#directory">{mizan ? "All questions" : "All accounts"}</a>
      {!mizan && <a href="#archive" aria-current={archive ? "page" : undefined}>All source records</a>}
      {topics.map(item =>
      <a key={item.id} href={"#" + item.id} aria-current={topic?.id === item.id ? "page" : undefined}>{item.name}</a>
    )}</nav>}
    {studies && pinned && !mismatch && <p id="version-check" tabIndex={-1} className="notice" role="status">Draft version matches the review link. Human endorsement is separate.</p>}
    {failure ? <div role="alert" className="notice"><p>The source index is unavailable. Please try again.</p><button className="text-link" onClick={() => { setFailure(false); setAttempt(value => value + 1); }}>Retry source index</button></div>
      : !studies ? <p role="status">Loading source references…</p>
      : mismatch ? <div id="version-check" tabIndex={-1} className="notice" role="alert">
        <h2>Draft version unavailable</h2>
        <p>The link may be invalid, or this draft has changed or been withdrawn. The requested version cannot be verified.</p>
        <a href="#directory">Browse current drafts</a>
      </div>
      : directory ? <StudyDirectory studies={studies} mizan={mizan} heritage={heritage}/>
      : !mizan && hash.startsWith("heritage-") ? <HeritageAccount hash={hash} records={heritage}/>
      : archive ? <Archive studies={studies} heritage={heritage}/>
      : !study || !topic ? <p className="notice">This study is unavailable. Choose another topic above.</p>
      : <article className="verse-study" id={study.id} tabIndex={-1}>
        <div className="study-intro">
          <p className="section-kicker">{mizan ? "Mizan" : "Turath"} · {topic.related ? "Related verse" : "Quran"} {topic.verse}</p>
          <h2>{topic.name}</h2>
          {study.edition && <section className="ai-edition" id={study.id+"-analysis"} tabIndex={-1}>
            <p className="eyebrow">Published AI analysis · {study.edition.issued}</p>
            <h3>{study.title}</h3>
            <p>{study.edition.answer}</p>
            <details><summary>Counterargument and evidence test</summary>
              <p>{study.edition.challenge}</p><p><strong>How to test it</strong> · {study.edition.test}</p>
              <p className="muted">{study.edition.model} · AI comparison v1 · The same AI wrote and reviewed this analysis. No human endorsement claimed.</p>
              <code>{study.edition.digest}</code>
            </details>
            <div className="edition-links"><a href={"#"+study.id+"-sources"}>Browse sources and supplements</a>
            <Link href={"/mizan/#"+study.id+"-evidence"}>Inspect evidence</Link></div>
          </section>}
          <div className="study-links">
            <Link href={readerURL(study.surah, study.ayah)}>Read Quran {topic.verse}</Link>
            <Link href={`/${mizan ? "turath" : "mizan"}/#${study.id}`}>{mizan ? "Browse these sources in Turath" : "Compare these sources in Mizan"}</Link>
          </div>
          <div className="study-links">
            {study.references.length > 1 && (mizan
              ? <Link href={"/turath/"+pairHash(study)}>Compare two sources</Link>
              : <a href={pairHash(study)!}>Compare two sources</a>)}
            <a href="#directory">{mizan ? "All questions" : "All accounts"}</a>
            {mizan ? <a href={"#"+study.id+"-matrix"}>View the scale</a> : <a href="#archive">Browse the full archive</a>}
          </div>
          {!study.guide && mizan && <section id={study.id+"-matrix"} tabIndex={-1} className="assessment-head">
            <div><h3>Claim examined</h3><p>{study.scope}</p><p>Left pan lower · supports the claim</p><p>Right pan lower · challenges the claim</p></div>
            <ReadingScale study={study}/>
          </section>}
          {study.guide && mizan && <h3>{study.title}</h3>}
          {study.guide && <p>{mizan ? study.comparison ?? study.scope : study.scope}</p>}
        </div>
        {!mizan && heritage.filter(h => h.related===study.id).map(h =>
          <p key={h.id}><a href={"#heritage-"+h.id}>{h.collection} · {h.title}</a></p>)}
        {study.edition && relationships[study.id] && <section className="ai-edition" id={study.id+"-transmission"} tabIndex={-1}>
          <p className="eyebrow">AI research · Transmission</p>
          <h3>How independent are the reports?</h3>
          <p>{relationships[study.id]}</p>
          <p className="muted">Selected chains and supplementary readings are shown separately from the rated edition. Report grades follow the named critics. A sound chain alone cannot settle interpretation.</p>
          <div className="study-links"><a href={"#"+study.id+"-sources"}>Inspect the chains</a></div>
        </section>}
        <StudyPassages key={study.id} study={study}/>
        {!mizan && <SourcePair study={study} hash={hash}/>}
        <Dossier study={study} mizan={mizan} studies={studies} hash={hash}/>
        <ReadingGuide study={study} mizan={mizan}/>
        <div className="study-columns" id={study.guide ? undefined : study.id+"-evidence"} tabIndex={-1}><section aria-labelledby={study.id + "-sources"}>
          <h3 tabIndex={-1} id={study.id + "-sources"}>{mizan ? "Evidence by source" : "Source records"} <span className="source-count">({study.references.length})</span></h3>
          <ul className="report-list">{study.references.map(ref => <li key={ref.id} id={study.id + "-" + ref.id} tabIndex={-1}>
            <p className="eyebrow">{ref.tradition} · {ref.edition}</p>
            <h4><a href={ref.url}>{ref.work}</a></h4>
            <p className="report-locator">{ref.locator}</p>
            {study.guide && <p>{ref.note ?? ref.question}</p>}
            <PassageLinks study={study} target={ref.id}/>
            <CitationLinks study={study} source={ref.id} mizan={mizan}/>
            {(!mizan || study.edition) && <Routes record={ref}/>}
            {mizan && grade(ref.id) && <p><strong>Attributed assessment</strong> · {grade(ref.id)}</p>}
            {mizan ? <Link className="text-link" href={`/turath/#${study.id}-${ref.id}`}>View archive record</Link>
              : <>
                <p><strong>Attributed assessment</strong> · {grade(ref.id) ?? study.guide?.dossier?.witnesses.find(w => w.id === ref.id)?.assessment ?? "Not assessed here"}</p>
                <p className="muted">Reference checked <time dateTime={ref.checked}>{ref.checked}</time></p>
                <a className="text-link" href={ref.url}>Read the original source</a>
                {studies.filter(other => other.id !== study.id && other.references.some(item => item.id === ref.id)).map(other =>
                  <p key={other.id}><a href={"#" + other.id + "-" + ref.id}>Also cited in {topics.find(t => t.id === other.id)?.name ?? other.title}</a></p>)}
              </>}
          </li>)}</ul>
        </section><aside className="study-review">
          <h3>Optional human review</h3>
          <p>{study.method}</p>
          <p>These notes describe selected sources. Transmission, contrary evidence and interpretation remain open for review.</p>
          <Link className="text-link" href="/methodology/">Read the methodology</Link>
          <DraftVersion id={study.id} digest={study.draftHash}/>
        </aside></div>
        <nav className="study-links study-footer" aria-label="Continue reading">
          <a href={"#" + study.id}>Back to the study</a>
          {nextTopic && studies.some(s => s.id === nextTopic.id) &&
            <a href={"#" + nextTopic.id}>Next study · {nextTopic.name}</a>}
        </nav>
      </article>}
  </div>;
}

function CitationLinks({study, source, mizan}: {study: VerseStudy; source: string; mizan: boolean}) {
  const guide = study.guide;
  if (!guide) return null;
  const row = "#" + study.id + "-relation-" + source;
  const label = "View this source in the evidence matrix";
  const citations = [true, false].flatMap(comparison =>
    (comparison ? guide.compare : guide.transmission).flatMap((entry, i) => {
      if (!entry.sources.includes(source)) return [];
      const hash = "#" + readingId(study.id, comparison, i);
      const title = (comparison ? "Mizan" : "Turath") + " · " + entry.heading;
      return [<p key={hash}>{comparison === mizan
        ? <a href={hash}>{title}</a>
        : <Link href={(comparison ? "/mizan/" : "/turath/") + hash}>{title}</Link>}</p>];
    }));
  return <>
    {guide.dossier?.witnesses.some(w => w.id === source) && <p>{mizan
      ? <a className="text-link" href={row}>{label}</a>
      : <Link className="text-link" href={"/mizan/" + row}>{label}</Link>}</p>}
    {citations.length > 0 && <details>
      <summary>Where this source is cited</summary>
      {citations}
    </details>}
  </>;
}
