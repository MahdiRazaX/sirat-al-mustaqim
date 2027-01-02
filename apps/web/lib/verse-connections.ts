import {chapters} from "./chapters";
import {versePath} from "./quran-reference";
import {readingsFor} from "./theme-studies";
import {researchGuides,devotionalReports} from "./turath-paths";
import {stories,storySources} from "./stories";
import {topics} from "./topics";
import type {VerseStudy} from "./verse-study";
import {events,historicalVerseRefs} from "./history";

export function adjacentVerse(s:number,v:number,step:1|-1) {
 const count=chapters[s-1]?.ayahCount;
 if(!count||v<1||v>count)return null;
 if(step===-1&&v===1)return s===1?null:{s:s-1,v:chapters[s-2].ayahCount};
 if(step===1&&v===count)return s===chapters.length?null:{s:s+1,v:1};
 return {s,v:v+step};
}

export const allVersePaths=()=>chapters.flatMap(c=>Array.from({length:c.ayahCount},(_,i)=>versePath(c.number,i+1)));
export const grammarURL=(ref:string,n:number)=>"https://corpus.quran.com/wordmorphology.jsp?location=("+ref+":"+n+")";

// Short original reading questions. Position keys use the named edition's tokens.
// These are editorial prompts, separate from the source text and third-party glosses.
export const wordNotes:Record<string,[string,string,string]>={
 "9:33:8":["ليظهره","To make it prevail","Compare 9:33, 48:28 and 61:9. What does the final object pronoun refer to? Does the purpose clause identify a future person?"],
 "48:28:8":["ليظهره","To make it prevail","Compare 9:33, 48:28 and 61:9. What does the final object pronoun refer to? Does the purpose clause identify a future person?"],
 "61:9:8":["ليظهره","To make it prevail","Compare 9:33, 48:28 and 61:9. What does the final object pronoun refer to? Does the purpose clause identify a future person?"],
 "1:6:1":["اهدنا","Guide us","Who is included in the plural request? Compare the preceding verse."],
 "1:6:2":["الصرط","The path","What does the next verse tell us about the people who follow it?"],
 "1:6:3":["المستقيم","Straight","Which quality does this word add to the path?"],
 "2:255:7":["القيوم","The Sustainer","Read the next clause about sleep. How does it develop this description?"],
 "2:255:42":["كرسيه","His seat","Which words describe its reach? Compare how commentators interpret the image."],
 "3:61:17":["وانفسنا","And ourselves","Compare ‘our sons’, ‘our women’ and ‘ourselves’. What can the pronoun tell us before we read the reports naming the participants?"],
 "3:61:20":["نبتهل","Let us invoke God earnestly","The verb is plural. Which two groups does the preceding summons bring together?"],
 "5:55:2":["وليكم","Your walī","Which sense of walī fits the surrounding verses? Compare protection, friendship and authority."],
 "24:35:7":["كمشكوة","Like a niche","Where does the comparison begin? Trace the objects from the niche inward."],
 "24:35:9":["مصباح","A lamp","How does the image change when the lamp is mentioned a second time?"],
 "24:35:12":["زجاجة","A glass vessel","Which object surrounds the lamp, and which is compared with a star?"],
 "33:33:20":["عنكم","From you","Compare the plural ending here with the address at the beginning of the verse. Which readings can account for the shift?"],
 "33:33:24":["ويطهركم","And purify you","Read the following noun aloud. What emphasis does this repetition add?"]
};

export function connectedVerse(ref:string,studies:VerseStudy[]){
 const direct=studies.filter(x=>x.surah+":"+x.ayah===ref);
 const debates=topics.filter(t=>t.verse===ref);
 const readings=readingsFor(ref);
 const ids=new Set([...debates.map(t=>t.id),...readings.map(r=>"reading-"+r.id)]);
 const guides=researchGuides.filter(e=>e.verses.includes(ref)||e.related.some(id=>ids.has(id)));
 const books=guides.filter(e=>e.category!=="Dua"&&e.category!=="Ziyarat");
 const prayers=guides.filter(e=>(e.category==="Dua"||e.category==="Ziyarat")&&!devotionalReports.includes(e));
 const episodes=stories.flatMap(s=>s.chapters.flatMap(c=>c.entries.filter(e=>e.verse===ref)
  .map(e=>({story:s.title,chapter:c.title,passage:e,href:"/turath/stories/"+s.id+"/#"+e.id}))));
 const timeline=events.filter(e=>ids.has(e[4])||historicalVerseRefs[e[5]]?.ref===ref);
 const reports=new Map<string,{url:string;title:string;from:string}>();
 function report(url:string,title:string,from:string){
  if(!/^https:\/\/(?:thaqalayn\.com\/hadith\/|sunnah\.com\/)/.test(url)||reports.has(url))return;
  reports.set(url,{url,title,from});
 }
 for(const d of direct)for(const r of d.references)report(r.url,r.work+" · "+r.locator,r.tradition);
 for(const r of readings)for(const [title,url] of r.sources)report(url,title,r.title);
 for(const e of episodes)for(const id of e.passage.sources){
  const source=storySources[id];
  report(source.url,source.title+" · "+source.locator,e.passage.title);
 }
 for(const r of guides){
  const pointer=r.locator.match(/^\d+\/\d+\/\d+\/\d+(?= · |$)/)?.[0];
  if(pointer&&r.url.startsWith("https://thaqalayn.com/"))report("https://thaqalayn.com/hadith/"+pointer,r.author+" · "+pointer,r.title);
 }
 return {direct,debates,readings,books,prayers,episodes,timeline,reports:Array.from(reports.values())};
}
