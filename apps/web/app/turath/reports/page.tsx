import Link from "next/link";
import {findReports,reports,hasGradingAttribution,hasArabicPassage} from "../../../lib/report-directory";
import {gradeKinds} from "../../../lib/report-grading-evidence";
import {reportPath} from "../../../lib/report-path";
import {readings} from "../../../lib/report-notes";
import {transmissionAudits} from "../../../lib/report-transmission-audits";
import {topics} from "../../../lib/topics";
import "./reports.css";

export const metadata={title:"Hadith and transmission routes · Turāth"};
const path="/turath/reports/";
type Params=Record<string,string|string[]|undefined>;
export default async function ReportIndex({searchParams}:{searchParams:Promise<Params>}){
  const params=await searchParams;
  function value(name:string){
    const v=params[name];
    return typeof v==="string"?v.trim().slice(0,100):"";
  }
  const query=value("q"), tradition=value("tradition"), level=value("level");
  const study=topics.find(t=>t.id===value("study"));
  const results=findReports(query,tradition,study?.id??"",level);
  const size=12;
  const total=Math.ceil(results.length/size);
  const number=/^[1-9]\d{0,4}$/.test(value("page"))?Math.min(Number(value("page")),total||1):1;
  const offset=(number-1)*size;
  const readingCount=new Set([...readings.keys(),...transmissionAudits.keys()]).size;
  const routeCount=reports.filter(r=>r.routes.length>0).length;
  const passageCount=reports.filter(hasArabicPassage).length;
  const routeGapCount=reports.filter(r=>!r.routes.length&&r.routeGapReview).length;
  const gradeCount=reports.filter(hasGradingAttribution).length;
  const gradeBreakdown=Object.entries(gradeKinds).map(([key,label])=>({key,label,count:reports.filter(r=>r.grading===key).length}));
  const namedCount=reports.filter(r=>r.grading==="named-grade").length;
  function address(n:number,material=level){
    const q=new URLSearchParams();
    if(query)q.set("q",query);
    if(study)q.set("study",study.id);
    if(tradition)q.set("tradition",tradition);
    if(material)q.set("level",material);
    if(n>1)q.set("page",String(n));
    return path+(q.size?"?"+q:"")+"#reports-found";
  }
  const pager=total>1&&<nav className="report-pages" aria-label="Report pages">
    {number>1?<Link rel="prev" href={address(number-1)}>← Previous</Link>:<span/>}
    <span>Page {number} of {total}</span>
    {number<total?<Link rel="next" href={address(number+1)}>Next →</Link>:<span/>}
  </nav>;
  return <article className="rr report-library" id="report-search">
    <nav><Link href="/turath/">← Turāth</Link><Link href="/turath/dossiers/">Evidence dossiers</Link><Link href="/turath/hadith/">Search external libraries</Link><Link href="/turath/witnesses/">Compare accounts</Link></nav>
    <header><p className="rr-tag">Turāth · <span lang="ar" dir="rtl">الحديث والإسناد</span></p>
      <h1>{study?study.name:"Hadith and transmission"}</h1>
      <p>{study?"Report links for Quran "+study.verse+". The role of each source depends on the question being asked.":
        reports.length+" source locations from Sunni and Twelver works. Start with the "+readingCount+" close readings or find a report by narrator, study or reference."}</p>
      {study&&<Link href={"/mizan/"+study.id+"/"}>Return to the study →</Link>}
    </header>
    <section className="rr-audit" aria-label="Evidence coverage">
      <h2>How the index is weighted</h2>
      <p>These counts describe documentation in this index. A route, passage check or named grade is evidence about the record’s documentation, not a conclusion about authenticity.</p>
      <ul>
       <li><strong>{readingCount}</strong> close readings with a finding and limitation</li>
       <li><strong>{routeCount}</strong> of {reports.length} records show at least one selected transmission route</li>
       <li><strong>{routeGapCount}</strong> of {reports.length-routeCount} records without mapped routes have individual provenance reviews (not added chains)</li>
       <li><strong>{passageCount}</strong> records include an Arabic passage check</li>
       <li><strong>{namedCount}</strong> records have a named individual evaluation (including adverse or qualified evaluations)</li>
      </ul>
      <h3>Grading provenance</h3>
      <p>Each record appears in one category. Collection inclusion, a description of a missing chain link, an assessment of one narrator and non-selection are not individual grades.</p>
      <nav aria-label="Grading provenance">
        {gradeBreakdown.map(({key,label,count})=><Link key={key} href={address(1,key)}>{count} · {label}</Link>)}
        <Link href={address(1,"without-individual-grade")}>{reports.length-namedCount} without named individual evaluation</Link>
      </nav>
      <h3>Documentation gaps</h3>
      <p>These totals cover the whole index. The links preserve your current search, tradition and study filters. Absence of documentation is not a weak grade.</p>
      <nav aria-label="Documentation gaps">
        <Link href={address(1,"missing-chains")}>{reports.length-routeCount} without mapped routes</Link>
        <Link href={address(1,"missing-passages")}>{reports.length-passageCount} without Arabic passage checks</Link>
        <Link href={address(1,"missing-grades")}>{reports.length-gradeCount} without grade, chain-status or collection attribution</Link>
      </nav>
    </section>
    <form action={path} role="search" key={JSON.stringify([query,tradition,level,study?.id])}>
      {study&&<input type="hidden" name="study" value={study.id}/>}
      <label>Search reports<input type="search" name="q" dir="auto" maxLength={100} placeholder="3:61, Saʿd, الكساء, Muslim 1823" defaultValue={query}/></label>
      <label>Tradition<select name="tradition" defaultValue={tradition}>
        <option value="">Both traditions</option><option>Sunni</option><option>Twelver Shia</option></select></label>
      <label>Material<select name="level" defaultValue={level}><option value="">All records</option>
        <option value="notes">Close readings</option><option value="passages">Arabic passage checks</option><option value="chains">With chains</option><option value="missing-chains">Without mapped routes</option><option value="missing-passages">Without Arabic passage checks</option><option value="missing-grades">Without grade, chain-status or collection attribution</option><option value="without-individual-grade">Without named individual evaluation</option>{gradeBreakdown.map(({key,label})=><option key={key} value={key}>{label}</option>)}</select></label>
      <button type="submit">Search</button>
    </form>
    <nav aria-label="Browse reports"><Link href={path}>Clear filters</Link>
      {[["2:124","Divine appointment"],["3:61","Mubāhalah"],["Ghadir","Ghadir"],["33:33","Purification"],["Succession","Succession"],["4:58","Trust and succession"],["42:23","Mawaddah and the household"]].map(([v,label])=>
        <Link key={v} href={path+"?q="+encodeURIComponent(v)}>{label}</Link>)}</nav>
    <h2 id="reports-found" tabIndex={-1}>{total>1?(offset+1)+"–"+Math.min(offset+size,results.length)+" of ":""}{results.length} {results.length===1?"record":"records"}</h2>
    {pager}
    {!results.length&&<p>{level==="missing-passages"&&passageCount===reports.length?"Every record in the current index has an Arabic passage check. This does not establish an authenticated transmission or independently verified edition.":"Try a shorter name or clear the filters to search all works."}</p>}
    <div className="rr-list">{results.slice(offset,offset+size).map(r=>
      <Link key={r.id} prefetch={false} href={reportPath(r.id)}>
        <span className="rr-tag">{r.tradition} · {r.reading||r.audit?"Close reading":r.passage?.kind??"Source record"}</span>
        <strong>{r.audit?.title??r.reading?.title??r.work}</strong>
        <span>{r.reading||r.audit?r.label:r.locator}</span>
        <small>{gradeKinds[r.grading]}</small>
        {r.routeGapReview&&<small>Route provenance reviewed · {r.routeGapReview.kind}</small>}
        <small>{r.routes.length?"Transmission route available · ":""}{study?r.links.find(l=>l.topic.id===study.id)?.role:r.links.length+" study "+(r.links.length===1?"link":"links")}</small>
      </Link>)}</div>
    {pager}
    {total>1&&<a className="back-search" href="#report-search">↑ Change filters</a>}
    <p className="rr-fine">Baseline bibliography 27 December 2026; supplementary audits are dated individually. Links include themed reading suggestions. A shared topic does not establish a shared wording or an independent witness.</p>
  </article>;
}
