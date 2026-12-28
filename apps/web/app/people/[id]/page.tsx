import {household} from "../../../lib/household";
import {notFound} from "next/navigation";
import Link from "next/link";
import {people,events} from "../../../lib/history";
import {biographyCitations} from "../../../lib/historical-accounts";
import {HistoricalLinks} from "../../../components/historical-links";
import {topics} from "../../../lib/topics";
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
 return <article className="page-container library-page">
   <Link href="/timeline/">← History and people</Link>
   <h1>{p.name}</h1><p>{p.bio}</p>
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
