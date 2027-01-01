import {relatedPeople,readingsByPerson} from "../../../lib/reading-people";
import {household} from "../../../lib/household";
import {LinkedGuides} from "../../../components/turath-matches";
import Link from "next/link";
import {CommunityNotes} from "../../../components/community-notes";
import {notFound} from "next/navigation";
import {studies} from "../../../lib/theme-studies";
import {PrimaryVerse,SourceCredit,qlink} from "../../../components/verse-lens";
import {notesByVerse} from "../../../lib/verse-evidence";
import {RelatedMizan} from "../../../components/explore-entry";
import "../../fieldwork.css";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>studies.map(s=>({slug:s.id}));
async function lookup(props:Props){
 const {slug}=await props.params;
 return studies.find(s=>s.id===slug)??notFound();
}
export async function generateMetadata(props:Props){
 const s=await lookup(props);
 return {title:s.title,description:s.scene,alternates:{canonical:"/explore/"+s.id+"/"}};
}
export default async function Page(props:Props){
 const s=await lookup(props);
 const names=relatedPeople(readingsByPerson,s.id);
 const people=household.filter(p=>names.includes(p.id));
 const next=studies.filter(t=>t!==s&&(t.category===s.category||t.verses.some(v=>s.verses.includes(v)))).slice(0,4);
 const account=s.id==="love"?"karbala":["descendants","cloak"].includes(s.id)?"mubahilah":null;
 return <article className="fieldwork fw-article">
  <nav className="fw-back"><Link href="/explore/">← All readings</Link>{s.comparison&&<Link href="#compare">Compare reports</Link>}<Link href="#texts">Sources</Link><Link href="#conclusion">The argument</Link></nav>
  <header className="fw-heading"><div className="fw-label">{s.category} · Quran {s.verses[0]}</div><h1>{s.title}</h1>
    <p>{s.scene}</p></header>
  <div className="fw-muted">Twelver Shia perspective · AI research and self-review · OpenAI Codex · {s.revised??"27 December 2026"}</div>
  <PrimaryVerse verse={s.verses[0]}/>
  {s.verses.length>1&&<nav className="fw-back"><strong>Read alongside</strong>{s.verses.slice(1).map(v=><Link key={v} href={qlink(v)}>{v}</Link>)}</nav>}
  {s.verses.some(v=>notesByVerse[v])&&<nav className="fw-back" aria-label="Comparative tafsir"><strong>Compare commentaries by verse</strong>{s.verses.filter(v=>notesByVerse[v]).map(v=><Link key={v} prefetch={false} href={"/quran/"+v.replace(":","/")+"/#tafsir"}>Close reading · {v} →</Link>)}</nav>}
  {s.comparison&&<section id="compare" className="fw-inference">
   <div className="fw-label">In the sources · summaries</div>
   <h2>{s.comparison.question}</h2>
   <div className="fw-parallel">{s.comparison.entries.map(([url,note])=>
    <section key={url}><h3><a href={url}>{s.sources.find(pair=>pair[1]===url)?.[0]} ↗</a></h3><p>{note}</p></section>)}</div>
   <p className="fw-muted">{s.comparison.method}</p>
  </section>}
  {s.id==="promise-of-guidance"&&<Link className="fw-more" href="/dalalah/religion-promise/">Follow the purpose clause at 9:33, 48:28 and 61:9 →</Link>}
  {s.id==="awaited-sign"&&<Link className="fw-more" href="/turath/reading/ziyarat-al-yasin/">How Ziyārat Āl Yāsīn uses the verse →</Link>}
  {s.id==="openings"&&<Link className="fw-more" href="/explore/?view=letters">Compare all 29 openings →</Link>}
  <div className="fw-parallel"><section><h2>Twelver Shia sources</h2><p>{s.shia}</p></section>
    <section><h2>Sunni sources</h2><p>{s.sunni}</p></section></div>
  <section className="fw-text" id="conclusion">
    <h2>How the evidence fits</h2><p>{s.argument}</p>
    <h3>Where the argument stops</h3><p>{s.limit}</p>
  </section>
  <section className="fw-text" id="texts"><h2>Check the sources</h2>
   <ol>{s.sources.map(([label,url])=>{
     const pointer=/^https:\/\/thaqalayn\.com\/hadith\/(\d+\/\d+\/\d+\/\d+)$/.exec(url)?.[1];
     return <li key={label}><a href={url}>{label} ↗</a>{pointer&&<Link prefetch={false} className="fw-alt" href={"/turath/library/?q="+pointer}>Arabic and English</Link>}</li>;
   })}</ol>
   <p className="fw-muted">Original analysis of the linked editions. Attributed reports and named critics’ grades are distinct from an independent chain review.</p>
  </section>
  {people.length>0&&<section><h2>People and interpretations</h2>
   <nav className="fw-back">{people.map(p=><Link key={p.id} href={p.href+"#life-quran"}>{p.name} →</Link>)}</nav>
  </section>}
  <aside><h2>Continue in Mizan</h2><RelatedMizan ids={s.related}/>
   {account&&<Link className="fw-more" href={"/turath/stories/"+account+"/"}>Read the historical account →</Link>}
   {next.length>0&&<><h3>Related readings</h3><nav className="fw-back">{next.map(t=><Link key={t.id} href={"/explore/"+t.id+"/"}>{t.title} →</Link>)}</nav></>}

  </aside>
  <LinkedGuides id={"reading-"+s.id}/>
  <CommunityNotes key={s.id} study={"reading-"+s.id}/>
  <SourceCredit/>
 </article>;
}
