import {kamilEdition,closeReadings} from "../lib/edition-matches";
import Link from "next/link";
import {communityStudies} from "../lib/community";
import {type Guide,type Section,sections,textGuide,guidePath,devotionalURL,destination,sectionOf,findTexts,devotionalReports,researchGuides} from "../lib/turath-paths";
import originalBooks from "../lib/turath-books.json";
import expandedBooks from "../lib/phase2-books.json";
import "../app/fieldwork.css";
import "./turath-collection.css";

const names:Record<string,string>={Dua:"Duas",Ziyarat:"Ziyarat",Weekday:"Days of the week",Sahifa:"Al-Ṣaḥīfah al-Sajjādiyyah"};
const arabic={books:"الكتب",duas:"الأدعية",ziyarat:"الزيارات"};
const hints={books:"al-Ṣadūq, history, 3:61",duas:"Kumayl, mercy, دعاء",ziyarat:"Ashura, Warith, زيارة"};
const lead={
  books:"Read a passage from a Shia work alongside the Quran. Each question takes you to a specific chapter or report.",
  duas:"Read a supplication in Arabic or English, then explore its language alongside the Quran and hadith.",
  ziyarat:"Open the Arabic or English text of a visitation. Compare its language with reports about the visit and the people it honours."
};
const studyById=new Map(communityStudies.map(s=>[s.id,s]));
function GuideCard({entry:e}:{entry:Guide}){
 const report=devotionalReports.includes(e);
 const arabic=kamilEdition(e.locator);
 const edition=arabic??e;
 const pointer=e.locator.match(/^\d+\/\d+\/\d+(?:\/\d+)?(?= · |$)/)?.[0];
 return <article className="tc-card" id={e.id}>
   <div>
    <h3><a href={edition.url}>{e.title} ↗</a></h3>
    <div>{e.author}</div>
    <p className="fw-muted">{edition.edition}</p>
    <p className="tc-location">{report&&!arabic?"Report ":""}{edition.locator}</p>
    {pointer&&e.url.startsWith("https://thaqalayn.com/")&&<Link prefetch={false} href={"/turath/library/?q="+pointer}>View in report index{arabic?" · "+pointer:""}</Link>}
   </div>
   <div><p>{e.description}</p><Link prefetch={false} href={guidePath(e)}>{closeReadings.guides[e.id]?"Compare the passages →":"Read alongside the Quran →"}</Link>
    <details className="tc-related"><summary>Related studies &amp; citation</summary>
    <nav aria-label={"Compare "+e.title} className="tc-links">
     {e.verses.map(ref=><Link key={ref} prefetch={false} href={"/explore/?ref="+ref}>Quran {ref}</Link>)}
     {e.related.map(id=>{const study=studyById.get(id);return study&&<Link key={id} prefetch={false} href={study.href}>{study.name}</Link>})}
    </nav>
    <Link prefetch={false} className="tc-cite" href={"/contribute/?study="+e.related[0]+"&source="+e.id}>Use this citation in a contribution →</Link></details>
   </div>
 </article>;
}
export function Collection({section,query,review}:{section:Section;query?:string|string[];review?:string|string[]}) {
 const q=typeof query==="string"?query.trim().slice(0,100):"";
 const {entries,texts}=findTexts(q);
 const coreBooks=[...originalBooks,...expandedBooks];
 const coreIds=new Set(coreBooks.map(e=>e.id));
 const reviewMode=section==="books"&&(review==="compared"||review==="uncompared")?review:"all";
 const local=entries.filter(e=>sectionOf(e.category)===section&&(reviewMode==="all"||(reviewMode==="compared"?!!closeReadings.guides[e.id]:coreIds.has(e.id)&&!closeReadings.guides[e.id])));
 const guides=local.filter(e=>!devotionalReports.includes(e));
 const reports=local.filter(e=>devotionalReports.includes(e));
 const rows=texts.filter(t=>(t.section==="Ziyarat"?"ziyarat":"duas")===section);
 const groups=Array.from(new Set(rows.map(t=>t.section)));
 const categories=Array.from(new Set(guides.map(g=>g.category)));
 const books=section==="books";
 const here=destination(section);
 const bookGuides=researchGuides.filter(e=>sectionOf(e.category)==="books");
 const comparedBooks=bookGuides.filter(e=>!!closeReadings.guides[e.id]).length;
 const coreCompared=coreBooks.filter(e=>!!closeReadings.guides[e.id]).length;
 const originalCompared=originalBooks.filter(e=>!!closeReadings.guides[e.id]).length;
 const bookSearch=(mode:typeof reviewMode,term=q)=>{const params=new URLSearchParams(); if(term)params.set("q",term); if(mode!=="all")params.set("review",mode); return here+(params.size?"?"+params.toString():"");};
 return <div className="fieldwork tc">
  <nav className="fw-back" aria-label="Turath library"><Link href="/turath/">← Turath</Link>
   {Object.entries(sections).map(([k,label])=><Link key={k} href={destination(k as Section)} aria-current={section===k?"page":undefined}>{label}</Link>)}
   <Link href="/turath/library/">Report index</Link>
  </nav>
  <header className="fw-heading" id="top">
   <div className="fw-label">Turath · Shia library</div>
   <h1>{sections[section]} <span lang="ar" dir="rtl">{arabic[section]}</span></h1>
   <p>{lead[section]}</p>
   {books&&<aside aria-label="Book comparison coverage" className="tc-note"><strong>{originalCompared} of {originalBooks.length} original book guides include a passage comparison.</strong> {coreCompared} of {coreBooks.length} original and expanded book guides; {comparedBooks} of {bookGuides.length} entries in this section including the source shelf and report guides. These are selected passages, not reviews of complete books. <nav className="fw-back" aria-label="Filter book comparisons"><Link href={bookSearch("all")} aria-current={reviewMode==="all"?"page":undefined}>All book guides</Link><Link href={bookSearch("compared")} aria-current={reviewMode==="compared"?"page":undefined}>With passage comparisons</Link><Link href={bookSearch("uncompared")} aria-current={reviewMode==="uncompared"?"page":undefined}>Without passage comparisons · {coreBooks.length-coreCompared}</Link></nav></aside>}
  </header>
  <form className="fw-input" role="search" action={here} key={q}>
   {reviewMode!=="all"&&<input type="hidden" name="review" value={reviewMode}/>}
   <label htmlFor="tc-lookup">Search {sections[section].toLowerCase()} by title, author or theme</label>
   <input id="tc-lookup" type="search" placeholder={hints[section]} dir="auto" name="q" defaultValue={q} maxLength={100}/>
   <button>Search</button>
  </form>
  {q&&<p>Results for “<bdi>{q}</bdi>” · <Link href={books?bookSearch(reviewMode,""):here}>Clear search</Link></p>}
  <nav className="fw-back tc-jumps" aria-label="Jump to section">
   {groups.map(group=><a key={group} href={"#list-"+group}>{names[group]} ({rows.filter(r=>r.section===group).length})</a>)}
   {categories.map(cat=><a key={cat} href={"#guide-"+cat}>{books?cat:"Study guides"} ({guides.filter(g=>g.category===cat).length})</a>)}
   {reports.length>0&&<a href="#reports">Hadith ({reports.length})</a>}
  </nav>
  {!local.length&&!rows.length&&<p>{reviewMode==="uncompared"?(coreCompared===coreBooks.length?"Every original and expanded book guide now has a selected passage comparison. These are not whole-book reviews.":"No original or expanded book guides without a passage comparison match this search."):"No titles or guides matched."} {reviewMode==="uncompared"&&coreCompared===coreBooks.length?<Link href={bookSearch("compared","")}>Browse all book comparisons</Link>:<>Try a shorter phrase or <Link href={"/search/?q="+encodeURIComponent(q)}>search the whole collection</Link>.</> }</p>}
  {groups.map(group=><details className="tc-group" key={group+":"+q} open={!!q||rows.length<12}>
   <summary>{names[group]} · {rows.filter(t=>t.section===group).length}</summary>
   <ul className="tc-index" aria-label={names[group]} id={"list-"+group}>{rows.filter(t=>t.section===group).map(t=>{const guide=textGuide(t);return <li key={t.id} id={"text-"+t.id}>
     <span>{t.title}</span><span lang="ar" dir="rtl">{t.arabic}</span>
     <div><a href={devotionalURL(t.id)} aria-label={"English · "+t.title}>English ↗</a>
      <a href={devotionalURL(t.id,true)} aria-label={"Arabic · "+t.title}>Arabic ↗</a>
       {guide&&<Link prefetch={false} href={guidePath(guide)}>Study →</Link>}</div>
    </li>})}</ul>
   {group==="Dua"&&<a className="fw-more" href="#top">Back to search ↑</a>}
  </details>)}
  {!!rows.length&&<p className="fw-muted">Arabic and English titles from <a href="https://thaqalayn.com/duas">Stichting Thaqalayn</a>, grouped here by type under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The texts open on Thaqalayn.</p>}
  {!!local.length&&<p className="tc-note">The Quran links suggest themes to compare. An attribution identifies how the edition presents a work. Assess its transmission separately.</p>}
  {categories.map(cat=><section id={"guide-"+cat} key={cat}>
    <h2>{books?cat:"Study guides"} <span className="fw-label">Linked editions</span></h2>
    {guides.filter(g=>g.category===cat).map(e=><GuideCard key={e.id} entry={e}/>)}
  </section>)}
  {!!reports.length&&<section id="reports"><h2>Hadith <span className="fw-label">Thaqalayn</span></h2>
   {reports.map(e=><GuideCard key={e.id} entry={e}/>)}
  </section>}
  <nav className="fw-back"><a href="#top">Back to search ↑</a><Link href="/contribute/">Suggest a source</Link></nav>
 </div>;
}
