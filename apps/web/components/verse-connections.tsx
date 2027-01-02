"use client";

import type {ReaderEvidence} from "./quran-reader";
import {storiesForVerse,storyPath} from "../lib/quran-stories";
import Link from "next/link";
import {useEffect,useState} from "react";
import {type VerseStudy} from "../lib/verse-study";
import {type Guide,guidePath} from "../lib/turath-paths";
import {householdFor} from "../lib/household";
import {connectedVerse,grammarURL,wordNotes} from "../lib/verse-connections";
import {tokenize} from "../lib/text-study";
import {Commentaries,WordLinks} from "./explore-entry";
import {ContextLinks,ManuscriptLinks,WordNotes} from "./study-guide";

type Verse={surah:number;ayah:number;text:string;textSha256:string};
type Connections=ReturnType<typeof connectedVerse>;

function WordStudy({verse,selected,select}:{verse:Verse;selected:number;select:(index:number)=>void}){
 const ref=verse.surah+":"+verse.ayah;
 const tokens=tokenize({...verse,en:""});
 const position=selected>=0&&selected<tokens.length?selected:
  Math.max(0,tokens.findIndex((t,i)=>wordNotes[ref+":"+(i+1)]?.[0]===t.key));
 const current=tokens[position];
 if(!current)return null;
 const note=wordNotes[ref+":"+(position+1)];
 const match=note?.[0]===current.key;
 return <section className="vr-words">
  <h2>Word by word</h2>
  <p>Choose a word to trace its written form in the Quran.</p>
  <div lang="ar" dir="rtl" className="vr-tokens" role="group" aria-label="Arabic words">
   {tokens.map((t,i)=><button key={i} type="button" aria-pressed={i===position} onClick={()=>select(i)}>{t.form}</button>)}
  </div>
  <div className="vr-word" aria-live="polite">
   <div><small>Word {position+1} of {tokens.length}</small><bdi lang="ar" dir="rtl">{current.form}</bdi></div>
   <div>{match&&<><h3>{note[1]}</h3><p>{note[2]}</p></>}
    <div className="vr-links"><Link prefetch={false} href={"/explore/?word="+encodeURIComponent(current.key)}>Find this form</Link>
     <a href={grammarURL(ref,position+1)}>Meaning and grammar ↗</a></div>
    <small>Word position lookup · Quranic Arabic Corpus. Check the Arabic for differences in word boundaries.</small>
   </div>
  </div>
  <Link prefetch={false} href={"/explore/?ref="+ref}>Compare letters, phrases and parallel verses →</Link>
 </section>;
}
function Guides({guides,verse}:{guides:Guide[];verse:string}){
 return <div className="vr-catalogue">{guides.map(g=><article key={g.id}>
  <small>{g.category} · {g.verses.includes(verse)?"Verse comparison":"Through a related study"}</small>
  <h3><Link prefetch={false} href={guidePath(g)}>{g.title} →</Link></h3>
  <p>{g.description}</p><a href={g.url}>{g.locator} ↗</a>
 </article>)}</div>;
}
function Studies({connections:c}:{connections:Connections}){
 return <>{c.debates.map(d=><article className="vr-study" key={d.id}>
   <h3><Link prefetch={false} href={"/mizan/"+d.id+"/"}>{d.name} →</Link></h3>
   <p>{c.direct.find(x=>x.id===d.id)?.title}</p>
   <div className="vr-links"><Link prefetch={false} href={"/mizan/"+d.id+"/#"+d.id+"-matrix"}>Mizan scale</Link>
    <Link prefetch={false} href={"/turath/#"+d.id+"-sources"}>Turath evidence</Link>
    <Link prefetch={false} href={"/turath/dossiers/"+d.id+"/"}>Evidence dossier</Link>
    <Link prefetch={false} href={"/research/?view=compare&study="+d.id}>Compare readings</Link>
    <Link prefetch={false} href={"/contribute/?study="+d.id}>Add a source or story</Link></div>
  </article>)}
  {c.readings.map(r=><article key={r.id} className="vr-study">
   <h3><Link prefetch={false} href={"/explore/"+r.id+"/"}>{r.title} →</Link></h3>
   <p>{r.scene}</p>
   <details><summary>Compare the two readings</summary>
    <p><strong>Twelver Shia</strong> · {r.shia}</p>
    <p><strong>Sunni</strong> · {r.sunni}</p><p><strong>Limits</strong> · {r.limit}</p>
    <small>AI research · {r.verses.join(" · ")}</small>
    <nav className="vr-links">{r.sources.map(([name,url])=><a key={name+url} href={url}>{name} ↗</a>)}</nav>
   </details>
  </article>)}</>;
}
export function VerseConnections({verse,studies,witnesses,contexts,journeys,evidence}:{evidence?:ReaderEvidence;journeys?:React.ReactNode;verse:Verse;studies:VerseStudy[];witnesses:unknown;contexts:unknown}){
 const ref=verse.surah+":"+verse.ayah;
 const c=connectedVerse(ref,studies);
 const narratives=storiesForVerse(ref);
 const people=householdFor({verse:ref});
 const [active,setActive]=useState("study");
 const [selected,setSelected]=useState(-1);
 const tabs=[
  ["study","Study",true],["words","Words",true],["tafsir","Tafsir",true],
  ["hadith","Hadith",c.reports.length||!!evidence?.reports],["history","History",c.episodes.length+c.timeline.length+people.length],
  ["books","Books",c.books.length],["prayers","Duas & ziyarat",c.prayers.length]
 ] as const;
 useEffect(()=>{
  const read=()=>{
   const url=new URL(window.location.href);
   const position=url.searchParams.get("position");
   setSelected(position&&/^[1-9]\d{0,3}$/.test(position)?Number(position)-1:-1);
   setActive(url.hash.slice(1)||"study");
  };
  const frame=requestAnimationFrame(read);
  window.addEventListener("hashchange",read);
  window.addEventListener("popstate",read);
  return ()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener("hashchange",read);
   window.removeEventListener("popstate",read);
  };
 },[]);
 const shown=tabs.some(([id,,show])=>show&&id===active)?active:"study";
 const select=(key:string)=>{
  setActive(key);
  const hash="#"+key;
  if(window.location.hash!==hash)window.history.replaceState(window.history.state,"",hash);
 };
 // Use the same one-based position as the grammar link. Preserve the current
 // history entry so Back from a source restores the tab and the exact word.
 const selectWord=(index:number)=>{
  const url=new URL(window.location.href);
  url.searchParams.set("position",String(index+1));
  url.hash=shown;
  setSelected(index);
  window.history.replaceState(window.history.state,"",url);
 };
 const words=<WordStudy verse={verse} selected={selected} select={selectWord}/>;
 const first=c.episodes[0];
 const count=c.debates.length+c.readings.length;
 return <div className="vr-explore" id="research">
  <nav aria-label="Explore this verse" className="vr-tabs">
   {tabs.map(([id,title,show])=>show?<button id={id} key={id} type="button" aria-pressed={shown===id} onClick={()=>select(id)}>{title}</button>:null)}
  </nav>
  <div className="vr-content" key={shown}>
   {shown==="study"&&<>
    <div className="vr-split">
     <section>
      <div className="vr-caption">Quran · {ref}</div>
      <h2>{count?"Read alongside this verse":"Explore this verse"}</h2>
      {evidence?.title&&<button type="button" className="vr-row ve-jump" onClick={()=>select("tafsir")}>Compare the commentaries · {evidence.title} →</button>}
      <Studies connections={c}/>
      {["9:33","48:28","61:9"].includes(ref)&&<div className="vr-links"><Link href="/dalalah/religion-promise/">Compare the purpose clause in three surahs →</Link></div>}
      {journeys}
      {!count&&<p>Start with the wording and its context. Follow a word through the Quran, then compare how different commentators read this passage.</p>}
      <ContextLinks contexts={contexts} surah={verse.surah} ayah={verse.ayah}/>
      <ManuscriptLinks witnesses={witnesses} surah={verse.surah} ayah={verse.ayah}/>
      {!count&&words}
     </section>
     <aside>
      {!!narratives.length&&<><div className="vr-caption">Quran stories</div>
       {narratives.map(s=><Link key={s.id} className="vr-row" prefetch={false} href={storyPath(s.id)}>{s.title} · {s.subtitle} →</Link>)}</>}
      <div className="vr-caption">Turath · Further reading</div>
      {first&&<><h3><a href={first.href}>{first.story} →</a></h3><p>{first.passage.title}</p></>}
      {people.length>0&&<nav className="vr-links" aria-label="People in related accounts">{people.map(p=><Link prefetch={false} href={p.href} key={p.id}>{p.name}</Link>)}</nav>}
      {c.books.length>0&&<><h3>Shia library</h3>{c.books.slice(0,3).map(b=><Link key={b.id} className="vr-row" prefetch={false} href={guidePath(b)}>{b.title} →</Link>)}</>}
      {c.prayers.length>0&&<><h3>Devotional readings</h3>{c.prayers.slice(0,2).map(b=><Link className="vr-row" key={b.id} prefetch={false} href={guidePath(b)}>{b.title} →</Link>)}</>}
      {c.reports.length>0&&<button className="vr-row" type="button" onClick={()=>select("hadith")}>Compare {c.reports.length} report {c.reports.length===1?"link":"links"} →</button>}
      <button className="vr-row" onClick={()=>select("tafsir")}>{evidence?.tafsir?"Read the commentary and objections":"View six tafsir lookups"} →</button>
      <Link className="vr-row" prefetch={false} href={"/explore/?ref="+ref}>Words and parallel verses →</Link>
     </aside>
    </div>
   </>}
   {shown==="words"&&<>{words}<div className="vr-links"><WordLinks verse={ref}/></div>{c.direct.map(d=><WordNotes key={d.id} study={d} verse={verse}/>)}</>}
   <section hidden={shown!=="tafsir"} className="ve-tab"><h2>Commentaries on {ref}</h2>
    <Link className="vr-row" href="/quran/tafsir/" prefetch={false}>Browse the tafsir index →</Link>
    {evidence?.tafsir}
    {!!evidence?.count&&<small>Each question opens a study. The findings are AI analysis. Follow the edition links to check the commentaries.</small>}
    {c.readings.map(s=><Link key={s.id} href={"/explore/"+s.id+"/"} className="vr-row">Comparative reading · {s.title} →</Link>)}
    {c.debates.map(d=><Link key={d.id} href={"/turath/dossiers/"+d.id+"/"} className="vr-row">Evidence dossier · {d.name} →</Link>)}
    <h3>Look up the passage</h3>
    <Commentaries verse={ref}/>
    <Guides guides={c.books.filter(b=>b.category==="Tafsir")} verse={ref}/></section>
   <section hidden={shown!=="hadith"} className="ve-tab"><h2>Reports in the related studies</h2>
    {evidence?.reports}
    <p>These citations come from connected readings and historical accounts. Some concern the same theme without mentioning this verse.</p>
    <div className="vr-catalogue">{c.reports.map(r=><article key={r.url}>
     <small>{r.from}</small><h3><a href={r.url}>{r.title} ↗</a></h3>
     {r.url.startsWith("https://thaqalayn.com/hadith/")&&<Link prefetch={false} href={"/turath/library/?q="+r.url.split("/hadith/")[1]}>Arabic and English →</Link>}
    </article>)}</div></section>
   {shown==="history"&&<section><h2>People and events</h2>
    <nav className="vr-links">{people.map(p=><Link prefetch={false} key={p.id} href={p.href}>{p.name}</Link>)}<Link href="/timeline/household/">The household →</Link></nav>
    {c.timeline.map(([date,title,,,,anchor,key])=><div key={anchor}><Link className="vr-row" href={"/timeline/#"+anchor}>{date} · {title}</Link>{key&&<Link className="vr-row" href={"/turath/history/#"+key}>Compare historical accounts · {title} →</Link>}</div>)}
    {c.episodes.map(e=><article key={e.href} className="vr-study">
     <small>{e.story} · {e.chapter}</small><h3><a href={e.href}>{e.passage.title} →</a></h3>
     <p>{e.passage.narrative}</p><a href={e.href}>Compare accounts and sources →</a></article>)}
    {!!c.episodes.length&&<small>AI historical readings · Compare each account with the cited edition.</small>}
   </section>}
   {(shown==="books"||shown==="prayers")&&<section><h2>{shown==="books"?"Books and commentaries":"Duas and ziyarat"}</h2>
    <p>These are suggested comparisons. A shared theme alone cannot establish why a verse was revealed.</p>
    <Guides guides={shown==="books"?c.books:c.prayers} verse={ref}/></section>}
  </div>
 </div>;
}

