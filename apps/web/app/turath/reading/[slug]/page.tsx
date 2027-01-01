import {PassageComparison,EditionNote} from "../../../../components/passage-comparison";
import {kamilEdition} from "../../../../lib/edition-matches";
import Link from "next/link";
import {notFound} from "next/navigation";
import {researchGuides,sections,sectionOf,cardURL,guidePath} from "../../../../lib/turath-paths";
import {guidesByPerson,relatedPeople} from "../../../../lib/reading-people";
import {household,householdFor} from "../../../../lib/household";
import {communityStudies} from "../../../../lib/community";
import {notesByVerse} from "../../../../lib/verse-evidence";
import {PrimaryVerse,SourceCredit} from "../../../../components/verse-lens";
import "../../../fieldwork.css";

type Props={params:Promise<{slug:string}>};
async function getGuide({params}:Props){
 const {slug}=await params;
 return researchGuides.find(e=>e.id===slug)??notFound();
}
export async function generateMetadata(props:Props){
 const e=await getGuide(props);
 return {title:e.title+" · Turath",description:e.description.slice(0,240),alternates:{canonical:guidePath(e)}};
}
export default async function Reading(props:Props){
 const e=await getGuide(props);
 const arabic=kamilEdition(e.locator);
 const edition=arabic??e;
 const related=communityStudies.filter(s=>e.related.includes(s.id));
 const named=relatedPeople(guidesByPerson,e.id);
 const people=household.filter(p=>named.includes(p.id)||e.related.some(study=>householdFor({study}).some(hit=>hit.id===p.id)));
 const more=researchGuides.filter(x=>x.id!==e.id&&x.verses.some(v=>e.verses.includes(v)))
  .sort((a,b)=>Number(b.category===e.category)-Number(a.category===e.category)).slice(0,4);
 return <div className="fieldwork">
  <nav className="fw-back"><Link href={cardURL(e)}>← {sections[sectionOf(e.category)]}</Link>
   <Link href="/turath/">Turath</Link><Link href="/quran/">Quran</Link></nav>
  <header className="fw-heading">
   <div className="fw-label">{e.category} · Guided reading</div>
   <h1>{e.title}</h1><p>{e.author}</p><p>{e.description}</p>
  </header>
  <p><a href={edition.url}>{arabic?"Open the Arabic edition":"Open the cited edition"} ↗</a> · {edition.edition}</p>
  <p className="fw-muted">{edition.locator}</p>
  <EditionNote guide={e}/>
  <PassageComparison collection="guides" id={e.id}/>
  <nav className="fw-back">
    {e.verses.map(v=><a href={"#v-"+v} key={v}>{v}</a>)}
    <a href="#links">Connected studies</a><Link href={"/contribute/?study="+e.related[0]+"&source="+e.id} prefetch={false}>Contribute evidence</Link>
  </nav>
  <p className="fw-muted">AI-assisted reading question. These thematic parallels leave the attribution and transmission of the source open for separate review.</p>
  {e.verses.map(v=><section key={v} id={"v-"+v}><h2>Quran {v}</h2><PrimaryVerse verse={v}/>{notesByVerse[v]&&<p><Link prefetch={false} href={"/quran/"+v.replace(":","/")+"/#tafsir"}>Compare the close reading of {v} →</Link></p>}</section>)}
  <section id="links"><h2>Connected studies</h2>
   {related.map(s=><div key={s.id} className="fw-back"><Link prefetch={false} href={s.href}>{s.name} · {s.verse} →</Link>
    <Link href={"/contribute/?study="+s.id+"&source="+e.id} prefetch={false}>Use this source</Link></div>)}
   {!!people.length&&<><h3>Related biographies</h3><nav className="fw-back">{people.map(p=><Link prefetch={false} key={p.id} href={p.href}>{p.name}</Link>)}</nav></>}
  </section>
  {!!more.length&&<section><h2>More on these verses</h2>{more.map(m=><div className="fw-back" key={m.id}><Link prefetch={false} href={guidePath(m)}>{m.title} →</Link></div>)}</section>}
  <SourceCredit/>
 </div>;
}
