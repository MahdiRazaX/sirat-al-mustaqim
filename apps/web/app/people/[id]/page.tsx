import accounts from "../../../lib/early-lives.json";
import {household} from "../../../lib/household";
import {notFound} from "next/navigation";
import Link from "next/link";
import {people,events} from "../../../lib/history";
import {biographyCitations} from "../../../lib/historical-accounts";
import {HistoricalLinks} from "../../../components/historical-links";
import {topics} from "../../../lib/topics";
type Account={identity:string;episodes:{verses?:string[];when:string;title:string;text:string;sources:{name:string;locator:string;url:string}[]}[];limit:string};
const biographies:Record<string,Account>=accounts;
type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>people.map(({id})=>({id}));
async function person({params}:Props){
 const {id}=await params;
 return people.find(p=>p.id===id)??notFound();
}
export async function generateMetadata(props:Props){
 const p=await person(props);
 return {title:p.short+" · Biography",description:p.bio,alternates:{canonical:"/people/"+p.id+"/"}};
}
export default async function Profile(props:Props){
 const p=await person(props);
 const bio=biographies[p.id];
 return <article className="page-container library-page">
   <nav className="study-links"><Link href="/people/">← All biographies</Link><Link href="/timeline/">Timeline</Link></nav>
   <h1>{p.name}</h1>
   {bio?<section className="early-life">
    <p className="life-intro">{bio.identity}</p>
    <nav aria-label="Life chapters" className="study-links">{bio.episodes.map((part,i)=>
     <a key={i} href={"#period-"+(i+1)}>{part.title}</a>)}</nav>
    {bio.episodes.map((part,i)=><section key={i} id={"period-"+(i+1)}>
     <div className="eyebrow">{part.when}</div>
     <h2>{part.title}</h2>
     <p>{part.text}</p>
     {part.verses&&<nav className="study-links" aria-label={"Quran context for "+part.title}>
      {part.verses.map(ref=><Link href={"/quran/"+ref.replace(":","/")+"/"} key={ref}>Read alongside · {ref}</Link>)}
     </nav>}
     <details className="ve-review">
      <summary>Check the sources ({part.sources.length})</summary>
      <ul>{part.sources.map((src,j)=><li key={j}><a href={src.url}>{src.name} ↗</a><small>{src.locator}</small></li>)}</ul>
     </details>
    </section>)}
    <h2>Limits of the evidence</h2><p>{bio.limit}</p>
    <small>Original AI analysis · 30 December 2026 · Independent review pending</small>
    <h2>Chronology and further reading</h2>
   </section>:<p>{p.bio}</p>}
   {household.filter(h=>h.id===p.id).map(h=><Link className="history-entry" key={h.id} href={h.href}>Read the household biography and its sources →</Link>)}
   {p.id==="husayn"&&<Link href="/turath/readings/#husayn">The Prophet’s words about al-Ḥusayn in two collections →</Link>}
   <HistoricalLinks items={biographyCitations(p.id,p.years)}/>
   <div className="study-links">
    {p.report&&<a href={"https://sunnah.com/bukhari:"+p.report}>Ṣaḥīḥ al-Bukhārī · {p.report}</a>}
    {p.muslim&&<a href={"https://sunnah.com/muslim:"+p.muslim}>Ṣaḥīḥ Muslim · {p.muslim}</a>}
   </div>
   <h2>Events and contemporaries</h2>
   {events.map(([year,title,,ids,,anchor,account])=>ids.some(id=>id===p.id)&&<section className="library-report" key={title}>
     <Link href={"/timeline/#"+anchor}>{year} · {title}</Link>
     {account && <div><Link className="history-entry" href={"/turath/history/#"+account}>Compare the accounts →</Link></div>}
     <div className="study-links">{ids.filter(id=>id!==p.id).map(id=><Link key={id} href={"/people/"+id+"/"}>{people.find(other=>other.id===id)?.short}</Link>)}</div>
   </section>)}
   <h2>Related debates</h2>
   <nav className="study-links">{p.topics.map(t=><Link key={t} href={"/mizan/"+t+"/"}>{topics.find(x=>x.id===t)?.name}</Link>)}</nav>
 </article>;
}
