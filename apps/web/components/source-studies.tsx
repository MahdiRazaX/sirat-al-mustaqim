"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readerURL } from "../lib/quran-reference";
import { readStudies, type VerseStudy } from "../lib/verse-study";

export function SourceStudies({ module }: { module: "Mizan" | "Turath" }) {
  const mizan = module === "Mizan";
  const [studies, setStudies] = useState<VerseStudy[] | null>(null);
  const [failure, setFailure] = useState(false);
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
        if (!controller.signal.aborted) setStudies(index);
      } catch { if (!controller.signal.aborted) setFailure(true); }
    }
    void fetchStudies();
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => {
    if (studies && location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) { target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start" }); }
    }
  }, [studies]);

  return <div className="page-container source-index">
    <header className="study-header">
      <p className="eyebrow">Ṣirāṭ al-Mustaqīm</p>
      <h1>{module} <span className="study-wordmark" lang="ar" dir="rtl">{mizan ? "ميزان" : "تراث"}</span></h1>
      <p>{mizan ? "Compare how named sources address a question." : "Find a report by its collection, edition and exact location."}</p>
    </header>
    {failure ? <div role="alert" className="notice"><p>The source index is unavailable. Please try again.</p><button className="text-link" onClick={() => { setFailure(false); setAttempt(value => value + 1); }}>Retry source index</button></div>
      : !studies ? <p role="status">Loading source references…</p>
      : !studies.length ? <p className="notice">There are no staged source references in this edition yet.</p>
      : studies.map(study => <article className="verse-study" id={study.id} tabIndex={-1} key={study.id}>
        <div className="study-intro">
          <p className="section-kicker">{mizan ? "Open research question" : "Reports linked to a verse"}</p>
          <h2>{mizan ? study.title : `Quran ${study.surah}:${study.ayah}`}</h2>
          {mizan && <p>{study.scope}</p>}
          <div className="study-links"><Link href={readerURL(study.surah, study.ayah)}>Read Quran {study.surah}:{study.ayah}</Link>
            <Link href={`/${mizan ? "turath" : "mizan"}/#${study.id}`}>{mizan ? "Browse these reports in Turath" : "Compare these sources in Mizan"}</Link></div>
        </div>
        <div className="study-columns"><section aria-labelledby={study.id + "-sources"}>
          <h3 id={study.id + "-sources"}>{mizan ? "Evidence to examine" : "Source records"} <span className="source-count">({study.references.length})</span></h3>
          <ul className="report-list">{study.references.map(ref => <li key={ref.id} id={study.id + "-" + ref.id} tabIndex={-1}>
            <p className="eyebrow">{ref.tradition} · {ref.edition}</p>
            <h4><a href={ref.url}>{ref.work}</a></h4>
            <p className="report-locator">{ref.locator}</p>
            {mizan ? <><p>{ref.question}</p><Link className="text-link" href={`/turath/#${study.id}-${ref.id}`}>View archive record</Link></>
              : <><p className="muted">Reference checked <time dateTime={ref.checked}>{ref.checked}</time></p><a className="text-link" href={ref.url}>Read the report at its source</a></>}
          </li>)}</ul>
        </section><aside className="study-review">
          <p className="eyebrow">{mizan ? "Review status" : "Archive scope"}</p>
          <h3>{mizan ? "Pending scholarly review" : "Bibliographic records"}</h3>
          <p>{mizan ? study.method : "The linked editions supply the report wording, translations and any attributed grading."}</p>
          <p>{mizan ? "The comparison is open. A reviewer still needs to examine wording, dependencies and contrary evidence before a finding can be issued." : "These selected locators cover one question. Wider source coverage, transmission and historical authenticity await review."}</p>
          <Link className="text-link" href="/methodology/">Read the methodology</Link>
        </aside></div>
      </article>)}
  </div>;
}
