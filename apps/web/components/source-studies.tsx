"use client";

import {hasComparison,witnessPath,witnessIndex} from "../lib/witness-path";
import { StudyDirectory, HeritageAccount, DraftVersion } from "./study-directory";
import { Verdict, Dossier, TafsirComparison } from "./dossier";
import { publishedStudies, SourceAssessment, relationships, Archive, Routes, pairHash, SourcePair } from "./archive";
import { StudyPassages } from "./quran-reader";
import { ReadingGuide, PassageLinks } from "./study-guide";

import {LinkedGuides} from "./turath-matches";
import {reportKey,reportPath} from "../lib/report-path";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { readerURL } from "../lib/quran-reference";
import { readHeritage, type Heritage, type VerseStudy } from "../lib/verse-study";

import { readingId } from "../lib/evidence-search";
import crossReadings from "../lib/cross-readings.json";
import { people, historicalLinks } from "../lib/history";
import { reportPairs } from "../lib/report-pairs";
import { topics } from "../lib/topics";
import { CommunityNotes } from "./community-notes";
import { studies as themes } from "../lib/theme-studies";
import type { EvidenceMode } from "../lib/evidence-views";
import { debateFor, originals } from "../lib/debates";
import { EvidenceDesk } from "./evidence-desk";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

type Initial = {studies: unknown; editions:unknown} | null;
export function SourceStudies({ module, initialId = "", initial = null, originalsOnly=false }: { originalsOnly?:boolean; module: "Mizan" | "Turath"; initialId?:string; initial?:Initial }) {
  const fragment = useSyncExternalStore(subscribe, () => location.hash.slice(1), () => "");
  const review = fragment.startsWith("review~");
  return <ResearchView originalsOnly={originalsOnly} key={review ? fragment : initialId} initial={initial} initialId={initialId} fragment={fragment || initialId} mizan={module==="Mizan"}/>;
}

function ResearchView({fragment,mizan,initial,initialId,originalsOnly}:{originalsOnly:boolean; fragment:string; mizan:boolean; initial:Initial; initialId:string}) {
  const pinned = fragment.startsWith("review~");
  const [,target,expected] = fragment.split("~");
  const hash = pinned ? target : fragment;
  const topic = hash ? topics.filter(t => hash === t.id || hash.startsWith(t.id + "-")).sort((a,b)=>b.id.length-a.id.length)[0] : undefined;
  const sequence = mizan && originalsOnly ? topics.filter(t=>originals.has(t.id)) : topics;
  const nextTopic = topic ? sequence[(sequence.indexOf(topic) + 1) % sequence.length] : undefined;

  const comparisonTopic=crossReadings.find(r=>r.id===topic?.id)?.parent;
  const hadith=topic && (reportPairs().find(pair=>pair.topic.id===topic.id) ??
    reportPairs().find(pair=>pair.topic.id===comparisonTopic));
  const directory = !hash || hash === "directory";
  const archive = !mizan && hash === "archive";
  const [studies, setStudies] = useState<VerseStudy[] | null>(()=>initial ? publishedStudies(initial) : null);
  const study = studies?.find(s => s.id === topic?.id && s.surah + ":" + s.ayah === topic.verse);
  const [selection,setSelection]=useState<{id:string;mode:EvidenceMode}>({id:"",mode:"all"});
  const mode=selection.id===study?.id ? selection.mode : "all";
  const [failure, setFailure] = useState(false);
  const [heritage, setHeritage] = useState<Heritage[]>([]);
  const version = study?.id === hash ? study.draftHash :
    !mizan ? heritage.find(h=>"heritage-"+h.id===hash)?.draftHash : undefined;
  const mismatch = pinned && (!version || expected!==version || fragment.split("~").length!==3);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (initial) return;
    const controller = new AbortController();
    async function fetchStudies() {
      try {
        const response = await fetch("/api/research/source-preview/", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (data.status !== "staged") throw new Error();
        const index = publishedStudies(data);
        if (!controller.signal.aborted) { setHeritage(readHeritage(data.heritage)); setStudies(index); }
      } catch { if (!controller.signal.aborted) setFailure(true); }
    }
    void fetchStudies();
    return () => controller.abort();
  }, [attempt, initial]);
  useEffect(() => {
    if (pinned && studies) {
      const message = document.getElementById("version-check");
      message?.focus({preventScroll:true});
      message?.scrollIntoView({block:"start"});
      return;
    }
    if (hash === "directory") {
      document.getElementById("directory")?.focus({preventScroll:true});
      document.getElementById("main-content")?.scrollIntoView({block:"start"});
    }
    if (studies && hash.startsWith("heritage-")) document.getElementById(hash)?.focus();
    if (archive && studies) {
      const section = document.getElementById("archive");
      section?.focus({preventScroll:true});
      section?.scrollIntoView({block:"start"});
    }
    if (study && hash && hash !== initialId) {
      const target = document.getElementById(hash) ?? document.getElementById(study.id);
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (target?.matches(".source-pair, .matrix") && target.contains(document.activeElement)) return;
      if (target) { target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start" }); }
    }
  }, [study, hash, archive, studies, pinned, initialId]);

  const desk=mizan&&study&&topic&&!study.guide&&!mismatch&&!failure ? debateFor(study) : null;
  const relatedThemes=study?themes.filter(t=>t.related.includes(study.id)||t.verses.includes(study.surah+":"+study.ayah)):[];
  const backLinks=<nav className="study-links back-links" aria-label="Browse">
    {initialId ? <Link href="/mizan/">← All debates</Link>
      : <a href="#directory">← {mizan ? "All debates" : "Sources by topic"}</a>}
    {mizan && topic && originals.has(topic.id) && <Link href="/mizan/verdicts/">Original debates</Link>}
    {!mizan && !archive && <a href="#archive">All source records</a>}
    {topic && hasComparison(topic.id) && <Link href={witnessPath(topic.id)}>Compare accounts</Link>}
    {topic && <Link href={mizan ? "/turath/#"+topic.id+"-sources" : "/mizan/"+topic.id+"/"}>{mizan ? "Sources in Turath" : "Debate verdict"}</Link>}
  </nav>;
  const body=<>
    {!mizan && !directory && <nav className="study-links" aria-label="Turath collections">
      <Link href="/timeline/household/">The Prophet’s household</Link>
      <Link href="/turath/books/">Books</Link><Link href="/turath/duas/">Duas</Link><Link href="/turath/ziyarat/">Ziyarat</Link>
      <Link href="/turath/dossiers/">Evidence dossiers</Link><Link href="/turath/reports/">Hadith records</Link>
    </nav>}
    {directory ? <header className="reader-title">
      <p className="section-kicker">{mizan ? "Mizan" : "Turath"}</p>
      <h1>{originalsOnly ? "Original debates" : mizan ? "Debates" : "Sources"} <span lang="ar" dir="rtl">{mizan ? "الميزان" : "التراث"}</span></h1>
      {mizan&&<Link className="history-entry" href="/research/?view=compare">Compare readings and sources →</Link>}
      {!mizan && <nav className="turath-start" aria-label="Find sources">
        <Link href="/turath/reports/">Hadith records<small>Find an edition, narrator or chain</small></Link>
        <Link href={witnessIndex}>Compare accounts<small>Trace shared narrators and changes in wording</small></Link>
        <Link href="/turath/hadith/">Search hadith<small>Search Sunni and Twelver Shia collections</small></Link>
        <Link href="/turath/library/">Browse books<small>Find a Twelver Shia work or numbered report</small></Link>
        <Link href="/turath/dossiers/">Evidence dossiers<small>Check sources by study</small></Link>
        <Link href="/timeline/">Explore history<small>Timeline and biographies</small></Link>
      </nav>}
      {!mizan && <details className="dl-fold"><summary>More reading collections</summary>
        <nav className="study-links" aria-label="Reading collections">
          <Link href="/timeline/household/">The Prophet’s household</Link>
          <Link href="/turath/books/">Books</Link><Link href="/turath/duas/">Duas</Link><Link href="/turath/ziyarat/">Ziyarat</Link>
          <Link href="/turath/dossiers/">Evidence dossiers</Link><Link href="/turath/reports/">Hadith records</Link>
          <Link href="/turath/stories/">Illustrated stories</Link>
          <Link href="/turath/history/">Historical comparisons</Link>
          <Link href="/turath/readings/">Books and reports</Link>
          <Link href="/explore/">Quran studies</Link>
        </nav>
      </details>}
    </header> : !desk && <>
      {backLinks}
      <h1 className="sr-only">{topic?.name ?? (mizan ? "Mizan" : "Turath")}</h1>
    </>}
    {studies && pinned && !mismatch && <p id="version-check" tabIndex={-1} className="notice" role="status">Draft version matches the review link. Human endorsement is separate.</p>}
    {failure ? <div role="alert" className="notice"><p>The source index is unavailable. Please try again.</p><button className="text-link" onClick={() => { setFailure(false); setAttempt(value => value + 1); }}>Retry source index</button></div>
      : !studies ? <p role="status">Loading source references…</p>
      : mismatch ? <div id="version-check" tabIndex={-1} className="notice" role="alert">
        <h2>Draft version unavailable</h2>
        <p>The link may be invalid, or this draft has changed or been withdrawn. The requested version cannot be verified.</p>
        {initialId ? <Link href="/mizan/">Browse current readings</Link> : <a href="#directory">Browse current readings</a>}
      </div>
      : directory ? <StudyDirectory originalsOnly={originalsOnly} studies={originalsOnly ? studies.filter(s=>originals.has(s.id)) : studies} mizan={mizan} heritage={heritage}/>
      : !mizan && hash.startsWith("heritage-") ? <HeritageAccount hash={hash} records={heritage}/>
      : archive ? <Archive studies={studies} heritage={heritage}/>
      : !study || !topic ? <p className="notice">This study is unavailable. Choose another topic above.</p>
      : <article className="verse-study" id={desk ? undefined : study.id} tabIndex={-1}>
        <div className="study-intro">
          {!desk&&<p className="section-kicker">{topic.name} · {topic.related ? "Related verse" : "Quran"} {topic.verse}</p>}
          {mizan && !study.guide ? <Verdict study={study} mode={mode} select={mode=>setSelection({id:study.id,mode})}/> : <h2>{topic.name}</h2>}
          {desk&&backLinks}
          {mode==="all" && <>
          <div className="study-links">
            {!mizan && <Link href={readerURL(study.surah, study.ayah)}>Read Quran {topic.verse}</Link>}
            <a href={"#"+study.id+"-sources"}>All {study.references.length} sources</a>
            {study.references.length > 1 && (mizan
              ? <Link href={"/turath/"+pairHash(study)}>Compare two sources</Link>
              : <a href={pairHash(study)!}>Compare two sources</a>)}
            {hadith&&<Link prefetch={false} href={"/turath/hadith/#pair-"+hadith.topic.id}>Related hadith · {hadith.title}</Link>}
            {nextTopic && (mizan ? <Link href={"/mizan/"+nextTopic.id+"/"}>Next debate →</Link> : <a href={"#"+nextTopic.id}>Next topic →</a>)}
          </div>
          {study.edition && <details className="study-background" id={study.id+"-analysis"} tabIndex={-1}>
            <summary>{originals.has(study.id) ? "Research question and edition record" : "Original research question and assessment"}</summary>
            <p className="muted">AI analysis · {study.edition.issued}</p>
            <h3>{study.title}</h3>
            <p>{study.edition.answer}</p>
            <p><strong>Objection</strong> · {study.edition.challenge}</p>
            <p><strong>How to test it</strong> · {study.edition.test}</p>
            <p className="muted">{study.edition.model} · AI self-review · No human endorsement</p>
            <code>{study.edition.digest}</code>
          </details>}
          {study.guide && mizan && <h3>{study.title}</h3>}
          {study.guide && <p>{mizan ? study.comparison ?? study.scope : study.scope}</p>}
          </>}
        </div>
        {mode==="all" && <>
        {!mizan && heritage.filter(h => h.related===study.id).map(h =>
          <p key={h.id}><a href={"#heritage-"+h.id}>{h.collection} · {h.title}</a></p>)}
        {study.edition && relationships[study.id] && <section className="ai-edition" id={study.id+"-transmission"} tabIndex={-1}>
          <p className="eyebrow">AI research · Transmission</p>
          <h3>How independent are the reports?</h3>
          <p>{relationships[study.id]}</p>
          <p className="muted">The records identify supplementary readings and selected chains. Report grades follow the named critics. A sound chain alone cannot settle interpretation.</p>
          <div className="study-links"><a href={"#"+study.id+"-sources"}>Inspect the chains</a></div>
        </section>}
        {!mizan && study.id.startsWith("context-") && <><TafsirComparison study={study}/>{study.edition && study.edition.digest!==crossReadings.find(r=>r.id===study.id)?.digest && <p>{study.edition.answer}</p>}<Link href={"/mizan/"+study.id+"/"}>Read the argument and objection in Mizan →</Link></>}
        {crossReadings.some(r=>r.parent===study.id) && <nav className="study-links" aria-label="Related Quran studies">
          <strong>Related readings</strong>
          {crossReadings.filter(r=>r.parent===study.id).map(r=><Link prefetch={false} key={r.id} href={"/mizan/"+r.id+"/"}>{r.verse} · {r.name}</Link>)}
        </nav>}
        {relatedThemes.length>0&&<nav className="study-links" aria-label="Themes in Quran and hadith">
          <strong>Quran and hadith</strong>
          {relatedThemes.map(t=><Link key={t.id} prefetch={false} href={"/explore/"+t.id+"/"}>{t.title}</Link>)}
        </nav>}
        {people.some(p=>p.topics.includes(study.id)) && <nav className="study-links" aria-label="Related biographies">
          <Link href="/timeline/">Historical timeline</Link>
          {historicalLinks(study.id).map(([,title,,,,,key])=><Link key={key} href={"/turath/history/#"+key}>{title} · Compare accounts</Link>)}
          {people.filter(p=>p.topics.includes(study.id)).map(p=><Link key={p.id} href={"/people/"+p.id+"/"}>{p.short}</Link>)}
        </nav>}
        <LinkedGuides id={study.id}/>
  <CommunityNotes key={"community-"+study.id} study={study.id}/>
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
            {study.edition && reportKey(ref.url) && <Link prefetch={false} href={reportPath(reportKey(ref.url)!)}>Report details and study links →</Link>}
            {(study.guide || ref.note) && <p>{ref.note ?? ref.question}</p>}
            <PassageLinks study={study} target={ref.id}/>
            <CitationLinks study={study} source={ref.id} mizan={mizan}/>
            {(!mizan || study.edition) && <Routes record={ref}/>}
            <SourceAssessment study={study} record={ref}/>
            {mizan ? <Link className="text-link" href={`/turath/#${study.id}-${ref.id}`}>View archive record</Link>
              : <>
                <a className="text-link" href={ref.url}>Read the original source<span className="sr-only"> · {ref.work} · {ref.locator}</span></a>
                {studies.filter(other => other.id !== study.id && other.references.some(item => item.id === ref.id)).map(other =>
                  <p key={other.id}><a href={"#" + other.id + "-" + ref.id}>Also cited in {topics.find(t => t.id === other.id)?.name ?? other.title}</a></p>)}
              </>}
          </li>)}</ul>
        </section><aside className="study-review">
          <h3>How to check this debate</h3>
          <p>{study.method}</p>
          <p>These notes describe selected sources. Transmission, contrary evidence and interpretation remain open for review.</p>
          <Link className="text-link" href="/methodology/">Read the methodology</Link>
          <DraftVersion id={study.id} digest={study.draftHash}/>
        </aside></div>
        </>}
        <nav className="study-links study-footer" aria-label="Continue reading">
          <a href={"#" + study.id}>Back to the study</a>
          {nextTopic && (mizan ? <Link href={"/mizan/"+nextTopic.id+"/"}>Next debate · {nextTopic.name}</Link> :
            <a href={"#"+nextTopic.id}>Next topic · {nextTopic.name}</a>)}
        </nav>
      </article>}
  </>;
  return desk&&study&&topic
    ? <EvidenceDesk key={study.id} study={study} topic={topic} decision={desk} mode={mode}>{body}</EvidenceDesk>
    : <div className="page-container source-index">{body}</div>;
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
