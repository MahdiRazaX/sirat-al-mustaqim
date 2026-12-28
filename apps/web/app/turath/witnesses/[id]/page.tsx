import Link from "next/link";
import {connection} from "next/server";
import {notFound} from "next/navigation";
import {availableComparisons,choosePair,questions,type Passage} from "../../../../lib/witnesses";
import {witnessIndex,witnessPath} from "../../../../lib/witness-path";
import {readerURL} from "../../../../lib/quran-reference";
import {reportPath} from "../../../../lib/report-path";
import {dossierPath} from "../../../../lib/foundations";
import "../../reports/reports.css";
import "../witnesses.css";

type Props={params:Promise<{id:string}>;searchParams:Promise<Record<string,string|string[]|undefined>>};
const verse=(ref:string)=>{const [s,a]=ref.split(":").map(Number);return readerURL(s,a);};
export async function generateMetadata({params}:Props){
  const {id}=await params;
  return {title:(questions.find(c=>c.id===id)?.title??"Compare accounts")+" · Turāth",robots:{index:false}};
}
function optionLabel(p:Passage){
  const work=p.work.split(" · ").pop();
  const locator=p.at.replace("Introduction · ","");
  if(/^[1-9]:[0-9]/.test(locator)){
    const author=p.work.split(" · ")[0];
    return author+" · "+locator;
  }
  return work+" · "+locator.split(" · ")[0];
}

function Source({p,shared}:{p:Passage;shared:Set<string>}){
  return <section className="wit-source" data-source={p.id}>
    <div><small>{p.tradition}</small><h3>{p.work}</h3><b>{p.at}</b></div>
    <div><p>{p.detail}</p>{p.id==="love"&&<p><bdi dir="rtl" lang="ar">خيثم</bdi> in Kāmil 11 · <bdi dir="rtl" lang="ar">خثيم</bdi> in Ibn Mājah 144</p>}</div>
    <div className="wit-chain">{p.via.length?<><strong>Selected transmission</strong>
      <ol>{p.via.map((name,i)=><li key={i}>{shared.has(name)?<mark>{name} · shared</mark>:name}</li>)}</ol></>:
      <p>No chain traced for this section.</p>}</div>
    <div><strong>Source assessment</strong><p>{p.grade}</p></div>
    <div><small>{p.edition}</small>
      <p>Find in Arabic <bdi dir="rtl" lang="ar">{p.term}</bdi></p>
      <nav><a href={p.url}>Open edition ↗</a>{p.record&&<Link href={reportPath(p.record)}>Report notes</Link>}</nav>
    </div>
  </section>;
}

export default async function Compare({params,searchParams}:Props){
  await connection();
  const {id}=await params;
  if(!questions.some(row=>row.id===id))notFound();
  const all=await availableComparisons();
  const data=all.find(r=>r.card.id===id);
  if(!data)return <article className="rr wit"><Link href={witnessIndex}>← Compare accounts</Link>
    <h1>Comparison withheld</h1><p>The edition, sources or cumulative review need a fresh check.</p>
    <Link href={dossierPath(id)}>Check the dossier →</Link></article>;
  const {card,group,note,passages,commentary,setAside,retained}=data;
  const test=card.recheck;
  const {a,b}=await searchParams;
  const {first,second,shared,adjusted}=choosePair(passages,a,b);
  const path=witnessPath(id);
  const pair=(x:string,y:string)=>path+"?"+new URLSearchParams({a:x,b:y})+"#compare";
  const others=passages.filter(p=>p!==first&&p!==second);
  const similar=all.filter(row=>row.card.id!==id&&row.card.refs.some(key=>card.refs.includes(key)));
  const related=similar.length?similar:all.filter(row=>row.group===group&&row.card.id!==id).slice(0,2);
  return <article className="rr wit">
    <nav aria-label="Study navigation"><Link href={witnessIndex}>← Compare accounts</Link><Link href={dossierPath(id)}>Evidence dossier</Link><Link href={"/mizan/"+id+"/"}>Mīzān</Link></nav>
    <header>
      <p className="rr-tag">Turāth · {group} · AI comparison</p>
      <h1>{card.title}</h1>
      <p>{card.context}</p>
      <nav><Link href={verse(card.verse)}>Read Quran {card.verse}</Link>
        {id==="context-2-30"&&<><Link href={verse("2:124")}>2:124</Link><Link href={verse("38:26")}>38:26</Link></>}
        {id==="mubahilah"&&<Link href="/dalalah/compare/">Explore <bdi dir="rtl" lang="ar">أنفسنا</bdi></Link>}
        <a href="#compare">Compare {passages.length} passages ↓</a><a href="#effect">Finding ↓</a>
        {test&&<a href="#test">Test the evidence ↓</a>}
      </nav>
    </header>
    {commentary.length>0&&<details className="wit-tafsir">
      <summary>How two commentaries read {card.verse}</summary>
      <div className="rr-pair">{commentary.map((t,i)=><section key={t.title} data-source-id={(i===0?"ibn-":"nur-")+id}><p>{t.note}</p><a href={t.url}>{t.title} · {card.verse} ↗</a></section>)}</div>
    </details>}
    <section id="compare">
      <h2>Where the accounts meet</h2>
      <p>{card.relation}</p>
      {card.episode&&<p className="wit-episode"><b>Al-Amālī · 29/1/30/1</b> · {card.episode.split(/([\u0600-\u06ff]+)/u).map((part,i)=>/[\u0600-\u06ff]/u.test(part)?<bdi dir="rtl" lang="ar" key={i}>{part}</bdi>:part)} <a href={passages.find(p=>p.id==="assembly")?.url}>Read the episode ↗</a></p>}
      <form action={path+"#compare"} key={first.id+":"+second.id}>
        {([first,second] as const).map((source,i)=><label key={source.id}>Source {i+1}
          <select name={i?"b":"a"} defaultValue={source.id}>
            {passages.map(p=><option key={p.id} value={p.id}>{optionLabel(p)}</option>)}
          </select></label>)}
        <button type="submit">Compare</button>
      </form>
      {adjusted&&<p role="status">Choose two different sources from this question. An available pair is shown.</p>}
      <div className="wit-summary" data-shared={shared.size}>
        <strong>{shared.size?"Names in both paths · "+[...shared].join(", "):
          (!first.via.length||!second.via.length)?"At least one path is incomplete.":"No matching name in these selected segments."}</strong>
        <p>Read from later transmitter to earlier source. Shared names alone cannot prove dependence. Different names cannot prove independence.</p>
        <nav><Link href={pair(first.id,second.id)}>Link to this pair</Link><a href="#effect">What follows ↓</a></nav>
      </div>
      <div className="wit-pair">{[first,second].map(p=><Source key={p.id} p={p} shared={shared}/>)}</div>
      {others.length>0&&<div className="wit-others"><h3>Other passages in this comparison</h3>
        {others.map(p=><div key={p.id}><b>{p.work} · {p.at}</b>
          <nav><Link prefetch={false} href={pair(first.id,p.id)}>Compare with source 1</Link><Link prefetch={false} href={pair(p.id,second.id)}>Compare with source 2</Link><a href={p.url}>Edition ↗</a></nav>
        </div>)}</div>}
    </section>
    <section className="wit-effect" id="effect">
      <p className="rr-tag">AI analysis · All {passages.length} passages</p>
      <h2>What the evidence supports</h2><p>{card.result}</p>
      <h3>Strongest objection</h3><p>{card.challenge}</p>
      <h3>What could change the conclusion?</h3><p>{card.test}</p>
      {test&&<section id="test" className="wit-test">
        <p className="rr-tag">Test the evidence · AI analysis</p>
        <h3>{test.label}</h3>
        <p>{test.why}</p>
        <p><strong>Set aside for this test</strong></p>
        <ul>{setAside.map(p=><li key={p.id}><a href={p.url}>{optionLabel(p)} ↗</a></li>)}</ul>
        <details>
          <summary>What still holds?</summary>
          <p><strong>{test.outcome}</strong> · {test.remaining}</p>
          <p>Read the remaining passages alongside Quran {card.verse}</p>
          <ul>{retained.map(p=><li key={p.id}><a href={p.url}>{optionLabel(p)} ↗</a></li>)}</ul>
          {retained.length>=2&&<Link prefetch={false} href={pair(retained[0].id,retained[1].id)}>Compare two remaining passages ↑</Link>}
        </details>
        <nav><a href="#effect">Full finding ↑</a><Link href={witnessIndex+"?view=tests#browse"}>All evidence tests →</Link></nav>
        <p className="rr-fine">This exercise leaves the published Mīzān assessment unchanged. It uses the same exclusions whichever pair you select.</p>
      </section>}
      <details><summary>Existing Mīzān review · {note.status}</summary>
        <p>{note.reason}</p><p>The comparison adds context. Selecting a pair leaves the review and evidence filters unchanged.</p>
      </details>
      <nav><Link href={dossierPath(id)+"#review"}>Review the evidence →</Link><Link href={"/mizan/"+id+"/"}>Test the arguments →</Link></nav>
    </section>
    {related.length>0&&<section><h2>{similar.length?"Where these passages recur":"Read next"}</h2>
      <nav>{related.map(({card:c})=><Link key={c.id} prefetch={false} href={witnessPath(c.id)}>{c.title}</Link>)}</nav>
    </section>}
    {group==="Karbala"&&<nav><Link href="/people/husayn/">Imam al-Ḥusayn (peace be upon him)</Link><Link href="/turath/stories/karbala/">Karbala narrative</Link><Link href="/timeline/">Timeline</Link></nav>}
    <p className="rr-fine">AI comparison {test?"v2":"v1"} · Original analysis and self-review by OpenAI Codex · 27 December 2026 · Twelver Shia perspective with Sunni comparison. Names follow selected digital readings. Grades are attributed. No print collation, independent authentication or human endorsement is claimed.</p>
  </article>;
}
