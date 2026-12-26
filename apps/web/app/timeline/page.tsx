import Link from "next/link";
import {chronology,events,people} from "../../lib/history";
import {topics} from "../../lib/topics";
export const metadata={title:"Early Islamic history · 622–680 CE",description:"From the migration to Medina through Karbala, explore ten moments, their sources and the lives connected to them.",alternates:{canonical:"/timeline/"}};
export default function Timeline(){
 return <div className="page-container library-page">
  <p className="section-kicker">Turath · 622–680 CE</p><h1>Early Islamic history</h1>
  <p>Follow the people through ten events. Years follow the <a href={chronology}>Encyclopaedia Iranica chronology, part 1</a>. The linked debates explore related questions. They do not establish the dates.</p>
  <nav className="study-links" aria-label="Biographies">{people.map(p=><Link key={p.id} href={"/people/"+p.id+"/"}>{p.short}</Link>)}</nav>
  {events.map(([year,title,text,ids,study],i)=><article key={title} className="library-report" id={"event-"+i}>
    <a className="eyebrow" href={chronology}>Iranica · {year} CE</a>
    <h2>{title}</h2><p>{text}</p>
    {study==="saqifah"&&<a href="https://sunnah.com/bukhari:7219">Ṣaḥīḥ al-Bukhārī · 7219</a>}
    <nav className="study-links">{ids.map(id=><Link key={id} href={"/people/"+id+"/"}>{people.find(p=>p.id===id)?.short}</Link>)}
    <Link href={"/mizan/"+study+"/"}>Debate · {topics.find(t=>t.id===study)?.name}</Link></nav>
  </article>)}
 </div>;
}
