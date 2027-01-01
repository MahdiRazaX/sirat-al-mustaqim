import {momentsByVerse} from "../lib/life-stories";
import {verseLinks} from "../lib/collection-index";
import {ReadingLinks as RelatedReadings} from "./reading-links";
import {BookLinks} from "./book-links";
import {narrativeSurvey} from "../lib/book-survey";
import {chaptersByVerse,verseKeys} from "../lib/book";
import Link from "next/link";
import {prophetRecords} from "../lib/prophet-records";
import {topics} from "../lib/topics";
import {guideComparisonsByVerse} from "../lib/guide-comparisons";
import {verseReference,westernDigits} from "../lib/quran-reference";
import {dates,calendarLink,hijriLabel,linkedDate} from "../lib/calendar-index";
import {normalizeReading} from "../lib/hijri";
import {passageBounds} from "../app/prophets/references";

import {readingPaths} from "../lib/prophet-paths";
import {furtherPassages} from "../lib/prophet-passages";

const questions=new Map<string,typeof narrativeSurvey>();
for(const entry of narrativeSurvey)for(const key of verseKeys(entry.verses)){
 questions.set(key,[...(questions.get(key)??[]),entry]);
}
const index=new Map<string,typeof readingPaths>();
for(const path of readingPaths){
 for(const passage of furtherPassages[path.id]){
  const {surah,first,last}=passageBounds(passage);
  for(let i=first;i<=last;i++){
   const key=surah+":"+i;
   index.set(key,[...(index.get(key)??[]),path]);
  }
 }
}
function ReadingLinks({items}:{items:typeof readingPaths}){
 if(!items.length)return null;
 return <div className="cross-dates"><p>The Prophets and Imam Ḥusayn · Related reading</p>
  {items.map(item=><Link key={item.id} href={"/prophets/husayn/?path="+item.id} prefetch={false}>{item.title} →</Link>)}
 </div>;
}

function inPassage(ref:string,passage:string){
 const verse=verseReference(ref);
 const {surah,first,last}=passageBounds(passage);
 return verse?.surah===surah&&first<=verse.ayah&&verse.ayah<=last;
}

type Connections={person?:string;event?:string;study?:string;prophet?:string;verse?:string};
export function CalendarLinks({person,event,study,prophet,verse}:Connections){
 const items=dates.filter(d=>(person&&d.people?.includes(person))||(event&&d.event===event)
   ||(study&&d.studies?.includes(study))||(prophet&&d.prophets?.includes(prophet))||(verse&&d.verses?.includes(verse)));
 if(!items.length)return null;
 return <div className="cross-dates">
  <p>In the Islamic calendar</p>
  {items.map(d=><Link key={d.id} href={calendarLink(d.id)} prefetch={false}>{hijriLabel(d)} · {d.title} →</Link>)}
 </div>;
}

export function ProphetConnections({id}:{id:string}){
 const life=prophetRecords.find(p=>p.id===id);
 if(!life)return null;
 const related=topics.filter(t=>life.chapters.some(c=>c.passages.some(p=>inPassage(t.verse,p))));
 const companions=prophetRecords.filter(p=>p.id!==id&&p.chapters.some(c=>c.passages.some(v=>{
  const {surah,first,last}=passageBounds(v);
  return life.chapters.some(other=>other.passages.some(ref=>{
   const b=passageBounds(ref);
   return b.surah===surah&&b.first<=last&&b.last>=first;
  }));
 })));
 return <div className="cross-reading">
  {id==="muhammad"&&<nav className="prophet-links" aria-label="The Prophet in Turath">
   <Link href="/timeline/household/muhammad/">Biography and sources →</Link>
   <Link href="/turath/stories/prophet/">Read the illustrated account →</Link>
  </nav>}
  {companions.length>0&&<div className="cross-dates"><p>Lives that share these passages</p>
   {companions.map(p=><Link key={p.id} prefetch={false} href={"/prophets/"+p.id+"/"}>{p.name} →</Link>)}
  </div>}
  {related.length>0&&<div className="cross-dates"><p>Studies on these verses</p>
   {related.map(t=><Link key={t.id} prefetch={false} href={"/mizan/"+t.id+"/"}>{t.name} · {t.verse} →</Link>)}
  </div>}
  <BookLinks prophet={id}/>
  <ReadingLinks items={readingPaths.filter(item=>item.lives.includes(id))}/>
  <CalendarLinks prophet={id}/>
 </div>;
}

export function VerseJourneys({verse}:{verse:string}){
 const links=prophetRecords.flatMap(p=>p.chapters.flatMap((c,i)=>
  c.passages.some(ref=>inPassage(verse,ref))?[{href:"/prophets/"+p.id+"/#chapter-"+(i+1),name:p.name+" · "+c.title}]:[]));
 const moments=momentsByVerse.get(verse);
 const comparisons=guideComparisonsByVerse.get(verse);
 if(!comparisons&&!moments&&!links.length&&!verseLinks.has(verse)&&!questions.has(verse)&&!chaptersByVerse.has(verse)&&!index.has(verse)&&!dates.some(d=>d.verses?.includes(verse)))return null;
 return <div className="cross-verse">
  <RelatedReadings items={moments} label="Read in the biographies · Context and reported uses"/>
  <BookLinks verse={verse}/>
  <RelatedReadings items={comparisons} label="Turath · Comparative guide readings (thematic links)"/>
  <RelatedReadings items={verseLinks.get(verse)} label="Karbala and the Imams · Related readings"/>
  {links.length>0&&<div className="cross-dates"><p>Lives of the Prophets</p>
   {links.map(l=><Link key={l.href} href={l.href} prefetch={false}>{l.name} →</Link>)}
  </div>}
  <ReadingLinks items={index.get(verse)??[]}/>
  {questions.has(verse)&&<div className="cross-dates"><p>Quran story index · Research questions</p>
   {questions.get(verse)?.map(row=><Link key={row.id} href={"/book/stories/#"+row.id} prefetch={false}>{row.title} →</Link>)}
  </div>}
  <CalendarLinks verse={verse}/>
 </div>;
}

export function TimeSearch({query,peopleListed=false}:{query:string;peopleListed?:boolean}){
 const term=normalizeReading(westernDigits(query)).replace(/^prophet /,"");
 if(term.length<2||verseReference(query))return null;
 const lives=prophetRecords.filter(p=>(!peopleListed||p.id==="muhammad"||term.length<3)&&[p.id,p.name,p.arabic,p.aliases].some(n=>normalizeReading(n).split(" ").includes(term)||normalizeReading(n)===term));
 const days=dates.filter(d=>linkedDate(d).terms.includes(term));
 const collection=["hussain","husayn","husain","hussein","karbala","الحسين","كربلاء","the prophets and imam husayn","imam husayn","imam hussain"].includes(term);
 if(!lives.length&&!days.length&&!collection)return <BookLinks query={query}/>;
 return <section className="cross-dates" aria-label="Lives and dates">
  <BookLinks query={query}/>
  <p>Lives and dates</p>
  {collection&&<Link href="/prophets/husayn/">The Prophets and Imam Ḥusayn →</Link>}
  {lives.map(p=><Link key={p.id} href={"/prophets/"+p.id+"/"}>Life of {p.name} →</Link>)}
  {days.slice(0,4).map(d=><Link key={d.id} href={calendarLink(d.id)} prefetch={false}>{hijriLabel(d)} · {d.title} →</Link>)}
  {days.length>4&&<Link href="/calendar/readings/?view=list">Browse all dates →</Link>}
 </section>;
}
