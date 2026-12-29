import Link from "next/link";
import Image from "next/image";
import {book,chapterPath,plate} from "../../../lib/book";
import {prophetRecords} from "../../../lib/prophet-records";
export const metadata={title:"The Prophets and Imam Ḥusayn",alternates:{canonical:"/book/prophets/"}};

export default function Prophets(){
 return <article className="fb-directory">
  <Link className="fb-back" href="/book/">← Illustrated book</Link>
  <header><p className="fb-label">25 Quranic lives · Related accounts</p>
   <h1>The Prophets and Imam Ḥusayn</h1>
   <p>Follow each life into the book. Some chapters trace an account of Karbala. Others explore how an Imam read a verse. A thematic comparison is the reader’s reflection.</p>
  </header>
  <nav className="fb-shelf" aria-label="Explore the accounts">
   <Link href="/book/stories/">Quran story index →</Link>
   <a href="#shith">Shīth in the reports ↓</a>
   <Link href="/prophets/husayn/">Evidence register →</Link>
  </nav>
  <ol className="fb-lives">{prophetRecords.map((p,i)=>{
   const rows=book.filter(c=>c.lives.includes(p.id));
   return <li key={p.id} id={p.id}>
    <Image src={plate(rows[0]).url} alt="" width={756} height={329} unoptimized/>
    <div><p className="fb-label">{String(i+1).padStart(2,"0")} · <Link href={"/prophets/"+p.id+"/"}>Read the life →</Link></p>
     <h2>{p.name}</h2>
     {rows.map(c=><Link key={c.id} prefetch={false} href={chapterPath(c)}>{c.title} → <small>{c.kind}</small></Link>)}
    </div>
   </li>;
  })}</ol>
  <section className="fb-other" id="shith">
   <p className="fb-label">Additional figures · Transmitted history</p>
   <h2>Shīth (Seth) and the trust of Ādam</h2>
   <p>Who would receive Ādam’s trust? In al-Ṣadūq’s account Ādam asks God for a worthy successor. God directs him to Shīth, also called Hibat Allāh. Ibn Kathīr relates through Ibn Isḥāq that Ādam passed on knowledge of the hours of worship to Shīth.</p>
   <p>The Quran tells of two sons in 5:27–31. It does not name Shīth. He is included here on the strength of the literary record alone, outside the 25 lives. Neither account establishes who succeeded the Prophet Muḥammad (peace and blessings be upon him and his family). Their chains remain to be assessed.</p>
   <a className="fb-study" href="https://najafdesertlibrary.com/book/كمال-الدين-وتمام-النعمة/v/1/p/242">Al-Ṣadūq · Kamāl al-dīn · ch. 22, p. 242, Ādam’s bequest ↗</a>
   <a className="fb-study" href="https://www.islamweb.net/ar/library/index.php?ID=18&amp;bk_no=59&amp;flag=1&amp;page=bookcontents">Ibn Kathīr · al-Bidāyah wa-l-nihāyah · vol. 1, death of Ādam and his bequest to Shīth ↗</a>
   <Link className="fb-study" href="/book/adam-arrow/">The two sons of Ādam · Quran 5:27–31 →</Link>
  </section>
  <footer className="fb-fine">Original AI reading guide · Symbolic illustrations · Scholarly review pending</footer>
 </article>;
}
