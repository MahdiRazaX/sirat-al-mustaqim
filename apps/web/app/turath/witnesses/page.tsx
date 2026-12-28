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
  const group=groups.find(g=>g===params.group)??"";
  const available=await availableComparisons();
  const pool=available.filter(row=>matchesQuery(row,q));
  const rows=pool.filter(r=>!group||group===r.group);
  const locations=new Set(available.flatMap(x=>x.passages.map(p=>p.url)));
  const path=(g:string)=>witnessIndex+"?"+new URLSearchParams({...(g&&{group:g}),...(q&&{q})})+"#browse";
  return <article className="rr wit">
    <nav aria-label="Research tools"><Link href="/turath/">← Turāth</Link><Link href="/turath/reports/">Report directory</Link><Link href="/mizan/review/">Mīzān review</Link></nav>
    <header className="wit-lead">
      <div><p className="rr-tag">Turāth · <bdi dir="rtl" lang="ar">مقارنة الروايات</bdi></p>
        <h1>Compare accounts</h1>
        <p>Two books can lead back to one witness. Compare the wording, trace the names and see what each account adds to the argument.</p>
        <small>{available.length} questions · {locations.size} linked report and history pages</small>
      </div>
      <nav aria-label="Start with a question">{["kufa-court","mubahilah","ghadir-khumm"].map((id,i)=>
        available.some(r=>r.card.id===id)&&<Link key={id} href={witnessPath(id)}>{["Kufa · One witness in three books","Mubāhalah · Who are ‘ourselves’?","Ghadīr · What does mawlā mean?"][i]} <span aria-hidden="true">→</span></Link>)}</nav>
    </header>
    {available.length<questions.length&&<p role="status">{questions.length-available.length} comparisons withheld pending matching studies and source checks.</p>}
    <section id="browse" aria-label="Find a comparison">
      <form role="search" action={witnessIndex+"#browse"} key={q+group}>
        {group&&<input type="hidden" name="group" value={group}/>}
        <label>Search by verse, narrator or source<input type="search" name="q" dir="auto" defaultValue={q} maxLength={96} placeholder="3:61, Yaʿlā, 3775, زهير…"/></label>
        <button type="submit">Search</button>
      </form>
      <nav className="wit-filter" aria-label="Subjects">{["",...groups].map(g=>
        <Link key={g} prefetch={false} aria-current={group===g?"page":undefined} href={path(g)}>
          {g||"All"} <span>{pool.filter(r=>!g||r.group===g).length}</span></Link>)}
        {(q||group)&&<Link href={witnessIndex+"#browse"}>Clear filters</Link>}
      </nav>
      {!rows.length&&<p role="status">No available comparisons match. Try a shorter name or clear the filters.</p>}
      {groups.map(g=>{
        const list=rows.filter(r=>r.group===g);
        if(!list.length)return null;
        return <section key={g}><h2>{g}</h2><div className="wit-list">
          {list.map(({card,passages,note})=><Link key={card.id} href={witnessPath(card.id)} prefetch={false} data-comparison={card.id}>
            <small>Quran {card.verse} · {passages.length} passages</small>
            <strong>{card.title}</strong><span>Mīzān · {note.status} <span aria-hidden="true">→</span></span>
          </Link>)}
        </div></section>;
      })}
    </section>
    <details><summary>How these comparisons work</summary>
      <p>Each question connects to an existing Mīzān review. Upheld, Narrowed and Open describe that review. A passage can serve more than one question. Counts describe reading material only.</p>
      <p>We compare named segments in the linked digital editions. A shared narrator may pass on different stories. A missing name or different spelling cannot establish independence. A catalogue’s tradition describes the work, without assigning a school to each speaker.</p>
      <p>Read the linked editions for the full Arabic. The summaries are original analysis. Print collation, full narrator assessment and independent scholarly review remain open.</p>
    </details>
    <p className="rr-fine">AI comparison v1 · Original analysis and self-review by OpenAI Codex · 27 December 2026 · Twelver Shia editorial perspective with Sunni comparison.</p>
  </article>;
}
