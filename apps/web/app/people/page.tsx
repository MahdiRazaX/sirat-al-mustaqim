import Link from "next/link";
import {peopleGroups} from "../../lib/people-directory";

export const metadata={title:"People and biographies",alternates:{canonical:"/people/"}};
export default async function Directory({searchParams}:{searchParams:Promise<{q?:string}>}){
 const params=await searchParams;
 const q=typeof params.q==="string"?params.q.trim().slice(0,90):"";
 const groups=peopleGroups(q);
 const count=groups.reduce((n,g)=>n+g.items.length,0);
 return <article className="ve-index person-index">
  <Link href="/timeline/">← Timeline</Link>
  <header>
   <small>Turath · People</small>
   <h1>People and biographies</h1>
   <p>Find a person by name in English or Arabic. Open a life to read the accounts and check their sources.</p>
  </header>
  <form action="/people/" role="search">
   <label htmlFor="person-name">Name or title</label>
   <div><input id="person-name" name="q" type="search" dir="auto" defaultValue={q} placeholder="al-Qāʾim, Aisha, موسى…" maxLength={90}/><button>Search</button></div>
  </form>
  <p role="status">{count} {count===1?"person":"people"}{q&&<> found for “{q}” · <Link href="/people/">Clear search</Link></>}</p>
  {count===0&&<p>Try a shorter name or <Link href={"/explore/?q="+encodeURIComponent(q)}>search the research index</Link>.</p>}
  {!q&&<nav className="study-links" aria-label="Sections">{groups.map((g,i)=>
   <a key={g.name} href={"#people-"+i}>{g.name}</a>)}</nav>}
  {groups.map((g,i)=>g.items.length>0&&<section key={g.name} id={"people-"+i}>
   <h2>{g.name}</h2>
   <nav className="person-cards" aria-label={g.name}>{g.items.map(p=>
    <Link prefetch={false} key={p.href} href={p.href}>{p.name}<bdi lang="ar" dir="rtl">{p.arabic}</bdi></Link>)}</nav>
   {i===0&&<p><Link href="/prophets/muhammad/">Read the Prophet’s life through the Quran →</Link></p>}
   {i===2&&<p>Some figures receive only a brief mention. Each reading identifies the passages behind it. <Link href="/prophets/">See all 25 Quranic entries →</Link></p>}
  </section>)}
  <p><Link href="/turath/history/">Compare the accounts of five historical events →</Link></p>
 </article>;
}
