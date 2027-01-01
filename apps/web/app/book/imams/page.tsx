import Link from "next/link";
import {imams,sourceLinks,wordLinks} from "../../../lib/collection-index";
import {book,chapterPath,verseKeys} from "../../../lib/book";
import {topics} from "../../../lib/topics";
import {notesByVerse} from "../../../lib/verse-evidence";
import {ImamVerseProvenance} from "../../../components/imam-verse-provenance";
import {Passage} from "../../prophets/passage";
import {FeaturedVerse} from "../../prophets/featured-verse";
import "../../prophets/prophets.css";

export const metadata={title:"The Quran and the Twelve Imams",alternates:{canonical:"/book/imams/"}};

export default function Imams(){
 return <article className="fb-directory">
  <Link className="fb-back" href="/book/">← Illustrated book</Link>
  <header id="imams"><p className="fb-label">Twelve readings · Twelver Shia tradition</p>
   <h1>The Quran and the Twelve Imams</h1>
   <p>Choose an Imam to follow a verse into a letter, a conversation or a moment in his life. Each reading asks what the account adds and how much weight it can carry.</p>
  </header>
  <nav className="fb-names" aria-label="Choose an Imam">
   {imams.map(r=><a key={r.id} href={"#"+r.id}><span>{r.number}</span>{r.person.name}</a>)}
  </nav>
  {imams.map(r=>{
   const keys=verseKeys(r.verses);
   const scales=topics.filter(t=>keys.includes(t.verse));
   const links=[...wordLinks(r.verses),...sourceLinks.get(r.href)??[]];
   return <section className="fb-imam" id={r.id} key={r.id}>
    <div><p className="fb-label">Imam {r.number} of 12</p>
     <h2>{r.person.name}</h2><p lang="ar" dir="rtl">{r.person.arabic}</p>
     <Link className="fb-study" href={r.person.href}>Biography and sources →</Link>
     <Link className="fb-study" href={r.person.href+"#life-quran"}>{r.id==="mahdi"?"Al-Qāʾim and the verses":"More verses in this life"} →</Link>
     <a className="fb-back" href="#imams">All twelve ↑</a>
    </div>
    <div>
     <h3>{r.title}</h3>
     <ul className="prophet-sources">{r.verses.map(v=><Passage key={v} value={v}/>)}</ul>
     <FeaturedVerse passage={r.verses[0]}/>
     <p>{r.reading}</p>
     <div className="fb-reflection"><h4>How far does the evidence go?</h4><p>{r.limit}</p></div>
     <details><summary>Check the sources ({r.sources.length})</summary>
      <ol>{r.sources.map(([label,url])=><li key={url}><a href={url}>{label} ↗</a></li>)}</ol>
     </details>
     <ImamVerseProvenance reading={r}/>
     <nav aria-label={"Related reading for "+r.person.name}>
      {keys.filter(key=>Object.hasOwn(notesByVerse,key)).map(key=><Link className="fb-study" key={"tafsir-"+key} href={"/quran/"+key.replace(":","/")+"/#tafsir"} prefetch={false}>Close reading · {key} →</Link>)}
      {book.filter(c=>r.chapters.includes(c.id)).map(c=><Link className="fb-study" key={c.id} href={chapterPath(c)} prefetch={false}>Book · {c.title} →</Link>)}
      {links.map(l=><Link className="fb-study" key={l.href} href={l.href} prefetch={false}>{l.label} →</Link>)}
      {scales.map(t=><Link className="fb-study" key={t.id} href={"/mizan/"+t.id+"/"} prefetch={false}>Mizan · {t.name} · {t.verse} →</Link>)}
     </nav>
    </div>
   </section>;
  })}
  <footer className="fb-fine"><p>Original AI reading guide · Scholarly review pending. Links to other studies identify shared verses or related questions. Each grade belongs to the particular report cited.</p>
   <Link href="/book/stories/">Quran story index →</Link></footer>
 </article>;
}
