import {byId} from "../../../lib/report-directory";
import {reportPath} from "../../../lib/report-path";
import {notesByVerse} from "../../../lib/verse-evidence";
import {alternate,closeReadings,imprint,kamilPointerFromUrl} from "../../../lib/edition-matches";
import {lives,periodId} from "../../../lib/life-stories";
import {household} from "../../../lib/household";
import {guidePath,researchGuides} from "../../../lib/turath-paths";
import Link from "next/link";
import {library,atVolume,parsePointer,listVolume,findWorks,sizeOf} from "../../../lib/library";
import {topics} from "../../../lib/topics";
import {reportPairs} from "../../../lib/report-pairs";
import {reassessments,sourcesById} from "../../../lib/reassessment";
import {stories,storySources} from "../../../lib/stories";
import {studies} from "../../../lib/theme-studies";
import "../../fieldwork.css";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
const path="/turath/library/";
export async function generateMetadata({searchParams}:Props){
  return {title:"Twelver Shia report index · Turath",description:"Look up the Arabic and English editions of Shia reports by work, volume, chapter and number.",...(Object.keys(await searchParams).length?{robots:{index:false,follow:true}}:{alternates:{canonical:path}})};
}
const url=(id:string|number,n=1)=>path+"?q="+encodeURIComponent(String(id))+(n===1?"":"&page="+n);
const fmt=(n:number)=>n.toLocaleString("en-US");
const related=new Map<string,Map<string,string>>();
function connect(source:string,href:string,title:string){
  const kamil=kamilPointerFromUrl(source);
  if(kamil)source="https://thaqalayn.com/hadith/"+kamil;
  if(!source.startsWith("https://thaqalayn.com/hadith/"))return;
  const links=related.get(source)??new Map<string,string>();links.set(href,title);related.set(source,links);
}
for(const [ref,note] of Object.entries(notesByVerse)){
 for(const source of note.sources)connect(source.url,"/quran/"+ref.replace(":","/")+"/#tafsir",ref+" · "+note.title);
}
for(const p of household){
 const bio=lives[p.id];
 bio.periods.forEach((part,i)=>{
  for(const n of part.refs)connect(bio.sources[n-1].url,p.href+"#"+periodId(i),p.name+" · "+part.title);
 });
 for(const n of bio.legacyRefs)connect(bio.sources[n-1].url,p.href+"#life-legacy",p.name+" · Legacy");
}
for(const group of ["karbala","guides"] as const){
 for(const [id,reading] of Object.entries(closeReadings[group])){
  const target=group==="karbala"?"/turath/stories/karbala/#"+id:"/turath/reading/"+id+"/";
  for(const item of reading.sources)connect(item.url,target,reading.title);
 }
}
for(const e of researchGuides){
 const pointer=e.locator.match(/^\d+\/\d+\/\d+\/\d+(?= · |$)/)?.[0];
 if(!e.url.startsWith("https://thaqalayn.com/"))continue;
 const url=pointer?"https://thaqalayn.com/hadith/"+pointer:e.url;
 connect(url,e.id.startsWith("report-")?"/turath/"+(e.category==="Dua"?"duas":"ziyarat")+"/#"+e.id:guidePath(e),e.title);
}
for(const story of stories)for(const chapter of story.chapters)for(const entry of chapter.entries)for(const key of entry.sources)
  connect(storySources[key].url,"/turath/stories/"+story.id+"/#"+entry.id,entry.title);
for(const pair of reportPairs())connect(pair.shiaURL,"/mizan/"+pair.topic.id+"/",pair.topic.name);
for(const t of topics)for(const id of reassessments.get(t.id)?.refs??[])connect(sourcesById.get(id)?.url??"","/mizan/"+t.id+"/",t.name);
for(const s of studies)for(const [,source] of s.sources)connect(source,"/explore/"+s.id+"/",s.title);

export default async function Library({searchParams}:Props){
 const p=await searchParams;
 const query=typeof p.q==="string"?p.q.trim().slice(0,100):"";
 const page=typeof p.page==="string"&&/^[1-9]\d{0,3}$/.test(p.page)?Number(p.page):1;
 const pointer=parsePointer(query);
 const selection=atVolume(pointer[0]);
 const books=pointer.length?[]:findWorks(query);
 const result=selection?listVolume(pointer,page):null;
 return <div className="fieldwork">
   <nav className="fw-back"><Link href="/turath/hadith/">← Hadith search</Link><Link href="/turath/reports/">Hadith records</Link><Link href="/turath/books/">Books</Link><Link href="/turath/duas/">Duas</Link><Link href="/turath/ziyarat/">Ziyarat</Link><Link href="/explore/">Quran studies</Link><Link href="/turath/stories/">Living history</Link></nav>
   <header className="fw-heading">
     <p className="fw-label">Turath · Twelver Shia collections</p>
     <h1>Report index <span lang="ar" dir="rtl">التراث</span></h1>
     <p>Browse {fmt(library.count)} report pages in {library.works.length} works. Choose a book or enter a Thaqalayn reference to open the Arabic and English editions.</p>
   </header>
   <form className="fw-input" role="search" action={path} key={query}>
     <label htmlFor="lookup-id">Title, author, translator or reference</label>
     <input id="lookup-id" type="search" dir="auto" name="q" defaultValue={query} maxLength={100} placeholder="Al-Kafi, التوحيد, 1/4/13/5…"/>
     <button>Find</button>
   </form>
   <nav className="fw-back fw-quick">{query&&<Link href={path}>All works</Link>}<Link href={url("1/4/13/5")}>The lamp and glass</Link><Link href={url("24/2/14")}>Love of al-Ḥusayn</Link><Link href={url("1/4/64/1")}>The cloak</Link><Link prefetch={false} href={"/turath/hadith/?source=shia"+(query&&!pointer.length?"&q="+encodeURIComponent(query):"")}>Search report text →</Link></nav>
   {selection&&result?<section>
      <p className="fw-label">Thaqalayn · Volume {selection.volume.number}</p>
      <h2><a href={selection.work.url}>{selection.work.title}</a> <bdi lang="ar">{selection.work.arabic}</bdi></h2>
      {String(pointer[0])==="24"&&<p><a href={imprint}>Kāmil al-Ziyārāt · al-Qayyūmī edition, 1417 AH ↗</a> · {Object.keys(alternate).length} selected report locators have matched Arabic passages. The rest retain their original digital references.</p>}
      {String(pointer[0])==="24"&&<details className="fw-fold"><summary>Browse matched passages ({Object.keys(alternate).length})</summary><p>These are comparisons of existing report locators, not additional independent witnesses or a whole-book collation.</p><div className="fw-numbers">{Object.entries(alternate).map(([id,m])=><Link key={id} prefetch={false} href={url(id)}>{id} · {m.locator}</Link>)}</div></details>}
      <p>{selection.work.author}{selection.work.translator&&" · Translation credited to "+selection.work.translator}</p>
      <nav className="fw-back fw-quick">{selection.work.volumes.map(v=><Link prefetch={false} key={v.pointer} href={url(v.pointer)} aria-current={v.pointer===pointer[0]?"page":undefined}>Vol. {v.number}</Link>)}</nav>
      <p>Reference order follows the provider’s volume ID, book, chapter and report. A volume ID can differ from the printed volume number.</p>
      <nav className="fw-back"><Link href={url(pointer[0])}>Volume ID {pointer[0]}</Link>{pointer[1]!==undefined&&<Link href={url(pointer.slice(0,2).join("/"))}>Book {pointer[1]}</Link>}{pointer[2]!==undefined&&<Link href={url(pointer.slice(0,3).join("/"))}>Ch. {pointer[2]}</Link>}</nav>
      {pointer.length<3&&<details className="fw-fold"><summary>Jump to {pointer.length===1?"a book":"a chapter"}</summary>
        <div className="fw-numbers">{(pointer.length===1?result.sections:result.chapters).map(n=><Link key={n} prefetch={false} href={url([...pointer,n].join("/"))}>{n}</Link>)}</div></details>}
      {result.ids.length?<><p className="fw-muted">{fmt(result.total)} report {result.total===1?"page":"pages"} · Page {page} of {result.pages}</p>
       <div className="fw-reports">{result.ids.map(id=>{
         const original=alternate[id];
         const source="https://thaqalayn.com/hadith/"+id;
         const registered=original&&byId.get("thaqalayn-"+id.replaceAll("/","-"));
         return <article key={id}><Link prefetch={false} href={url(id)}>{id}</Link>{original&&<details className="fw-fold"><summary>Arabic comparison · {original.locator}</summary><p><a href={original.url}>{original.edition} ↗</a></p><p>{original.note}</p>{original.furtherPages?.map(page=><p key={page.url}><a href={page.url}>{page.label} ↗</a></p>)}<small>Original AI comparison{original.checked?" · "+original.checked:""}. Digital witnesses of the same work; no individual grade implied.</small></details>}<span><a href={source}>English ↗</a> <a href={"https://thaqalayn.com/ar/hadith/"+id} lang="ar" dir="rtl">العربية</a></span>
          {registered&&<Link prefetch={false} href={reportPath(registered.id)}>Compare the report and its route →</Link>}
          {[...(related.get(source)??[])].map(([href,title])=><Link key={href} prefetch={false} href={href}>{title} →</Link>)}</article>;
       })}</div>
       <nav className="fw-back">{page>1&&<Link href={url(query,page-1)}>← Previous reports</Link>}{page<result.pages&&<Link href={url(query,page+1)}>More reports →</Link>}</nav></>:<p role="status">No report at this location. <Link href={url(pointer[0])}>Browse the volume</Link></p>}
    </section>:books.length?<section>
     <h2>{query?books.length+" matching works":"Browse by work"}</h2>
     <div className="fw-books">{books.map(b=><article key={b.url}><div className="fw-label">{fmt(sizeOf(b))} records · {b.volumes.length} {b.volumes.length===1?"volume":"volumes"}</div><h3><Link prefetch={false} href={url(b.volumes[0].pointer)}>{b.title} →</Link></h3>
       <p lang="ar" dir="rtl">{b.arabic}</p><p>{b.author}</p>{b.translator&&<p className="fw-muted">Translation · {b.translator}</p>}
       <nav className="fw-back">{b.volumes.length>1&&b.volumes.map(v=><Link key={v.pointer} prefetch={false} href={url(v.pointer)}>Vol. {v.number}</Link>)}<a href={b.url}>Edition ↗</a></nav></article>)}</div>
     </section>:<p role="status">No such work or volume in this index. <Link href={path}>All works</Link></p>}
   <footer className="fw-notice">Catalogue and report URLs from <a href="https://thaqalayn.com/">{library.provider}</a> · <a href="https://creativecommons.org/licenses/by/4.0/">{library.license}</a> · {library.checked}. Grouped by work with language duplicates removed. This count includes introductory and other records catalogued under hadith. Multiple links can preserve parallel accounts. Inclusion carries no judgement of authenticity. Text and individual grades remain at the linked editions.</footer>
 </div>;
}
