import Link from "next/link";
import { readingId } from "../lib/evidence-search";
import { PassageLinks } from "./study-guide";
import { topics } from "../lib/topics";
import { comparisonRules, coverageRules, scaleState } from "../lib/mizan";
import type { VerseStudy } from "../lib/verse-study";

import crossReadings from "../lib/cross-readings.json";
import { evidenceFor, evidenceOptions, type EvidenceMode } from "../lib/evidence-views";
import { EvidenceSwitch, FilteredSources, ExpandedComparison } from "./compare-evidence";
import { debateFor } from "../lib/debates";
import { EvidenceBalance } from "./evidence-balance";

export function TafsirComparison({study}:{study:VerseStudy}) {
  const entry=crossReadings.find(r=>r.id===study.id && r.digest===study.edition?.digest);
  if(!entry || !debateFor(study))return null;
  return <section className="tafsir" aria-label="Commentaries on this verse">
    <h3>Two readings of {entry.verse}</h3>
    {entry.refs.slice(0,2).map((id,i)=>{
      const ref=study.references.find(r=>r.id===id)!;
      return <div key={id}>
        <p className="eyebrow">{ref.tradition} · <a href={ref.url}>{ref.work} · {entry.verse}</a></p>
        <p>{i===0?entry.sunni:entry.shia}</p>
      </div>;
    })}
    <nav className="study-links" aria-label="Read related verses">
      <strong>Compare in the Quran</strong>
      {entry.also.map(v=><Link key={v} href={"/quran/?ref="+v}>{v}</Link>)}
    </nav>
  </section>;
}

export function Verdict({study,mode,select}: {study:VerseStudy;mode:EvidenceMode;select:(mode:EvidenceMode)=>void}) {
  const decision = debateFor(study);
  const parentId=crossReadings.find(r=>r.id===study.id)?.parent;
  const parent=parentId?topics.find(t=>t.id===parentId):null;
  const view = evidenceFor(study, mode, decision);
  if (!decision || !view) return <section id={study.id+"-matrix"} tabIndex={-1}>
    <h2>{study.title}</h2>
    {study.edition && <><p className="eyebrow">Updated AI assessment · {study.edition.issued}</p>
      <p>{study.edition.answer}</p><h3>Objection</h3><p>{study.edition.challenge}</p>
      <h3>How to test it</h3><p>{study.edition.test}</p></>}
    <p>Scale withheld: verdict pending for this edition. You can still check the sources below.</p>
    <p className="credit">Original AI assessment · Independent scholarly review pending.</p>
    <Link href={"/turath/dossiers/"+study.id+"/#review"}>Check the cumulative review →</Link>
  </section>;
  const {question,winner,loser,review,why,objection,test,records,finding,assessment,open,reassessment,further} = decision;
  return <section id={study.id+"-matrix"} className="verdict" tabIndex={-1}>
    <h2>{question}</h2>
    <p className="study-category">{reassessment.area} · {reassessment.section}</p>
    <p className="credit">Original AI assessment · Independent scholarly review pending.</p>
    <nav className="study-links" aria-label="Assessment layers">
      <Link href={"/turath/dossiers/"+study.id+"/#review"}>Cumulative review of this question →</Link>
      <Link href="/mizan/review/">All cumulative reviews</Link>
    </nav>
    <EvidenceSwitch mode={mode} select={select}/>
    <p className="credit" data-scale-scope={mode}>{mode==="all"
      ?"Base scale · All evidence in this edition. The separate cumulative review tests this finding against additional research."
      :"Filtered scale · "+evidenceOptions.find(([id])=>id===mode)?.[1]+". This is a selected subset, not the combined finding or a new cumulative verdict."}</p>
    {mode!=="all" ? <>
      <div className="subset-result" aria-live="polite" data-outcome={view.outcome}>
        <h3>{view.outcome==="open"?"Open on this evidence":view.outcome==="same"?(open?"Argument A leads":"Verdict holds"):(open?"Argument B leads":"Verdict reverses")}</h3>
        <p>{view.reason}</p>
        <Scale state={view.outcome==="open" ? {label:"No clear winner",direction:"balanced"} :
          view.outcome==="same" ? {label:"The first argument leads",direction:"left"} :
          {label:"The second argument leads",direction:"right"}}/>
        <dl className={"outcome "+view.outcome}>
          <div><dt>{view.outcome==="open"?"Argument A":view.outcome==="same"?"Winner":"Loser"}</dt><dd>{winner}</dd></div>
          <div><dt>{view.outcome==="open"?"Argument B":view.outcome==="same"?"Loser":"Winner"}</dt><dd>{loser}</dd></div>
        </dl>
      </div>
      <FilteredSources mode={mode} records={view.records} verses={view.verses}/>
      <button type="button" className="text-link" onClick={()=>{
        select("all");
        const all=document.querySelector<HTMLButtonElement>(".scope-buttons button");
        all?.focus();
        all?.scrollIntoView({block:"center"});
      }}>Return to all evidence</button>
    </> : <>
    {study.id==="succession" && <Link className="review-index-link" href="/mizan/prophetic-choice/">Read the cumulative succession assessment →</Link>}
    {study.id==="fadak" && <section className="prior-title" aria-label="The lifetime gift">
      <p className="eyebrow">First question · Ownership</p>
      <h2>Did Fāṭimah already own Fadak?</h2>
      <p><strong>Unresolved.</strong> Al-Kāfī 1:4:130:5 describes acceptance and agents in possession while the Prophet was alive. Letter 45 in Nahj al-balāghah recalls family possession. It leaves the legal terms unstated.</p>
      <p>Al-Balādhurī records two accounts of a gift claim with different witnesses in nos. 113–114. No. 116 preserves a contrary account through ʿUmar II. Both the transfer and the refusal need earlier confirmation.</p>
      <p>Ibn Kathīr on 17:26 questions how a Meccan verse could have occasioned a gift of land acquired later. Nūr al-Qurʾān connects the command about relatives to Fāṭimah. A later application remains possible. The verse names no parcel.</p>
      <nav className="study-links"><Link href="/turath/history/#fadak">Compare the gift accounts →</Link><Link href="/quran/?ref=17:26">Quran 17:26</Link></nav>
      <p className="eyebrow">Second question · Inheritance</p>
    </section>}
    <section className="reassessment" aria-label="Reassessment">
      <p className="eyebrow">Twelver Shia perspective · AI review · 27 December 2026</p>
      <h3>{open?"Open on the combined evidence":"Why the finding holds"}</h3>
      <p>{reassessment.reason}</p>
      <nav className="study-links" aria-label="Trace the argument">
        <Link href={"/quran/?ref="+study.surah+":"+study.ayah}>Quran {study.surah}:{study.ayah}</Link>
        <a href={further[0].url}>{further[0].work}</a>
        <Link href={"/turath/#"+study.id+"-sources"}>Source records</Link>
        {["thaqalayn","two-trusts-words","prophetic-choice"].includes(study.id) && <Link href="/turath/readings/#trusts">The two trusts</Link>}
        {reassessment.area==="Karbala" && <Link href="/turath/readings/#husayn">The Prophet and al-Ḥusayn</Link>}
        {["wudu-feet","dry-ablution"].includes(study.id) && <Link href="/turath/readings/#practice">Ablution in practice</Link>}
        <Link href="/turath/readings/#books">Explore the books</Link>
      </nav>
      <details><summary>New reading and references ({further.length})</summary>
        {further.map(r=><p key={r.id}><a href={r.url}>{r.work} · {r.locator}</a><br/>{r.note}</p>)}
        <p className="credit">Original analysis and bibliographic links · AI self-review. A commentary link may cover several verses. References to later compilers do not count as additional eyewitnesses.</p>
        <code>{reassessment.revision}</code>
      </details>
    </section>
    <Scale state={open?{label:"Neither argument resolves the whole question.",direction:"balanced"}:{label:"Lower pan · the better supported reading. The tilt does not measure certainty.",direction:"left"}}/>

    {parent && <p className="credit">Read <Link href={"/quran/?ref="+parent.verse}>{parent.verse}</Link> alongside this verse. The other records give context for <Link href={"/mizan/"+parent.id+"/"}>{parent.name}</Link>. They may not discuss {study.surah}:{study.ayah} directly.</p>}
    <dl className={open?"outcome open":"outcome"}>
      <div><dt>{open?"Argument A":"Winner"}</dt><dd>{winner}</dd></div>
      <div><dt>{open?"Argument B":"Loser"}</dt><dd>{loser}</dd></div>
    </dl>
    {decision.expansion && !open && <div className="decision-text"><h3>Evidence for this reading</h3><p>{why}</p></div>}
    <details className="evidence-review" id={study.id+"-criteria"} tabIndex={-1}>
      <summary><strong>{assessment.confidence} confidence</strong><span>Weigh the five criteria</span></summary>
      <dl>
        {[
          ["Quranic evidence",assessment.quran],
          ["Hadith authenticity",assessment.reports],
          ["Independent corroboration",assessment.independence],
          ["Historical consistency",assessment.history],
          ["Logical strength",assessment.logic],
        ].map(([label,note])=><div key={label}><dt>{label}</dt><dd>{note}</dd></div>)}
      </dl>
      <Link href="/methodology/#confidence">How to read confidence</Link>
    </details>
    {review ? <>
      {!open && <><p className="position-note">{review.alignment}</p>
      <div className="decision-intro"><p>{finding}</p></div></>}
      <section className="comparison-panel" aria-label="Three tests for both arguments">
        <h3>1. What each source says</h3>
        <div className="two-readings">
          <section><h4>Sunni evidence</h4><p>{review.sunni}</p></section>
          <section><h4>Twelver Shia evidence</h4><p>{review.shia}</p></section>
        </div>
        <div className="decision-text">
          <h3>2. What the evidence shows together</h3><p>{open?reassessment.reason:why}</p>
          <h3>3. Does the same reasoning work both ways?</h3><p>{open?test:review.consistency}</p>
        </div>
        <nav className="comparison-links" aria-label="Follow the evidence">
          {review.links.map(id=>{
            const topic=topics.find(t=>t.id===id);
            return topic && <Link key={id} prefetch={false} href={"/mizan/"+id+"/"}>
              {id.startsWith("context-") ? "Quran "+topic.verse : topic.name} →</Link>;
          })}
        </nav>
      </section>
    </> : decision.expansion ? <ExpandedComparison entry={decision.expansion}/> : <TafsirComparison study={study}/>}
    <div className="decision-text">
      {!review && !decision.expansion && <><h3>Why this argument wins</h3><p>{why}</p></>}
      <h3>Strongest objection</h3><p>{objection}</p>
      {!(open&&review)&&<><h3>What could change the verdict</h3><p>{test}</p></>}
    </div>
    {open && <details className="earlier-finding"><summary>Previous assessment · superseded</summary>
      <p className="position-note">{review?.alignment??winner}</p><p>{why}</p>{review&&<p>{review.consistency}</p>}
      <p>The new assessment leaves this comparison open. The two arguments retain their original order.</p>
    </details>}
    <h3>Check the evidence</h3>
    {review && <p className="credit">The source labels identify where each account appears. Both traditions can support the same argument.</p>}
    <ul className="proof-list">
      <li><span>Quran</span><Link href={"/quran/?ref="+study.surah+":"+study.ayah}>Read {study.surah}:{study.ayah} in Arabic and English</Link></li>
      {records.filter(ref=>!parent || ![ "ibn-"+study.id,"nur-"+study.id ].includes(ref.id)).map(ref => <li key={ref.id}>
        <span>{ref.tradition}</span>
        <a href={ref.url}>{ref.work} · {ref.locator}</a>
      </li>)}
    </ul>
    </>}
    <p className="credit">{review || decision.expansion ? "OpenAI Codex · GPT-6" : "OpenAI Codex"} · {study.edition?.issued} · AI self-review · <Link href="/methodology/#scale-guide">How verdicts work</Link></p>
  </section>;
}

export function Scale({ state }: {state: {label:string;direction:string}}) {
  return <figure className="balance">
    <EvidenceBalance direction={state.direction==="left"?"left":state.direction==="right"?"right":"balanced"}/>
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
  const ids = scoped ? hash.split("~").slice(1) : [];
  const choices = ids.map(id => sections.find(item => item.id === id));
  const valid = ids.length <= 2 && new Set(ids).size === ids.length && choices.every(Boolean);
  const selected = valid ? choices[0] : undefined;
  const other = valid ? choices[1] : undefined;
  const rows = scoped ? d.witnesses.filter(w =>
    selected?.entry.sources.includes(w.id) || other?.entry.sources.includes(w.id)) : d.witnesses;
  const shared = selected && other && rows.some(w =>
    selected.entry.sources.includes(w.id) && other.entry.sources.includes(w.id));
  function options(exclude?: string) {
    return [true,false].map(comparison => <optgroup key={String(comparison)} label={comparison ? "Mizan · Arguments" : "Turath · Transmission"}>
      {sections.filter(item => item.comparison === comparison).map(item =>
        <option key={item.id} value={item.id} disabled={item.id===exclude}>{item.entry.heading}</option>)}
    </optgroup>);
  }
  return <section className="assessment" id={study.id+"-matrix"} tabIndex={-1}>
    <div className="assessment-head">
      <div><p className="eyebrow">Proposition examined</p><h3>{d.proposition}</h3>
        <p>{study.method} · Unratified</p>
        <p>The level beam indicates no directional rating. The analysis evaluates the proposition without ranking traditions.</p></div>
      <Scale state={scaleState("pending", "pending_review")}/>
    </div>
    <div className="study-links"><a href={"#"+study.id+"-positions"}>Named readings</a><a href={"#"+study.id+"-evidence"}>Evidence matrix</a>
      <Link href={"/turath/#"+study.id+"-account"}>Transmission and dates</Link>
      <Link href="/methodology/#scale-guide">Scale labels and review</Link></div>
    <div className="objections"><div><h4>Objection</h4><p>{d.objection}</p></div>
      <div><h4>What would clarify it?</h4><p>{d.test}</p></div></div>
    <section className="matrix" id={scoped ? hash : matrixId} tabIndex={-1}>
      <h3>Evidence matrix</h3>
      <div className="matrix-controls">
        <label className="matrix-filter">Sources cited in
          <select value={selected?.id ?? ""} onChange={event => {
            const id = event.target.value;
            window.location.hash = matrixId + (id ? "~"+id+(other ? "~"+other.id : "") : "");
          }}>
            <option value="">Entire study</option>
            {options(other?.id)}
          </select>
        </label>
        {selected && <label className="matrix-filter">Compare citations with
          <select value={other?.id ?? ""} onChange={event => {
            const id = event.target.value;
            window.location.hash = matrixId+"~"+selected.id+(id ? "~"+id : "");
          }}>
            <option value="">One passage only</option>
            {options(selected.id)}
          </select>
        </label>}
      </div>
      {!scoped && sections.length>1 && <a href={"#"+matrixId+"~"+sections[0].id+"~"+sections[1].id}>Compare the first two readings</a>}
      <div className={other ? "matrix-pair" : undefined}>
        {[selected,other].map((item,i) => item && <div className="matrix-excerpt" key={item.id}>
          <h4>{other && (i ? "B · " : "A · ")}{item.entry.heading}</h4>
          <p>{item.entry.body}</p>
          {item.comparison ? <a href={"#"+item.id}>Read in Mizan</a>
            : <Link href={"/turath/#"+item.id}>Read in Turath</Link>}
        </div>)}
      </div>
      {other && <p>{shared ? "Both passages cite at least one of the same records." : "These passages share no catalogue record."} The labels A and B describe citations in the two passages only. Different records can share a transmission route.</p>}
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
          <div>{selected && other && <p className="eyebrow">{selected.entry.sources.includes(w.id)
            ? other.entry.sources.includes(w.id) ? "Cited in both" : "Cited in A only"
            : "Cited in B only"}</p>}
            <strong>{({supports:"Supports", challenges:"Challenges", context:"Contextual", mentions:"Mentions"})[w.relation]}</strong>
            <p>{w.reason}</p></div>
          <Link href={"/turath/#"+study.id+"-"+w.id}>Inspect record</Link>
        </li>;
      })}</ul>
    </section>
    <p className="muted">Twelver Shia editorial perspective. Independent reviews, representation and formal dissent are unrecorded. These readings carry no joint endorsement.</p>
    <ClassificationKey mizan/>
  </section>;
}
