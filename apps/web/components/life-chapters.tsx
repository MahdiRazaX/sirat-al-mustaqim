import Link from "next/link";
import {ImamVerseProvenance} from "./imam-verse-provenance";
import {notesByVerse} from "../lib/verse-evidence";
import {periodId,type LifeStory} from "../lib/life-stories";
import {readingsByPerson,guidesByPerson} from "../lib/reading-people";
import {studies} from "../lib/theme-studies";
import {researchGuides,guidePath} from "../lib/turath-paths";
import {imams} from "../lib/collection-index";
import {verseKeys} from "../lib/book";
import {type HouseholdPerson} from "../lib/household";

const toVerse=(v:string)=>"/quran/"+v.replace(":","/")+"/";
function Citations({refs,bio}:{refs:number[];bio:LifeStory}){
 return <details className="life-cites">
  <summary>Check {refs.length===1?"the source":refs.length+" sources"}</summary>
  <ul>{refs.map(n=>{
   const item=bio.sources[n-1];
   return <li key={n}><a href={item.url}>{item.name} ↗</a><span>{item.locator}</span></li>;
  })}</ul>
 </details>;
}
export function LifeChapters({p,bio}:{p:HouseholdPerson;bio:LifeStory}){
 return <section className="life-history" id="hh-life" aria-label="Life story">
  <nav aria-label="Life chapters">
   <p className="hh-eyebrow">In this life</p>
   {bio.periods.map((s,i)=><a href={"#"+periodId(i)} key={i}><span>{String(i+1).padStart(2,"0")}</span>{s.title}</a>)}
   <a href="#life-legacy">Legacy and open questions</a>
   <a href="#life-quran">Follow the verses →</a>
  </nav>
  <div>
   <p className="life-identity">{bio.identity}</p>
   {bio.periods.map((s,i)=><section key={s.title} id={periodId(i)}>
    <div className="hh-eyebrow">{s.when}</div>
    <h2>{s.title}</h2><p>{s.text}</p>
    {s.verses.length>0&&<nav className="life-verses" aria-label={"Read with "+s.title}><span>Read alongside</span>
     {s.verses.map(v=><Link key={v} href={toVerse(v)} prefetch={false}>{v}</Link>)}
    </nav>}
    <Citations refs={s.refs} bio={bio}/>
   </section>)}
   <section id="life-legacy"><h2>Legacy and open questions</h2><p>{bio.legacy}</p>
    <Citations refs={bio.legacyRefs} bio={bio}/>
    <a className="life-return" href="#hh-life">Back to {p.name} · Chapters ↑</a>
   </section>
  </div>
 </section>;
}

export function LifeQuran({p,bio}:{p:HouseholdPerson;bio:LifeStory}){
 const r=imams.find(i=>i.id===p.id);
 const readings=(readingsByPerson[p.id]??[]).flatMap(id=>studies.filter(s=>s.id===id));
 const books=(guidesByPerson[p.id]??[]).flatMap(id=>researchGuides.filter(g=>g.id===id));
 const focus:Record<string,string[]>={
  muhammad:["3:61","33:33"],fatima:["3:61","33:33"],ali:["3:61","33:33","5:55","2:124"],hasan:["3:61","33:33"],husayn:["3:61","33:33"],
  baqir:["5:55","21:105"],sadiq:["2:124","38:26","24:55"],rida:["3:61"],mahdi:["24:55","28:5","21:105","38:26"]
 };
 const selected=focus[p.id]??[];
 const commentaryRefs=[...new Set([...selected,...bio.periods.flatMap(period=>period.verses)])].filter(ref=>Boolean(notesByVerse[ref]));
 const passages=[...new Set([...selected,...bio.periods.flatMap(period=>period.verses),...p.verses,...(r?verseKeys(r.verses):[]),...readings.map(s=>s.verses[0])])];
 return <section id="life-quran" className="life-quran">
  <div className="hh-eyebrow">Quran · {p.name}</div>
  <h2>{p.id==="mahdi"?"Al-Qāʾim in the Quran and the reports":"Read the verses in context"}</h2>
  <p>{p.id==="mahdi"?"A letter attributed to the Imam uses the stories of Nūḥ and Yūsuf. A different question arises when earlier Imams are reported to have applied a verse to al-Qāʾim. Follow each claim back to its speaker.":"Some passages are cited in the reports. Others give context for comparing an event, a teaching or a decision. Each reading explains the connection."}</p>
  {r&&<div className="life-reading">
   <h3><Link href={r.href}>{r.title} →</Link></h3>
   <small>The Quran and the Twelve Imams · {r.verses.join(" · ")}</small>
   <p>{r.reading}</p><p className="life-limit">{r.limit}</p>
   <details className="life-cites"><summary>Check the reading</summary>
    <ul>{r.sources.map(([label,url])=><li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
   </details>
   <ImamVerseProvenance reading={r}/>
  </div>}
  {readings.length>0&&<div className="life-studies">{readings.map(s=><div key={s.id}>
   <small>{s.verses[0]} · {s.category}</small>
   <h3><Link prefetch={false} href={"/explore/"+s.id+"/"}>{s.title} →</Link></h3>
   <p>{s.argument}</p>
  </div>)}</div>}
  {commentaryRefs.length>0&&<><h3>Compare the commentaries</h3>
   <nav className="life-books" aria-label="Commentaries discussed in relation to this life">{commentaryRefs.map(ref=>
    <Link key={ref} href={toVerse(ref)+"#tafsir"} prefetch={false}>{ref} · {notesByVerse[ref].title} →</Link>)}</nav>
  </>}
  <h3>Open a verse</h3>
  <nav className="life-verses" aria-label="Verses across the biography">{passages.map(v=><Link key={v} prefetch={false} href={toVerse(v)}>{v}</Link>)}</nav>
  {books.length>0&&<><h3>Books and devotional readings</h3>
   <nav className="life-books" aria-label="Related Turath guides">{books.map(g=><Link key={g.id} href={guidePath(g)} prefetch={false}>{g.title} →<small>{g.author} · {g.locator}</small></Link>)}</nav></>}
 </section>;
}
