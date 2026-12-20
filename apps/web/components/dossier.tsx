import Link from "next/link";
import { readingId } from "../lib/evidence-search";
import { PassageLinks } from "./study-guide";
import { topics } from "../lib/topics";
import { comparisonRules, coverageRules, scaleState } from "../lib/mizan";
import type { VerseStudy } from "../lib/verse-study";

export function Scale({ state }: {state: ReturnType<typeof scaleState>}) {
  const tilt = state.direction === "left" ? -6 : state.direction === "right" ? 6 : 0;
  return <figure className="balance">
    <svg viewBox="0 0 300 148" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M107 136H193M119 131H181L160 124H140Z M145 124L150 14L155 124 M136 119H164"/>
      <g transform={`rotate(${tilt} 150 34)`}>
        <path d="M35 34H265M44 34Q75 23 115 29L150 22L185 29Q225 23 256 34"/>
        {[56,244].map(x => <g key={x} transform={`translate(${x} 34) rotate(${-tilt})`}>
          <circle r="3" fill="currentColor"/>
          <path d="M-41 64L0 4L41 64M0 4V64" strokeWidth="1"/>
          <path d="M-44 64H44Q33 82 0 82T-44 64Z" fill="currentColor" fillOpacity=".08"/>
          <path d="M-35 71H35" strokeWidth=".8"/>
        </g>)}
      </g>
      <circle cx="150" cy="34" r="8" fill="var(--canvas)"/><circle cx="150" cy="34" r="3" fill="currentColor"/>
    </svg>
    <figcaption>{state.label}</figcaption>
  </figure>;
}

export function ClassificationKey({mizan}: {mizan: boolean}) {
  const rules = mizan ? comparisonRules : coverageRules;
  return <details className="classification-key">
    <summary>{mizan ? "Comparison rules · R01–R04" : "Coverage categories · C01–C07"}</summary>
    <p>{mizan ? "Compare the named positions on one proposition. Agreement about occurrence may coexist with disagreement about wording or meaning. Mixed cases can remain unclassified."
      : "Coverage describes a dated search of specific editions and languages. A missing report may exist elsewhere. Coverage does not determine authenticity."}</p>
    <dl>{rules.map((rule, i) => <div key={rule}><dt>{mizan ? "R" : "C"}0{i+1}</dt><dd>{rule}</dd></div>)}</dl>
    <p>No classification has been approved for this draft.</p>
  </details>;
}

export function Dossier({study, mizan, studies, hash}: {study: VerseStudy; mizan: boolean; studies: VerseStudy[]; hash: string}) {
  const d = study.guide?.dossier;
  if (!d) return null;
  if (!mizan) return <section className="archive-context" id={study.id+"-account"} tabIndex={-1}>
    <p className="eyebrow">{d.collections.join(" · ")}</p>
    <h3>Setting and chronology</h3>
    <p>{d.setting}</p><p>{d.chronology}</p><PassageLinks study={study} target="chronology"/>
    <h4>Shared sources</h4><p>{d.dependence}</p>
    <div className="study-links"><a href={"#"+study.id+"-narrative"}>Read the account</a>
      <a href={"#"+study.id+"-sources"}>Evidence and assessments</a>
      <Link href={"/mizan/#"+study.id+"-matrix"}>Compare evidence</Link></div>
    <details><summary>Scope and access</summary>
      <p>Selected Arabic and English digital editions listed below, checked by verse or report locator. Latest reference check {study.references.map(r => r.checked).sort().at(-1)}. Manuscripts, earlier witnesses and the full range of variants have yet to be surveyed. No coverage reviewer has signed off.</p>
      <p>These are draft summaries. Follow each edition link for original wording and available translations. Reproduction rights remain unresolved.</p>
    </details>
    <ClassificationKey mizan={false}/>
  </section>;
  const matrixId = study.id + "-evidence";
  const sections = [true, false].flatMap(comparison =>
    (comparison ? study.guide!.compare : study.guide!.transmission).map((entry, i) => ({
      entry, comparison, id: readingId(study.id, comparison, i)
    })));
  const scoped = hash.startsWith(matrixId+"~");
  const selected = sections.find(item => hash === matrixId+"~"+item.id);
  const rows = scoped ? d.witnesses.filter(w => selected?.entry.sources.includes(w.id)) : d.witnesses;
  return <section className="assessment" id={study.id+"-matrix"} tabIndex={-1}>
    <div className="assessment-head">
      <div><p className="eyebrow">Proposition under review</p><h3>{d.proposition}</h3>
        <p>{study.method} · Unratified</p>
        <p>The level beam indicates an open review. No finding has been issued.</p></div>
      <Scale state={scaleState("pending", "pending_review")}/>
    </div>
    <div className="study-links"><a href={"#"+study.id+"-positions"}>Named readings</a><a href={"#"+study.id+"-evidence"}>Evidence matrix</a>
      <Link href={"/turath/#"+study.id+"-account"}>Transmission and dates</Link></div>
    <div className="objections"><div><h4>Objection</h4><p>{d.objection}</p></div>
      <div><h4>What would clarify it?</h4><p>{d.test}</p></div></div>
    <section className="matrix" id={scoped ? hash : matrixId} tabIndex={-1}>
      <h3>Evidence matrix</h3>
      <label className="matrix-filter">Sources cited in
        <select value={selected?.id ?? ""} onChange={event => {
          const id = event.target.value;
          window.location.hash = matrixId + (id ? "~"+id : "");
        }}>
          <option value="">Entire study</option>
          {[true, false].map(comparison => <optgroup key={String(comparison)} label={comparison ? "Mizan · Arguments" : "Turath · Transmission"}>
            {sections.filter(item => item.comparison === comparison).map(item =>
              <option key={item.id} value={item.id}>{item.entry.heading}</option>)}
          </optgroup>)}
        </select>
      </label>
      {selected && <div className="matrix-excerpt">
        <h4>{selected.entry.heading}</h4>
        <p>{selected.entry.body}</p>
        {selected.comparison ? <a href={"#"+selected.id}>Read in Mizan</a>
          : <Link href={"/turath/#"+selected.id}>Read in Turath</Link>}
      </div>}
      <p role="status">{scoped && !selected ? "This passage is unavailable." :
        rows.length+" of "+d.witnesses.length+" sources shown."} {scoped && <a href={"#"+matrixId}>Show all sources</a>}</p>
      <p>Evidence labels refer to the full proposition. A citation alone does not establish agreement or independent testimony.</p>
      <p><strong>Independence</strong> · {d.dependence}</p>
      <p><strong>Chronology</strong> · {d.chronology}</p><PassageLinks study={study} target="chronology"/>
      <ul>{rows.map(w => {
        const ref = study.references.find(r => r.id === w.id)!;
        return <li key={w.id} id={study.id+"-relation-"+w.id} tabIndex={-1}>
          <div><a href={"#"+study.id+"-"+w.id}>{ref.work}</a><p>{ref.locator}</p>
            <p>{ref.tradition} · {ref.edition}</p>
            {studies.filter(other => other.id !== study.id && other.guide?.dossier &&
              other.references.some(r => r.id === ref.id && r.url === ref.url)).map(other =>
              <p key={other.id}><a href={"#"+other.id+"-relation-"+ref.id}>Also cited in {topics.find(t => t.id === other.id)?.name ?? other.title}</a></p>)}
          </div>
          <div><strong>{({supports:"Supports", challenges:"Challenges", context:"Contextual", mentions:"Mentions"})[w.relation]}</strong>
            <p>{w.reason}</p></div>
          <Link href={"/turath/#"+study.id+"-"+w.id}>Inspect record</Link>
        </li>;
      })}</ul>
    </section>
    <p className="muted">Twelver Shia editorial perspective. Independent reviews, representation and formal dissent are unrecorded. These readings carry no joint endorsement.</p>
    <ClassificationKey mizan/>
  </section>;
}
