import Link from "next/link";
import {notesById,primaryFor,termPath} from "../lib/words";
import {topics} from "../lib/topics";
import {readerURL} from "../lib/quran-reference";
import {studies,readingsFor} from "../lib/theme-studies";
import {evidenceKey} from "../lib/evidence-search";

export const themeIndex="/explore/";
export function matchingReadings(query:string){
  const q=evidenceKey(query);
  return studies.filter(s=>{
    const hay=evidenceKey([s.title,s.category,s.word,s.search,...s.verses,s.shia,s.sunni,s.argument,...s.sources.map(v=>v[0])].join(" "));
    return q&&q.split(" ").every(t=>/\p{Script=Arabic}/u.test(t)?hay.includes(t):hay.split(" ").includes(t));
  });
}
export function verseLinks(ref:string){
 const [chapter,verse]=ref.split(":");
 return [
  ["Nūr al-Qurʾān","https://thaqalayn.com/quran/"+chapter+"/"+verse],
  ["Al-Mīzān","https://holyquran.net/tafseer/view.php?book=almizan&ch="+chapter+"&vr="+verse],
  ["Majmaʿ al-Bayān","https://holyquran.net/tafseer/view.php?book=majma&ch="+chapter+"&vr="+verse],
  ["Al-Tibyān","https://holyquran.net/tafseer/view.php?book=tebyan&ch="+chapter+"&vr="+verse],
  ["Ibn Kathīr","https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"],
  ["Al-Ṭabarī","https://quran.ksu.edu.sa/tafseer/tabary/sura"+chapter+"-aya"+verse+".html"]
 ] as const;
}
export function Commentaries({verse}:{verse:string}){
 const list=verseLinks(verse);
 return <div className="exegetes">
  {["Twelver Shia","Sunni"].map((label,i)=><div key={label}><strong>{label}</strong>
    <nav aria-label={label+" commentary on "+verse}>{(i===0?list.slice(0,4):list.slice(4)).map(([name,url])=><a href={url} key={name}>{name} ↗</a>)}</nav></div>)}
  <p>These links request the passage from each publisher. Some editions discuss several verses together. A link alone makes no claim about the author’s interpretation.</p>
 </div>;
}
export function WordLinks({verse}:{verse:string}){
 const focus=primaryFor(verse).map(([k])=>k);
 const studyNotes=topics.filter(t=>t.verse===verse&&notesById.has(t.id));
 const keys=focus.length?focus:studyNotes.slice(0,1).map(t=>t.id);
 const more=studyNotes.filter(t=>!keys.includes(t.id));
 return <>{keys.map(k=><Link prefetch={false} key={k} href={termPath(k)}>Dalālah · <bdi lang="ar" dir="rtl">{notesById.get(k)?.form}</bdi> · {notesById.get(k)?.gloss} →</Link>)}
   {more.length>0&&<details className="dl-fold"><summary>More on {verse} · {more.length} {more.length===1?"note":"notes"}</summary>
     <div className="dl-links">{more.map(t=><Link prefetch={false} key={t.id} href={termPath(t.id)}>{t.name} · {notesById.get(t.id)?.gloss} →</Link>)}</div>
   </details>}
 </>;
}
export function StudyEntry({refKey,expand}:{refKey:string;expand:boolean}){
 const matches=readingsFor(refKey);
 return <div className="verse-study-access">
  <WordLinks verse={refKey}/>
  {matches.map(item=><Link key={item.id} prefetch={false} href={themeIndex+item.id+"/"}>{item.title} →</Link>)}
  <Link prefetch={false} href={"/quran/"+refKey.replace(":","/")+"/"}>Study {refKey} · Words and sources →</Link>
  {expand&&<Link prefetch={false} href={themeIndex+"?ref="+refKey}>{expand?"Explore words, letters and parallel verses":"Study "+refKey} →</Link>}
  {expand&&<details><summary>Compare six commentaries</summary><Commentaries verse={refKey}/></details>}
 </div>;
}
export function RelatedMizan({ids}:{ids:string[]}){
 return <nav className="fw-back">{ids.map(id=>{
   const topic=topics.find(t=>t.id===id);
   return topic?<Link prefetch={false} href={"/mizan/"+id+"/"} key={id}>{topic.name} →</Link>:null;
 })}</nav>;
}
export function QuranLink({verse}:{verse:string}){
 const [s,v]=verse.split(":").map(Number);
 return <Link prefetch={false} href={readerURL(s,v)}>Quran {verse}</Link>;
}
