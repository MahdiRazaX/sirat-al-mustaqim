import Link from "next/link";
import { useEffect, useState } from "react";
import { findEvidence } from "../lib/evidence-search";
import { publishedStudies } from "./archive";
import { readHeritage, type Heritage, type VerseStudy } from "../lib/verse-study";

export function EvidenceResults({ query }: { query: string }) {
  const [data, setData] = useState<VerseStudy[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [heritage, setHeritage] = useState<Heritage[]>([]);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/research/source-preview/", { cache: "no-store", signal: request.signal });
        if (!response.ok) throw new Error();
        const payload = await response.json();
        if (payload.status !== "staged") throw new Error();
        const studies = publishedStudies(payload);
        if (!request.signal.aborted) { setHeritage(readHeritage(payload.heritage)); setData(studies); }
      } catch {
        if (!request.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => request.abort();
  }, [attempt]);
  if (failed) return <div className="notice" role="status">Source search is unavailable.{" "}
    <button className="text-link" onClick={() => { setFailed(false); setAttempt(a => a + 1); }}>Retry source search</button></div>;
  if (!data) return <p role="status">Searching Mizan and Turath…</p>;
  const results = findEvidence(data, query, heritage);
  if (!results.length) return <p role="status">No matching sources or notes. Try a report number or a shorter phrase.</p>;
  return <section className="evidence-results" aria-label="Research matches">
    <h2>Sources and notes ({results.length})</h2>
    <p className="muted">Source records and AI analysis</p>
    <ul>{results.map(hit => <li key={hit.href}>
      <p className="eyebrow">{hit.category} · {hit.topic}</p>
      <h3><Link href={hit.href} aria-label={hit.title + " · " + hit.topic}>{hit.title}</Link></h3>
      <p>{hit.excerpt}</p>
    </li>)}</ul>
  </section>;
}
