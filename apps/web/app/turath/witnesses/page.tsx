import Link from "next/link";
import {connection} from "next/server";
import {availableComparisons,groups,matchesQuery,questions} from "../../../lib/witnesses";
import {witnessIndex,witnessPath} from "../../../lib/witness-path";
import "../reports/reports.css";
import "./witnesses.css";

export const metadata={title:"Compare accounts · Turāth",robots:{index:false}};
type Query=Record<string,string|string[]|undefined>;

export default async function Witnesses({searchParams}:{searchParams:Promise<Query>}){
  await connection();
  const params=await searchParams;
  const q=typeof params.q==="string"?params.q.trim().slice(0,96):"";
  const group=params.view==="tests"?"":groups.find(g=>g===params.group)??"";
  const available=await availableComparisons();
  const tests=params.view==="tests";
  const matches=available.filter(row=>matchesQuery(row,q));
  const pool=tests?matches.filter(r=>r.card.recheck):matches;
  const rows=pool.filter(r=>!group||group===r.group);
  const locations=new Set(available.flatMap(x=>x.passages.map(p=>p.url)));
  const path=(g:string,focused=tests)=>witnessIndex+"?"+new URLSearchParams({...(focused&&{view:"tests"}),...(g&&{group:g}),...(q&&{q})})+"#browse";
  return <article className="rr wit">
    <nav aria-label="Research tools"><Link href="/turath/">← Turāth</Link><Link href="/turath/reports/">Report directory</Link><Link href="/mizan/review/">Mīzān review</Link></nav>
    <header className="wit-lead">
      <div><p className="rr-tag">Turāth · <bdi dir="rtl" lang="ar">مقارنة الروايات</bdi></p>
        <h1>{tests?"Test the evidence":"Compare accounts"}</h1>
        {tests?<p>Set aside a disputed account or a shared route. See which claims about appointment and succession still hold and which need more evidence.</p>:
        <p>Two books can lead back to one witness. Compare the wording, trace the names and see what each account adds to the argument.</p>}
        <small>{tests?available.filter(r=>r.card.recheck).length+" evidence tests · ":""}{available.length} comparisons · {locations.size} linked source pages</small>
      </div>
      <nav aria-label="Start with a question">{tests?<><Link href={witnessIndex}>Browse all comparisons →</Link>
        <Link href="/mizan/review/">Read the existing Mīzān reviews →</Link></>:<>
        <Link href={witnessIndex+"?view=tests"}>Test the evidence · Appointment and succession →</Link>
        {["kufa-court","mubahilah","ghadir-khumm"].map((id,i)=>
        available.some(r=>r.card.id===id)&&<Link key={id} href={witnessPath(id)}>{["Kufa · One witness in three books","Mubāhalah · Who are ‘ourselves’?","Ghadīr · What does mawlā mean?"][i]} <span aria-hidden="true">→</span></Link>)}</>}</nav>
    </header>
    {available.length<questions.length&&<p role="status">{questions.length-available.length} comparisons withheld pending matching studies and source checks.</p>}
    <section id="browse" aria-label="Find a comparison">
      <form role="search" action={witnessIndex+"#browse"} key={q+group+tests}>
        {tests&&<input type="hidden" name="view" value="tests"/>}
        {group&&<input type="hidden" name="group" value={group}/>}
        <label>Search by verse, narrator or source<input type="search" name="q" dir="auto" defaultValue={q} maxLength={96} placeholder="3:61, Yaʿlā, 3775, زهير…"/></label>
        <button type="submit">Search</button>
      </form>
      <nav className="wit-filter" aria-label="Subjects">{!tests&&["",...groups].map(g=>
        <Link key={g} prefetch={false} aria-current={group===g?"page":undefined} href={path(g)}>
          {g||"All"} <span>{pool.filter(r=>!g||r.group===g).length}</span></Link>)}
        {tests&&<Link href={path("",false)}>Show all comparisons</Link>}
        {(q||group)&&<Link href={witnessIndex+(tests?"?view=tests":"")+"#browse"}>Clear filters</Link>}
      </nav>
      {!rows.length&&<p role="status">No available comparisons match. Try a shorter name or clear the filters.</p>}
      {groups.map(g=>{
        const list=rows.filter(r=>r.group===g);
        if(!list.length)return null;
        return <section key={g}><h2>{tests?"Evidence tests · "+list.length:g}</h2>
          {tests&&<p>Choose a question and open “What still holds?” to see the result. Each test examines one claim and leaves the published review unchanged.</p>}<div className="wit-list">
          {list.map(({card,passages,note})=><Link key={card.id} href={witnessPath(card.id)+(tests?"#test":"")} prefetch={false} data-comparison={card.id}>
            <small>Quran {card.verse} · {passages.length} passages</small>
            <strong>{card.title}</strong><span>{tests?card.recheck?.label:"Mīzān · "+note.status} <span aria-hidden="true">→</span></span>
          </Link>)}
        </div></section>;
      })}
    </section>
    <details><summary>How these comparisons work</summary>
      <p>Each question connects to an existing Mīzān review. Upheld, Narrowed and Open describe that review. A passage can serve more than one question. Counts describe reading material only.</p>
      <p>We compare named segments in the linked digital editions. A shared narrator may pass on different stories. A missing name or different spelling cannot establish independence. A catalogue’s tradition describes the work, without assigning a school to each speaker.</p>
      <p>Read the linked editions for the full Arabic. The summaries are original analysis. Print collation, full narrator assessment and independent scholarly review remain open.</p>
    </details>
    <p className="rr-fine">AI comparison v2 · Original analysis and self-review by OpenAI Codex · 27 December 2026 · Twelver Shia editorial perspective with Sunni comparison.</p>
  </article>;
}
