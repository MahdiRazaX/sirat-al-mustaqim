import {LifeChapters,LifeQuran} from "../../../../components/life-chapters";
import {lives} from "../../../../lib/life-stories";
import {forPerson} from "../../../../lib/calendar-context";
import {imams} from "../../../../lib/collection-index";
import {BookLinks} from "../../../../components/book-links";
import {CalendarLinks} from "../../../../components/prophet-connections";
import {notFound} from "next/navigation";
import Link from "next/link";
import {household} from "../../../../lib/household";
import {biographies,chronologyWitness,evidenceForPerson,householdEdition,type Witness} from "../../../../lib/household-evidence";
import {topics} from "../../../../lib/topics";
import "../household.css";

type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>household.map(({id})=>({id}));
async function getLife({params}:Props){
 const {id}=await params;
 const p=household.find(v=>v.id===id);
 const life=evidenceForPerson(id);
 if(!life||!p)notFound();
 return {life,p};
}
export async function generateMetadata(props:Props){
 const {p}=await getLife(props);
 return {title:p.name+" · Life and sources",description:lives[p.id].intro,alternates:{canonical:p.href}};
}
function Source({item}:{item:Witness}){
 return <li>
  <a href={item.url}>{item.title} ↗</a>
  <span>{item.locator}</span>
  {item.grade&&<p>{item.grade}</p>}
  {item.pointer&&<Link prefetch={false} className="hh-also" href={"/turath/library/?q="+encodeURIComponent(item.pointer)}>Arabic and English</Link>}
 </li>;
}
function person(id:string){return household.find(p=>p.id===id)}
export default async function Life(props:Props){
 const {p,life}=await getLife(props);
 const bio=lives[p.id];
 const count=biographies.indexOf(life);
 const prev=person(biographies[count-1]?.id);
 const next=person(biographies[count+1]?.id);
 const dates=[chronologyWitness(life),chronologyWitness(life,true)];
 const imam=household.indexOf(p)-1;
 const anniversaries=forPerson(p.id);
 const role=p.id==="muhammad"?"The Prophet":p.id==="fatima"?"The Prophet’s daughter":"Imam "+imam+" of 12";
 const honor=p.id==="muhammad"?"peace and blessings be upon him and his family":p.id==="fatima"?"peace be upon her":"peace be upon him";
 return <article className="hh-page">
  <nav className="hh-nav" aria-label="Biography">
   <Link href={"/timeline/household/#life-"+p.id}>← Fourteen lives</Link>
   <a href="#hh-life">Life</a><a href="#life-quran">Quran</a><a href="#hh-dates">Dates</a><a href="#hh-case">Key report</a><a href="#hh-study">Mizan</a>
  </nav>
  <header className="hh-intro hh-person">
   <div className="hh-eyebrow">{role} · {life.place}</div>
   <h1>{p.id==="fatima"?"Lady ":imam>0?"Imam ":""}{p.name} <span lang="ar" dir="rtl">{p.arabic}</span></h1>
   <div className="hh-blessing">({honor})</div>
   <p>{bio.intro}</p>
   <div className="life-meta">AI research · {bio.periods.length} chapters · {bio.sources.length} source entries · Independent review pending</div>
  </header>
  <LifeChapters p={p} bio={bio}/>
  <LifeQuran p={p} bio={bio}/>
  <div className="hh-body" id="hh-case">
   <div>
    <div className="hh-eyebrow">One report in focus</div><h2>{life.title}</h2>
    <p>{life.account}</p>
    <p>{life.reading}</p>
    <div className="hh-question"><h3>Weigh the evidence</h3><p>{life.challenge}</p></div>
    {anniversaries.length>0&&<section><h2>Calendar</h2>
     <nav className="hh-links" aria-label="Related observances">{anniversaries.map(e=><Link key={e.id} prefetch={false} href={"/calendar/"+e.id+"/"}>{e.title} · {e.rule}</Link>)}</nav>
    </section>}
    <section id="hh-dates">
     <h2>Dates in the sources</h2><p>{life.dates}</p>
     <nav aria-label="Compare the chapter opening" className="hh-links">
      {dates.map((item,i)=><a key={item.url} href={item.url}>Al-Kāfī 1/4/{life.chapter} · {i===0?"English":"Arabic"} ↗</a>)}
     </nav>
    {imams.filter(r=>r.id===p.id).map(r=><div className="cross-dates" key={r.id}><p>The Quran and the Twelve Imams</p>
     <Link href={r.href}>{r.title} · {r.verses[0]} →</Link></div>)}
    <BookLinks person={p.id}/>
     <CalendarLinks person={p.id}/>
     {p.id==="husayn"&&<Link href="/prophets/husayn/">The Prophets and Imam Ḥusayn →</Link>}
     {p.id==="muhammad"&&<Link href="/prophets/muhammad/">Read his life through the Quran →</Link>}
    </section>
   </div>
   <aside id="hh-sources" aria-label="Evidence">
    <h2>Sources</h2>
    <p>Read the chapter opening separately from the numbered reports. Each grade applies to one report.</p>
    <ul>{life.witnesses.map(item=><Source key={item.url} item={item}/>)}</ul>
    <p>The al-Kāfī links open Thaqalayn’s edition. Sunni report numbers follow Sunnah.com.</p>
   </aside>
  </div>
  <section id="hh-study">
   <h2>Quran and Mizan</h2>
   <p>These passages include themes for comparison. The biography identifies verses cited directly by the sources.</p>
   <nav className="hh-links" aria-label="Compare Quran verses">
    {p.verses.map(v=><Link key={v} prefetch={false} href={"/explore/?ref="+v}>Quran {v}</Link>)}
   </nav>
   <nav className="hh-links" aria-label="Compare studies">
    {p.studies.map(id=><Link key={id} prefetch={false} href={"/mizan/"+id+"/"}>{topics.find(t=>t.id===id)?.name}</Link>)}
   </nav>
  </section>
  <section>
   <h2>Follow the connections</h2>
   <nav className="hh-links" aria-label="Linked lives">{[...new Set([...life.connections,...bio.related])].map(id=>{
    const relation=person(id);
    return relation&&<Link key={id} href={relation.href}>{relation.name}</Link>;
   })}</nav>
   <nav className="hh-links" aria-label="Further reading">
    {life.further.map(([label,url])=>url.startsWith("https:")?<a key={url} href={url}>{label} ↗</a>:<Link key={url} href={url}>{label}</Link>)}
   </nav>
  </section>
  <footer className="hh-foot">
   <nav className="hh-next" aria-label="Continue the chronology">
    {prev?<Link href={prev.href}>← {prev.name}</Link>:<Link href="/timeline/household/">← All lives</Link>}
    {next?<Link href={next.href}>{next.name} →</Link>:<Link href="/timeline/household/">All lives →</Link>}
   </nav>
   <p>Original AI research · Twelver Shia perspective · <Link href="/methodology/">{householdEdition.method}</Link> · Revision {householdEdition.version} · <time dateTime={householdEdition.date}>30 December 2026</time></p>
   <p>Sources checked in the linked editions. Independent scholarly endorsement is unrecorded. <Link href={"/contribute/?study="+p.studies[0]}>Offer a correction to the related study</Link></p>
  </footer>
 </article>;
}

