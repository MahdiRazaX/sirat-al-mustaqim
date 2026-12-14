"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  DEMO_CITATIONS,
  DEMO_EVENT,
  DEMO_MIZAN,
  DEMO_WORDS,
  SYNTHETIC_LABEL,
  type DateAssertion,
} from "../../../packages/domain/src/index";

function FixtureNotice() {
  return <p className="fixture-notice">{SYNTHETIC_LABEL}</p>;
}

function ModuleHeader({ name, arabic, title, children }: {
  name: string;
  arabic?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <header className="page-heading">
      <p className="eyebrow">Ṣirāṭ al-Mustaqīm · {name}</p>
      <h1>{title}</h1>
      {arabic && <p className="arabic-text" lang="ar" dir="rtl">{arabic}</p>}
      <div className="page-lead">{children}</div>
    </header>
  );
}

function CitationSummary({ citationId }: { citationId: string }) {
  const citation = DEMO_CITATIONS.find(item => item.id === citationId);
  if (!citation) return <p className="notice">The source record is unavailable.</p>;
  return (
    <div className="source-card">
      <p className="eyebrow">Fictional source record</p>
      <h3>{citation.title}</h3>
      <p>{citation.locator}</p>
      <p className="muted">{citation.author} · English · Rights review pending</p>
      <Link className="text-link" href={`/library/${citation.sourceId}`}>Inspect edition and provenance</Link>
    </div>
  );
}

export function QuranPage() {
  const params = useSearchParams();
  const queryId = params.get("word");
  const queryWord = DEMO_WORDS.find(word => word.id === queryId);
  const [demoOverride, setDemoVisible] = useState<boolean | null>(null);
  const demoVisible = demoOverride ?? Boolean(queryWord);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<"morphology" | "root" | "provenance">("morphology");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const inspector = useRef<HTMLElement>(null);
  const selected = DEMO_WORDS.find(word => word.id === selectedId) ?? queryWord ?? DEMO_WORDS[0];

  function selectWord(id: string) {
    setSelectedId(id);
    setCopied(false);
    setCopyError(false);
    window.history.replaceState(null, "", `${window.location.pathname}?word=${encodeURIComponent(id)}`);
    inspector.current?.focus({ preventScroll: true });
  }

  async function copyFixture() {
    try {
      await navigator.clipboard.writeText(selected.text);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <div className="page-container">
      <ModuleHeader name="Quran" arabic="القرآن الكريم" title="Read closely. Follow every word.">
        <p>A place for the Quranic text, its language, and the sources that illuminate it.</p>
      </ModuleHeader>

      <section className="empty-state" aria-labelledby="quran-collection-title">
        <p className="eyebrow">The approved collection</p>
        <h2 id="quran-collection-title">A verified text comes first.</h2>
        <p>The canonical Quran, translations, and commentaries will become available after their source, permissions, and text integrity have been reviewed. No approved corpus is included in this preview.</p>
        <div className="form-actions">
          <button className="button primary" type="button" aria-expanded={demoVisible} aria-controls="word-demonstration" onClick={() => setDemoVisible(!demoVisible)}>
            {demoVisible ? "Close word demonstration" : "Explore the word demonstration"}
          </button>
          <Link className="text-link" href="/methodology">How text is verified</Link>
        </div>
      </section>

      {demoVisible && <section id="word-demonstration" className="article-section" aria-labelledby="word-demo-title">
        <div className="section-heading">
          <div><p className="eyebrow">Language interface specimen</p><h2 id="word-demo-title">One word. Two distinct occurrences.</h2></div>
        </div>
        <FixtureNotice />
        <p>These isolated Arabic words demonstrate the interface. They are not a Quranic verse or a canonical text import. The annotations below are synthetic examples.</p>
        <div className="page-grid word-workspace">
          <div className="verse-panel">
            <p className="eyebrow">Select an occurrence</p>
            <div className="word-grid" lang="ar" dir="rtl">
              {DEMO_WORDS.map(word => (
                <button key={word.id} type="button" className="word-button" aria-pressed={selected.id === word.id} aria-label={`${word.text} — synthetic occurrence ${word.position}`} onClick={() => selectWord(word.id)}>
                  <span className="arabic-text">{word.text}</span>
                  <span className="word-occurrence" lang="en" dir="ltr">Occurrence {word.position}</span>
                </button>
              ))}
            </div>
            <p className="muted">The repeated display form does not replace the occurrence identifier. Each word retains its own annotations.</p>
          </div>

          <section className="panel word-inspector" aria-labelledby="selected-word-heading" ref={inspector} tabIndex={-1}>
            <p className="eyebrow">Selected occurrence · {selected.position}</p>
            <h2 id="selected-word-heading" className="arabic-text" lang="ar" dir="rtl">{selected.text}</h2>
            <p className="source-meta">{selected.id} · {selected.reference}</p>
            <div className="segmented-control" role="group" aria-label="Word information">
              {([['morphology', 'Morphology'], ['root', 'Root & lemma'], ['provenance', 'Provenance']] as const).map(([key, label]) => (
                <button className="tab" type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{label}</button>
              ))}
            </div>
            <div className="word-detail" aria-live="polite">
              {view === "morphology" && <><h3>Synthetic annotation</h3><p>{selected.annotation.morphology}</p><p className="muted">No reviewed grammatical analysis is available.</p></>}
              {view === "root" && <><h3>Root & lemma</h3><dl className="definition-list"><div><dt>Root</dt><dd>{selected.annotation.root ? <span lang="ar" dir="rtl" className="arabic-text">{selected.annotation.root}</span> : "Not assigned"}</dd></div><div><dt>Lemma</dt><dd>{selected.annotation.lemma ? <span lang="ar" dir="rtl" className="arabic-text">{selected.annotation.lemma}</span> : "Not assigned"}</dd></div></dl><p className="muted">Synthetic annotation only. A lexical root does not establish the meaning of a particular Quranic occurrence.</p></>}
              {view === "provenance" && <><h3>Annotation provenance</h3><dl className="definition-list"><div><dt>Release</dt><dd>{selected.annotation.releaseId}</dd></div><div><dt>Source</dt><dd>{selected.annotation.source}</dd></div><div><dt>Canonical corpus</dt><dd>None · isolated interface fixture</dd></div><div><dt>Review</dt><dd>Not reviewed or eligible for publication</dd></div></dl></>}
            </div>
            <button className="button small outline" type="button" onClick={copyFixture}>{copied ? "Word copied" : "Copy this fixture word"}</button>
            <p role="status" className="muted">{copyError ? "Clipboard access is unavailable. You can select and copy the word directly." : copied ? "The selected fixture word was copied verbatim." : ""}</p>
          </section>
        </div>
      </section>}

      <section className="article-section prose">
        <p className="eyebrow">A text and its layers</p>
        <h2>Keep the original distinct from its interpretation.</h2>
        <p>Canonical Arabic, translations, linguistic annotations, and tafsir have separate sources and review histories. When an annotation is unavailable, the explorer will say so.</p>
        <Link href="/library" className="text-link">Visit the source library</Link>
      </section>
    </div>
  );
}

export function MizanPage() {
  const [selectedCitation, setSelectedCitation] = useState<string | null>(null);
  const [relation, setRelation] = useState("all");
  const rows = DEMO_MIZAN.evidenceMatrix.filter(item => relation === "all" || item.relation === relation);
  return (
    <div className="page-container">
      <ModuleHeader name="Mizan" arabic="ميزان" title="Weigh the evidence. Keep the scope.">
        <p>A comparative research instrument for a particular proposition, its named positions, and their sources.</p>
      </ModuleHeader>
      <div className="notice"><strong>Pending scholarly review.</strong> No approved comparison or ratified strength policy is included in this preview.</div>
      <section className="article-section" aria-labelledby="mizan-proposition">
        <FixtureNotice />
        <p className="eyebrow">Demonstration proposition · {DEMO_MIZAN.id}</p>
        <h2 id="mizan-proposition">{DEMO_MIZAN.proposition}</h2>
        <div className="fact-grid">
          <div className="fact-item"><span className="eyebrow">Finding</span><strong>{DEMO_MIZAN.displayLabel}</strong></div>
          <div className="fact-item"><span className="eyebrow">Methodology</span><strong>Unratified demonstration</strong><span className="muted">{DEMO_MIZAN.methodologyVersion}</span></div>
          <div className="fact-item"><span className="eyebrow">Comparison class</span><strong>Unclassified</strong><span className="muted">No R01–R04 assignment</span></div>
        </div>
        <div className="page-grid">
          <section className="panel"><p className="eyebrow">Named position A</p><h3>Fictional account A</h3><p>A demonstration position awaiting its own evidence, interpretation, and independent review.</p></section>
          <section className="panel"><p className="eyebrow">Named position B</p><h3>Fictional account B</h3><p>An alternative demonstration position. Its strongest contrary evidence remains part of the dossier.</p></section>
        </div>
      </section>
      <section className="article-section" aria-labelledby="matrix-title">
        <div className="section-heading">
          <div><p className="eyebrow">Trace each relationship</p><h2 id="matrix-title">The evidence matrix</h2></div>
          <label className="form-field">Evidence relation<select value={relation} onChange={event => { setRelation(event.target.value); setSelectedCitation(null); }}><option value="all">All relations</option><option value="context">Context</option><option value="challenges">Challenges</option><option value="supports">Supports</option></select></label>
        </div>
        <div className="evidence-matrix">
          {rows.length === 0 ? <div className="empty-state"><h3>No supporting evidence in this specimen</h3><p>This absence describes the demonstration only. It cannot establish a conclusion about a tradition.</p></div> : rows.map(row => {
            const citation = DEMO_CITATIONS.find(item => item.id === row.citationId);
            return <div className="panel" key={row.citationId}>
              <p className="eyebrow">{row.relation === "context" ? "Contextual" : "Challenges"} · {row.position}</p>
              <h3>{citation?.title ?? "Source unavailable"}</h3>
              <p>{row.note}</p>
              <button className="text-link" type="button" aria-expanded={selectedCitation === row.citationId} aria-controls={`matrix-${row.citationId}`} onClick={() => setSelectedCitation(selectedCitation === row.citationId ? null : row.citationId)}>{selectedCitation === row.citationId ? "Close source details" : "Inspect the evidence"}</button>
              {selectedCitation === row.citationId && <div id={`matrix-${row.citationId}`} className="evidence-row-detail"><CitationSummary citationId={row.citationId} /><dl className="definition-list"><div><dt>Independence</dt><dd>No historical dependency family evaluated.</dd></div><div><dt>Attributed grading</dt><dd>Not assessed.</dd></div><div><dt>Limitation</dt><dd>No scholarly conclusion may be drawn from this fictional record.</dd></div></dl></div>}
            </div>;
          })}
        </div>
      </section>
      <section className="article-section prose"><p className="eyebrow">Limitations & dissent</p><h2>A finding belongs to its evidence.</h2><p>{DEMO_MIZAN.limitations}</p><p>{DEMO_MIZAN.dissent}</p><p>Source presence, authenticity, interpretation, and theological inference are separate questions. Mizan does not assign a truth percentage to a religious tradition.</p><Link className="text-link" href="/methodology">Read the research methodology</Link></section>
    </div>
  );
}

export function TurathPage() {
  const [view, setView] = useState<"narrative" | "evidence" | "variants">("narrative");
  return (
    <div className="page-container">
      <ModuleHeader name="Turath" arabic="تراث" title="Preserve the account. Show its witnesses.">
        <p>An archive for Islamic heritage, with the wording, provenance, and uncertainty of each account kept visible.</p>
      </ModuleHeader>
      <div className="empty-state"><p className="eyebrow">The reviewed archive</p><h2>The collection is being prepared.</h2><p>No approved historical account is bundled. The reading specimen below shows how narrative, source evidence, and alternative accounts will remain connected.</p></div>
      <section className="article-section" aria-labelledby="turath-demo-title">
        <FixtureNotice />
        <div className="section-heading"><div><p className="eyebrow">Archive reading specimen · acct_demo</p><h2 id="turath-demo-title">A record and its alternative accounts</h2></div><span className="status-label">Unreviewed demonstration</span></div>
        <div className="segmented-control" role="group" aria-label="Archive reading view">
          {([['narrative', 'Narrative'], ['evidence', 'Source evidence'], ['variants', 'Variants']] as const).map(([key, label]) => <button className="tab" type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{label}</button>)}
        </div>
        <div className="reading-layout">
          <aside className="toc"><p className="eyebrow">Account record</p><dl className="definition-list"><div><dt>Genre</dt><dd>Fictional interface specimen</dd></div><div><dt>Coverage</dt><dd>C07 · Insufficiently researched</dd></div><div><dt>Authenticity</dt><dd>Not assessed</dd></div><div><dt>Historical likelihood</dt><dd>No assessment</dd></div></dl></aside>
          <div className="reading-body prose" aria-live="polite">
            {view === "narrative" && <><h3>A narrative with visible limits</h3><p>This fictional account exists only to demonstrate the reading layout. It makes no claim about a historical person, event, saying, or teaching.</p><p>Two fictional witnesses record different dates for the same demonstration event. The archive keeps both versions and their distinct source records.</p><p>The presence of a report in a source, the reliability of an attribution, and an editor’s interpretation will be assessed separately.</p><Link className="citation-link" href="/library/src_demo">Source A · fictional edition, demonstration section 1</Link></>}
            {view === "evidence" && <><h3>Source evidence</h3><p>No historical source has been acquired or authenticated for this specimen.</p>{DEMO_CITATIONS.map(citation => <CitationSummary key={citation.id} citationId={citation.id} />)}<h3>Coverage scope</h3><p>C07 describes this demonstration’s incomplete research state. No corpus search has been conducted, no tradition has been assessed, and no conclusion about absence follows.</p></>}
            {view === "variants" && <><h3>Both alternatives remain visible</h3><p>The following competing dates refer to the same fictional event, <span>{DEMO_EVENT.id}</span>. They are not historical dates.</p>{DEMO_EVENT.assertions.map(assertion => <DateAssertionView key={assertion.id} assertion={assertion} />)}<Link className="text-link" href="/timeline?event=evt_demo">Open the shared event in the timeline</Link></>}
          </div>
          <aside className="evidence-rail"><p className="eyebrow">A note on interpretation</p><h3>Coverage is not authenticity.</h3><p>A bounded corpus search describes where a report has been located. It does not, by itself, establish the report’s reliability.</p><Link className="text-link" href="/methodology">How the archive is reviewed</Link></aside>
        </div>
      </section>
    </div>
  );
}

function DateAssertionView({ assertion, selected = false }: { assertion: DateAssertion; selected?: boolean }) {
  const citation = DEMO_CITATIONS.find(item => item.id === assertion.citationId);
  return (
    <article className={`date-assertion${selected ? " calendar-selected" : ""}`} id={assertion.id}>
      <p className="eyebrow">Alternative date · {assertion.id}</p>
      <h3>{assertion.dayNumber} {assertion.monthName} <span className="muted">· year unknown</span></h3>
      <p>{assertion.attributionNote}</p>
      <p className="muted">{assertion.uncertaintyNote}</p>
      {citation && <Link className="citation-link" href={`/library/${citation.sourceId}`}>{citation.title} · {citation.locator}</Link>}
    </article>
  );
}

export function TimelinePage() {
  const [collection, setCollection] = useState("demonstration");
  const [expanded, setExpanded] = useState(true);
  return (
    <>
      <div className="module-cover"><div className="page-container"><p className="eyebrow">Ṣirāṭ al-Mustaqīm · Chronology</p><h1>History, with its uncertainties intact.</h1><p className="page-lead">Follow an event through its sources, alternative dates, and the limits of what can be known.</p></div></div>
      <div className="page-container">
        <section className="article-section" aria-labelledby="chronology-title">
          <div className="section-heading"><div><p className="eyebrow">The timeline</p><h2 id="chronology-title">Read the record in sequence.</h2></div><label className="form-field">Collection<select value={collection} onChange={event => setCollection(event.target.value)}><option value="demonstration">Demonstration collection</option><option value="approved">Approved historical events</option></select></label></div>
          {collection === "approved" ? <div className="empty-state"><h3>No reviewed events yet</h3><p>The original shared chronology remains pending recovery and source review. This preview does not reconstruct it from memory.</p><button className="button outline" type="button" onClick={() => setCollection("demonstration")}>Explore the demonstration</button></div> : <>
            <FixtureNotice />
            <p className="muted">Showing one fictional event. No reviewed historical events are included.</p>
            <div className="timeline-list"><article className="timeline-event" id="evt_demo">
              <div className="timeline-date"><p className="eyebrow">Year unknown</p><strong>10 or 11 Muharram</strong><p className="muted">Two alternatives, one event</p></div>
              <div className="event-detail"><p className="eyebrow">Fictional event · {DEMO_EVENT.id}</p><h3>{DEMO_EVENT.title}</h3><p>{DEMO_EVENT.summary}</p><button className="text-link" type="button" aria-expanded={expanded} aria-controls="timeline-alternative-dates" onClick={() => setExpanded(!expanded)}>{expanded ? "Close date evidence" : "Inspect both date assertions"}</button>
                {expanded && <div id="timeline-alternative-dates"><p>Neither date has been preferred or converted. Both assertions remain attached to the same event.</p>{DEMO_EVENT.assertions.map(assertion => <DateAssertionView key={assertion.id} assertion={assertion} />)}</div>}
                <div className="form-actions"><Link className="button small outline" href="/calendar?event=evt_demo">View the same event in the calendar</Link><Link className="text-link" href="/turath">Read the account specimen</Link></div>
              </div>
            </article></div>
          </>}
        </section>
        <section className="article-section prose"><p className="eyebrow">Dates and their precision</p><h2>An unknown year stays unknown.</h2><p>An approximate range, an alternative day, and an undated narrative describe different kinds of evidence. A date will be converted only when the original record and the declared method support it.</p><Link className="text-link" href="/methodology">Read about chronology and uncertainty</Link></section>
      </div>
    </>
  );
}

export function CalendarPage() {
  const [view, setView] = useState<"month" | "list">("month");
  const [region, setRegion] = useState("canada");
  const [timezone, setTimezone] = useState("America/Toronto");
  const [method, setMethod] = useState("source");
  const [selectedDay, setSelectedDay] = useState(10);
  const [showAll, setShowAll] = useState(true);
  const assertions = showAll ? DEMO_EVENT.assertions : DEMO_EVENT.assertions.filter(assertion => assertion.dayNumber === selectedDay);
  return (
    <>
      <div className="module-cover"><div className="page-container"><p className="eyebrow">Ṣirāṭ al-Mustaqīm · Calendar</p><h1>Time, context, and remembrance.</h1><p className="page-lead">A calendar that keeps historical evidence separate from local observance and computed dates.</p></div></div>
      <div className="page-container">
        <section className="article-section" aria-labelledby="calendar-title">
          <FixtureNotice />
          <div className="section-heading"><div><p className="eyebrow">Partial-date demonstration</p><h2 id="calendar-title">Muharram <span className="muted">· year unknown</span></h2></div><div className="segmented-control" role="group" aria-label="Calendar view"><button className="tab" type="button" aria-pressed={view === "month"} onClick={() => setView("month")}>Month overview</button><button className="tab" type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>Date list</button></div></div>
          <p>No year, weekday alignment, or Gregorian date is asserted. The day index is a schematic view of the fictional source dates.</p>
          <div className="calendar-context page-grid">
            <label className="form-field">Region<select value={region} onChange={event => setRegion(event.target.value)}><option value="canada">Canada</option><option value="unspecified">Unspecified region</option></select></label>
            <label className="form-field">Time zone<select value={timezone} onChange={event => setTimezone(event.target.value)}><option value="America/Toronto">America/Toronto</option><option value="UTC">UTC</option></select></label>
            <label className="form-field">Date method<select value={method} onChange={event => setMethod(event.target.value)}><option value="source">Original source dates only</option><option value="calculated">Calculated mapping · unavailable</option></select></label>
          </div>
          <p className="notice" role="status">{method === "calculated" ? "A computed Gregorian mapping is unavailable because the source year is unknown. The source dates remain unchanged." : "Original source dates are shown. Region and time zone do not alter these historical date assertions."} {region === "canada" ? "Display region: Canada." : "Display region is unspecified."} Time zone: {timezone}.</p>
          {view === "month" && <div className="calendar-layout">
            <div>
              <p className="eyebrow">Day index · no weekday placement</p>
              <div className="calendar-grid" aria-label="Schematic Muharram day index">
                {Array.from({ length: 30 }, (_, i) => i + 1).map(day => {
                  const hasAssertion = DEMO_EVENT.assertions.some(assertion => assertion.dayNumber === day);
                  return <button type="button" key={day} className={`calendar-day${selectedDay === day ? " calendar-selected" : ""}`} aria-pressed={selectedDay === day} aria-label={`Day ${day}${hasAssertion ? ", fictional event date assertion" : day === 30 ? ", month length not established" : ", no catalogued record"}`} onClick={() => { setSelectedDay(day); setShowAll(false); }}><span className="calendar-date-number">{day === 30 ? "30?" : day}</span><span>{hasAssertion ? "Date assertion" : day === 30 ? "If present" : ""}</span></button>;
                })}
              </div>
              <p className="muted date-index-note">The month’s length is not established. “30?” is a possible day, not a claim that this month had thirty days. Empty cells mean no demonstration record.</p>
            </div>
            <aside className="panel calendar-head"><p className="eyebrow">Selected day</p><h3>{selectedDay} Muharram</h3>{DEMO_EVENT.assertions.some(assertion => assertion.dayNumber === selectedDay) ? <><p>{DEMO_EVENT.title}</p><p className="muted">One of two fictional date assertions.</p></> : <p>No demonstration record is attached to this day. This is not a claim about the historical record.</p>}<button className="text-link" type="button" onClick={() => setShowAll(true)}>Show both alternative dates</button></aside>
          </div>}
          <section className="article-section" aria-labelledby="calendar-event-title">
            <div className="section-heading"><div><p className="eyebrow">Shared event · {DEMO_EVENT.id}</p><h3 id="calendar-event-title">{DEMO_EVENT.title}</h3></div>{!showAll && <button className="button small outline" type="button" onClick={() => setShowAll(true)}>Show both alternatives</button>}</div>
            <p>{view === "list" || showAll ? "Both recorded alternatives remain visible. Neither is an approved historical date." : `Showing the assertion attached to day ${selectedDay}. The alternative remains available above.`}</p>
            {(view === "list" ? DEMO_EVENT.assertions : assertions).map(assertion => <DateAssertionView key={assertion.id} assertion={assertion} selected={assertion.dayNumber === selectedDay} />)}
            {view === "month" && assertions.length === 0 && <div className="empty-state"><h3>No record for the selected day</h3><p>Use “Show both alternatives” to return to the two fictional source dates.</p></div>}
            <Link className="text-link" href="/timeline?event=evt_demo">Inspect this event in the timeline</Link>
          </section>
          <div className="notice"><strong>Evening boundaries matter.</strong> A religious observance may begin the preceding evening. This specimen provides no sighting announcement, local sunset time, devotional recommendation, or religious ruling.</div>
        </section>
      </div>
    </>
  );
}
