import Link from "next/link";
import {notFound} from "next/navigation";
import {quranStories,storyPath,passagePath} from "../../../lib/quran-stories";
import {household} from "../../../lib/household";
import {forPerson,rizvi} from "../../../lib/calendar-context";
import {occasionLink} from "../../../lib/calendar";
import {EraNavigation} from "../era-navigation";

const titles={prophets:"Prophets in the Quran",imams:"The Twelve Imams"};
const prophets=quranStories.filter(s=>s.categories.includes("prophets"));
const periods=["11–40","40–50","50–61","61–95","95–114","114–148","148–183","183–203","203–220","220–254","254–260","From 260"];
type Props={params:Promise<{era:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(titles).map(era=>({era}))}
async function getEra({params}:Props){
 const {era}=await params;
 if(era!=="prophets"&&era!=="imams")notFound();
 return era;
}
export async function generateMetadata(props:Props){
 const era=await getEra(props);
 return {title:titles[era]+" · Timeline",alternates:{canonical:"/timeline/"+era+"/"}};
}
export default async function Era(props:Props){
 const era=await getEra(props);
 return <div className="page-container era">
   <EraNavigation current={era}/>
   <header><p>Turath · Timeline</p><h1>{titles[era]}</h1>
    {era==="prophets"?<p>Follow 25 prophets in a traditional reading order. Some lives overlap. The order does not establish a date for any story.</p>:
     <p>These Hijri years mark periods of Imamate in Twelver Shia tradition. For birth and death dates and competing reports, open a biography.</p>}
   </header>
   {era==="prophets"?<>
    <nav className="era-source"><Link href="/quran/stories/">Search all Quran stories →</Link></nav>
    <ol className="era-lives">{prophets.map((s,i)=>
     <li id={s.id} key={s.id}><div>{String(i+1).padStart(2,"0")}<small>{s.id==="muhammad"?"7th century CE":"Undated"}</small></div>
      <div><h2><Link prefetch={false} href={storyPath(s.id)}>{s.title} <bdi lang="ar" dir="rtl">{s.arabic}</bdi></Link></h2>
       <p>{s.subtitle}</p><nav><Link prefetch={false} href={passagePath(s.focus)}>Quran {s.focus}</Link>
       {s.id==="muhammad"&&<Link href="/timeline/household/muhammad/">Biography</Link>}
       <Link prefetch={false} href={storyPath(s.id)}>Read the story →</Link></nav></div>
     </li>)}</ol>
    <Link href="/timeline/">Continue to early Islamic history →</Link>
   </>:<>
    <div className="era-source">
     <p>The sequence follows <a href={rizvi}>Sayyid Muhammad Rizvi, Lesson 17 · Imams 1–12 ↗</a> and the Shia Jafari Calendar timeline, entries 26–37. The fourth Imam’s passing is also reported in 94 AH. The sequence here uses 95 AH.</p>
     <p>The final period expresses the Twelver belief in the continuing Imamate of al-Mahdī during occultation.</p>
    </div>
    <ol className="era-lives">{household.slice(2).map((p,i)=>
     <li key={p.id} id={p.id}>
      <div>{periods[i]} AH<small>Imam {i+1}</small></div>
      <div><h2><Link href={p.href} prefetch={false}>{p.name} <bdi lang="ar" dir="rtl">{p.arabic}</bdi></Link></h2>
       <nav><Link href={p.href} prefetch={false}>Read biography</Link><Link href={p.href+"#hh-dates"} prefetch={false}>Compare dates</Link>
        {forPerson(p.id).filter(e=>e.category==="birth"||e.category==="death").map(e=>
         <Link key={e.id} href={occasionLink(e.id)} prefetch={false}>{e.rule} · {e.title}</Link>)}
       </nav></div>
     </li>)}</ol>
    <Link href="/timeline/household/">Explore all fourteen lives →</Link>
   </>}
 </div>;
}
