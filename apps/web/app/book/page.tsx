import Image from "next/image";
import Link from "next/link";
import {book,bookTitle,themes,parts,leaf,chapterPath,plate} from "../../lib/book";
import {BookResume} from "./tools";

export const metadata={
 title:bookTitle+" · An illustrated book",
 description:"Read Quranic stories alongside reports about Karbala and the Imams of the Ahl al-Bayt. Follow each reading from verse to source.",
 alternates:{canonical:"/book/"}
};
export default function Book(){
 return <>
  <header className="fb-cover">
   <div className="fb-binding" aria-hidden="true">
    <div>
     <span className="fb-imprint">Ṣirāṭ al-Mustaqīm</span>
     <span lang="ar" dir="rtl">الإمام الحسين في القرآن</span>
     <Image src="/folio/front.webp" alt="" width={720} height={310} unoptimized loading="eager"/>
     <span className="fb-gilt">The prophets<br/>&amp; the Ahl al-Bayt</span>
     <span className="fb-ornament">◆</span>
    </div>
   </div>
   <div className="fb-preface">
    <p className="fb-label">Illustrated book · Reading edition</p>
    <h1>{bookTitle}</h1>
    <p>What connects the shirt of Yūsuf, the road taken by Mūsā and the last night at Karbala?</p>
    <p>Read the Quranic accounts alongside the lives of Imam al-Ḥusayn (peace be upon him) and the other Imams. Each chapter shows where the sources speak and where reflection begins.</p>
    <div className="fb-actions">
     <BookResume pages={book.map(c=>chapterPath(c))}/>
     <a href="#contents">Contents ↓</a>
    </div>
   </div>
  </header>
  <section className="fb-volumes" aria-label="Three collections">
   {[
     ["/book/prophets/","camel","The Prophets and Imam Ḥusayn","25 lives · Additional figures"],
     ["/turath/stories/karbala/","standard","Karbala — The Illustrated Journey","16 episodes · From Kufa’s letters to the survivors"],
     ["/book/imams/","niche","The Quran and the Twelve Imams","12 readings · Reports and commentaries"]
   ].map(([href,image,title,note])=><Link key={href} prefetch={false} href={href}>
    <Image src={"/folio/"+image+".webp"} width={756} height={329} alt="" unoptimized/>
    <span>{title} →</span><small>{note}</small>
   </Link>)}
  </section>
  <nav className="fb-shelf" aria-label="Study the book">
   <Link href="/book/stories/">Quran story index →</Link>
   <Link href="/prophets/husayn/">Evidence register →</Link>
   <Link href="/book/salih-and-the-calf/">Ṣāliḥ and the calf →</Link>
   <Link href="/prophets/">Lives of the Prophets →</Link>
  </nav>
  <details className="fb-themes">
   <summary>Read by theme · {themes.length} themes</summary>
   <nav aria-label="Book themes">{themes.map(([title,id])=>
    <Link key={id} href={"/book/"+id+(id.includes("#")?"":"/")} prefetch={false}>{title} {id.includes("#")?"· Open question":""} →</Link>)}</nav>
  </details>
  <section id="contents" className="fb-toc">
   <header><h2>Contents</h2><span>{book.length} chapters</span></header>
   {parts.map((part,i)=><section key={part.title}>
    <h3><small>Part {["I","II","III"][i]}</small>{part.title}</h3>
    <ol>{part.chapters.map(c=><li key={c.id}>
     <Link href={chapterPath(c)} prefetch={false}>
      <span className="fb-num">{leaf(c)}</span>
      <Image src={plate(c).url} width={160} height={88} unoptimized alt=""/>
      <span>{c.title}<small>{c.verses.slice(0,2).map(r=>r.replace("-","–")).join(" · ")} · {c.kind}</small></span>
      <span aria-hidden="true">→</span>
     </Link>
    </li>)}</ol>
   </section>)}
  </section>
  <footer className="fb-fine">
   <p>The title asks how the Quran has been read in relation to al-Ḥusayn. The reports identify participants and offer interpretations. The comparisons in this book make no claim that every passage was revealed about him.</p>
   <p>Original AI reading guide · Symbolic illustrations · Scholarly review pending · <Link href="/methodology/">Methodology</Link></p>
  </footer>
 </>;
}
