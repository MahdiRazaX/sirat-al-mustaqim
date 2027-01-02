import {kamilMatchFromUrl} from "../../../../lib/edition-matches";
import {citedBy} from "../../../../lib/collection-index";
import {ReadingLinks} from "../../../../components/reading-links";
import comparisonsIndex from "../../../../lib/witnesses.json";
import {witnessPath} from "../../../../lib/witness-path";
import Link from "next/link";
import {notFound} from "next/navigation";
import {byId,reports,hasArabicPassage,hasGradingAttribution,type ReportPage} from "../../../../lib/report-directory";
import {gradeKinds} from "../../../../lib/report-grading-evidence";
import {reportPath} from "../../../../lib/report-path";
import {biographyPath} from "../../../../lib/people-directory";
import {readerURL} from "../../../../lib/quran-reference";
import "../reports.css";

type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return reports.map(({id})=>({id}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){
  const r=byId.get((await params).id);
  if(!r)notFound();
  return {title:(r.audit?.title??r.reading?.title??r.label)+" · Turāth",alternates:{canonical:reportPath(r.id)}};
}
function Chain({row,marks}:{row:ReportPage;marks:string[]}){
  return <div className="rr-routes">{row.routes.map((route,i)=>
    <ol key={i} aria-label={"Selected route "+(i+1)}>{route.map((name,j)=>
      <li key={j}>{marks.includes(name)?<mark>{name} · shared</mark>:name}</li>)}</ol>)}</div>;
}
export default async function Report({params}:Props){
  const r=byId.get((await params).id);
  if(!r)notFound();
  const note=r.audit??r.reading;
  const kamil=kamilMatchFromUrl(r.url);
  const comparisons=comparisonsIndex.cards.filter(c=>comparisonsIndex.sources.some(p=>p.record===r.id&&c.refs.includes(p.id)));
  const marks=note?.shared??[];
  const parallel=(note?.parallels??[]).map(k=>byId.get(k)!);
  return <article className="rr">
    <nav><Link href="/turath/reports/">← All reports</Link><Link href="/turath/hadith/">Hadith search</Link></nav>
    <header>
      <p className="rr-tag">{r.tradition} · {note?note.focus:r.passage?.kind??"Source record"}</p>
      <h1>{note?.title??r.work}</h1><p>{r.label}</p>
      <nav><a href={r.url}>Open source edition ↗</a>
        {r.url.startsWith("https://thaqalayn.com/hadith/")&&<a href={r.url.replace("/hadith/","/ar/hadith/")}>Arabic edition ↗</a>}</nav>
      <small>{r.edition}</small>
      {kamil&&<nav aria-label="Edition comparison"><Link href={"/turath/library/?q="+kamil.pointer}>Compare the printed Arabic locator →</Link></nav>}
    </header>
    {comparisons.length>0&&<details><summary>Compare accounts · {comparisons.length} {comparisons.length===1?"question":"questions"}</summary>
      <nav>{comparisons.map(card=><Link key={card.id} href={witnessPath(card.id)} prefetch={false}>{card.title}</Link>)}</nav>
    </details>}
    {(r.audit?.arabicLocator||r.passage)&&<p>Find in Arabic · <bdi lang="ar" dir="rtl">{r.audit?.arabicLocator??r.passage?.term}</bdi> · {r.audit?.arabicLocator?"Dated passage check":r.passage?.kind}</p>}
    {note?<div className="rr-pair"><section><h2>What it supports</h2><p>{note.finding}</p></section>
      <section><h2>Where the argument stops</h2><p>{note.limit}</p></section></div>:
      <p>{r.passage?.summary||r.note||"This record locates the source. A close reading of this passage has yet to be added here."}</p>}
    {r.arabicCheck&&<section aria-label="Arabic wording check" id="arabic-check">
      <h2>Arabic wording check</h2><p>Find in Arabic · <bdi lang="ar" dir="rtl">{r.arabicCheck.locator}</bdi></p>
      <p>{r.arabicCheck.finding}</p><nav><a href={r.arabicCheck.source}>Checked source edition ↗</a>
        {r.arabicCheck.alternate&&<a href={r.arabicCheck.alternate.url}>{r.arabicCheck.alternate.label} ↗</a>}</nav>
      <p className="rr-fine">Original AI comparison · {r.arabicCheck.checked} · Digital wording only; individual grades and edition witnesses remain distinct.</p>
    </section>}
    <section><h2>Transmission</h2>
      {r.routes.length?<><p>Selected links run from later transmitters toward the attributed speaker or witness. Highlighted names identify overlap within the displayed routes or with a comparison below.</p>
        <Chain row={r} marks={marks}/></>:<p>No chain has been mapped for this record. Its independence remains unassessed here.</p>}
      {r.routeGapReview&&<section aria-label="Route provenance review" id="route-provenance-review">
        <h3>Route provenance review</h3>
        <p><b>{r.routeGapReview.kind}</b> · No selected route added</p>
        <p>{r.routeGapReview.finding}</p>
        <h4>Limits and missing evidence</h4>
        <p>{r.routeGapReview.limit}</p>
        <ul>{r.routeGapReview.sources.map(source=><li key={source.url}><a href={source.url}>{source.label} ↗</a></li>)}</ul>
        <p className="rr-fine">Original AI analysis · {r.routeGapReview.checked} · Related witnesses are not a mapped route for this record. No grade or Mizan assessment changed.</p>
      </section>}
      <section aria-label="Grading provenance" id="grading-provenance">
        <h3>Grading and attribution</h3>
        <p><b>{gradeKinds[r.grading]}</b> · {r.grade||"No individual grade recorded here."}</p>
        {r.gradeCheck&&<>
          <p>{r.gradeCheck.limit}</p>
          <nav><a href={r.gradeCheck.url}>{r.gradeCheck.label} ↗</a></nav>
          <p className="rr-fine">Original AI source comparison · {r.gradeCheck.checked} · Attribution to the named evaluator, not an independent authentication. Further print and manuscript collation remains open.</p>
        </>}
        <nav><Link href={"/turath/reports/?level="+r.grading+"#reports-found"}>Other records in this grading category</Link></nav>
      </section>
      {(!r.routes.length||!hasArabicPassage(r)||!hasGradingAttribution(r))&&<nav aria-label="Documentation still to check">
        {!r.routes.length&&<Link href="/turath/reports/?level=missing-chains#reports-found">Other records without mapped routes</Link>}
        {!hasArabicPassage(r)&&<Link href="/turath/reports/?level=missing-passages#reports-found">Other records without Arabic passage checks</Link>}
        {!hasGradingAttribution(r)&&<Link href="/turath/reports/?level=missing-grades#reports-found">Other records without grade, chain-status or collection attribution</Link>}
      </nav>}
    </section>
    {!!parallel.length&&<section><h2>Compare the accounts</h2>
      <p>Compare the wording, speaker and occasion. Unmarked routes may still depend on each other.</p>
      {parallel.map(p=>{
        const overlap=marks.filter(n=>(p.audit??p.reading)?.shared?.includes(n));
        return <details key={p.id}><summary>{p.label}</summary>
          {(p.reading?.finding||p.audit?.finding||p.note)&&<p>{p.audit?.finding??p.reading?.finding??p.note}</p>}
          {!!p.routes.length&&<Chain row={p} marks={overlap}/>}
          <Link href={reportPath(p.id)}>Read this record →</Link></details>;
      })}</section>}
    {r.audit&&<section aria-label="Transmission audit" id="transmission-audit">
      <h2>Quran context and further source checks</h2>
      <p><Link href={"/quran/"+r.audit.context.verse.replace(":","/")+"/#tafsir"}>Quran {r.audit.context.verse} · read commentary →</Link></p><p>{r.audit.context.explanation}</p>
      {!!r.audit.relatedVerses?.length&&<nav aria-label="Other verses in this report">{r.audit.relatedVerses.map(ref=><Link key={ref} href={"/quran/"+ref.replace(":","/")+"/#tafsir"}>Quran {ref} →</Link>)}</nav>}
      {!!r.audit.people?.length&&<nav aria-label="People in this report">{r.audit.people.map(p=><Link key={p.id} href={biographyPath(p.id)}>{p.name}</Link>)}</nav>}
      <ul>{r.audit.sources.map(source=><li key={source.url}><a href={source.url}>{source.label} ↗</a></li>)}</ul>
      <h3>What could change the reading?</h3><p>{r.audit.test}</p>
      <p className="rr-fine">Original AI analysis · {r.audit.checked} · Digital editions only; print, manuscript and biographical chain collation remain open. Independent review pending. Mizan assessment unchanged.</p>
    </section>}
    <ReadingLinks label="Readings that cite this report" items={citedBy.get(r.id)}/>
    <section><h2>Related studies</h2>
      <p>Links include dated supplementary comparisons. A thematic link is a reading suggestion. Dossier comparisons are supplementary. Check each current scale for its evidence.</p>
      {r.links.map(({topic,role})=>{
        const [s,a]=topic.verse.split(":").map(Number);
        return <div key={topic.id} className="rr-study">
          <Link href={"/mizan/"+topic.id+"/"}>{topic.name}</Link>
          <small>{role}</small><Link prefetch={false} href={"/turath/dossiers/"+topic.id+"/"}>Evidence dossier</Link><Link href={readerURL(s,a)}>Quran {topic.verse}</Link></div>;
      })}
    </section>
    <p className="rr-fine">AI research · OpenAI Codex · {r.audit?.checked??"27 December 2026"} · No human endorsement. This record links to its digital edition. Grades apply to the cited version. Some entries are attributed addresses or Companion judgments. The chain display is selective and does not establish authenticity.</p>
  </article>;
}
