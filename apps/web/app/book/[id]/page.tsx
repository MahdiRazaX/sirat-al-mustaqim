import {linkedChapters,sourceLinks,wordLinks} from "../../../lib/collection-index";
import {notFound} from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {book,bookTitle,chapterPath,leaf,partFor,plate,evidenceFor} from "../../../lib/book";
import {topics} from "../../../lib/topics";
import {household} from "../../../lib/household";
import {prophetRecords} from "../../../lib/prophet-records";
import {Passage} from "../../prophets/passage";
import {FeaturedVerse} from "../../prophets/featured-verse";
import {passageBounds} from "../../prophets/references";
import {PageTools} from "../tools";
import "../../prophets/prophets.css";

type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>book.map(({id})=>({id}));
async function read(props:Props){
 const {id}=await props.params;
 const c=book.find(c=>c.id===id);
 if(!c)notFound();
 return c;
}
export async function generateMetadata(props:Props){
 const c=await read(props);
 return {title:c.title+" · "+bookTitle,description:c.subtitle,alternates:{canonical:chapterPath(c)}};
}
export default async function Chapter(props:Props){
 const c=await read(props);
 const pos=book.indexOf(c),prev=book[pos-1],next=book[pos+1],art=plate(c);
 const {notes,sources,paths}=evidenceFor(c);
 const extensions=[...linkedChapters.get(c.id)??[],...sourceLinks.get(chapterPath(c))??[],...wordLinks(c.verses)];
 const focal=passageBounds(c.verses[0]);
 const people=household.filter(p=>c.people.includes(p.id));
 const lives=prophetRecords.filter(p=>c.lives.includes(p.id));
 const studies=topics.filter(t=>c.studies.includes(t.id)&&!sources.some(([href])=>href==="/mizan/"+t.id+"/"));
 return <PageTools page={pos+1} count={book.length} href={chapterPath(c)} label={bookTitle+" · "+c.title}>
  <article className="fb-open">
   <div className="fb-spread">
    <section className="fb-page fb-left">
     <p className="fb-running">{partFor(c).title}</p>
     <figure>
      <Image src={art.url} width={756} height={329} unoptimized loading="eager" alt={art.caption}/>
      <figcaption>Artistic interpretation</figcaption>
     </figure>
     <header>
      <p className="fb-label">Chapter {leaf(c)}<span aria-hidden="true"> ◆ </span>{c.kind}</p>
      <h1>{c.title}</h1>
      <p className="fb-sub">{c.subtitle}</p>
     </header>
     <p className="fb-prose fb-initial">{c.opening}</p>
     <Link className="fb-first" prefetch={false} href={"/quran/"+focal.surah+"/"+focal.first+"/"}>Quran {focal.surah}:{focal.first} · Study the verse →</Link>
     <span className="fb-folio" aria-hidden="true">{2*pos+1}</span>
    </section>
    <section className="fb-page fb-right">
     <p className="fb-running">{bookTitle}</p>
     <h2>The connection</h2>
     <p className="fb-prose">{c.connection}</p>
     <div className="fb-reflection"><h2>Reflection</h2><p className="fb-prose">{c.reflection}</p></div>
     <h2>Where the evidence stops</h2>
     <p className="fb-prose">{c.limit}</p>
     <nav className="fb-loci" aria-label="Chapter references"><a href="#passages">Read the verses ↓</a>{c.comparisons&&<a href="#compare">Compare accounts ↓</a>}<a href="#sources">Check the sources ↓</a></nav>
     <span className="fb-folio" aria-hidden="true">{2*pos+2}</span>
    </section>
   </div>
   <nav className="fb-turn" aria-label="Turn the page">
    <Link href={prev?chapterPath(prev):"/book/"} prefetch={false}><small>← {prev?"Previous":"Book"}</small>{prev?.title??"Front cover"}</Link>
    <Link href={next?chapterPath(next):"/book/stories/"} prefetch={false}><small>{next?"Next chapter":"Explore"} →</small>{next?.title??"Quran story index"}</Link>
   </nav>
   {c.comparisons&&<section className="fb-variants" id="compare">
    <p className="fb-label">Reading the Arabic · Ṣāliḥ and Thamūd</p>
    <h2>What each account says</h2>
    <p>Look at the verb. In <Link href="/quran/54/29/">54:29</Link>, <span lang="ar" dir="rtl">فَعَقَرَ</span> describes one man’s act. In <Link href="/quran/26/157/">26:157</Link>, <span lang="ar" dir="rtl">فَعَقَرُوهَا</span> describes what they did to her. The root is <span lang="ar" dir="rtl">ع ق ر</span>. The shift in number raises a question about responsibility. The calf enters the discussion through later accounts.</p>
    {c.comparisons.map(([title,detail])=><details key={title}><summary>{title}</summary><p>{detail}</p></details>)}
    <Link className="fb-study" href="/dalalah/">Dalālah · Explore Quranic words →</Link>
   </section>}
   <div className="fb-notes">
    <section id="passages">
     <p className="fb-label">Read in context</p>
     <h2>Quran passages</h2>
     <FeaturedVerse passage={c.verses[0]}/>
     <ul className="prophet-sources">{c.verses.map(v=><Passage key={v} value={v}/>)}</ul>
     <h3>Lives in this chapter</h3>
     <div className="fb-people">
      {lives.map(p=><Link key={p.id} prefetch={false} href={"/prophets/"+p.id+"/"}>{p.name} →</Link>)}
      {people.map(p=><Link key={p.id} prefetch={false} href={p.href}>{p.name} →</Link>)}
     </div>
     {extensions.length>0&&<nav aria-label="Follow the evidence"><h3>Follow the evidence</h3>
      {extensions.map(l=><Link className="fb-study" prefetch={false} key={l.href} href={l.href}>{l.label} →</Link>)}
     </nav>}
    </section>
    <section id="sources">
     <p className="fb-label">{c.kind}</p>
     <h2>Sources &amp; readings</h2>
     {notes.map(n=><details key={n.id}><summary>{n.title} · Research note</summary><p>{n.reading}</p><p>{n.limit}</p></details>)}
     <ol>{sources.map(([href,name])=><li key={href}>
      {href.startsWith("/")?<Link href={href} prefetch={false}>{name} →</Link>:<a href={href}>{name} ↗</a>}
     </li>)}</ol>
     {studies.map(t=><Link className="fb-study" prefetch={false} key={t.id} href={"/mizan/"+t.id+"/"}>Mizan · {t.name} →</Link>)}
     {paths.map(r=><Link className="fb-study" prefetch={false} key={r.id} href={"/prophets/husayn/?path="+r.id}>Research · {r.title} →</Link>)}
    </section>
   </div>
   <footer className="fb-fine">
    <p>Original AI reading guide · Symbolic artwork · Scholarly review pending</p>
    <p><Link href="/book/">About this book</Link> · <Link href="/book/stories/">Quran story index</Link> · <Link href="/licenses/">Editions and rights</Link></p>
   </footer>
  </article>
 </PageTools>;
}
