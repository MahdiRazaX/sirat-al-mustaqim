import Link from "next/link";
import {chaptersByVerse,chapterPath,verseKeys} from "../../../lib/book";
import {narrativeSurvey} from "../../../lib/book-survey";
import {prophetRecords} from "../../../lib/prophet-records";
import Survey from "./survey";
import {chapterFit} from "../../../lib/book-chapter-fit";
import {surveyAudits} from "../../../lib/book-survey-audits";

export const metadata={title:"Quran story index · The prophets and the Imams",alternates:{canonical:"/book/stories/"}};
const rows=narrativeSurvey.map(s=>{
 const keys=verseKeys(s.verses);
 const matches=Array.from(new Set(keys.flatMap(key=>chaptersByVerse.get(key)??[])));
 const lives=prophetRecords.filter(p=>s.lives.includes(p.id));
 return {...s,audit:surveyAudits[s.id],aliases:lives.map(p=>p.aliases+" "+p.arabic).join(" "),keys,
  matches:matches.map(c=>({title:c.title,href:chapterPath(c),shared:keys.find(k=>chaptersByVerse.get(k)?.includes(c))!,fit:chapterFit[s.id]?.[c.id]})),
  verseCount:keys.length,chapterCount:matches.length};
});
export default function Stories(){
 return <article className="fb-survey">
  <Link className="fb-back" href="/book/">← Back to the book</Link>
  <p className="fb-label">Research in progress</p>
  <h1>Quran story index</h1>
  <p>Explore {rows.length} selected accounts, from brief mentions to extended stories. Each question proposes a comparison with the Ahl al-Bayt. A chapter link means the readings share a verse. Read the individual topical-fit note before treating a chapter as an answer to the proposed question. A source comparison is a separate editorial audit. Neither constitutes independent scholarly verification.</p>
  <nav className="fb-shelf" aria-label="Connected collections">
   <Link href="/book/prophets/">25 prophetic lives →</Link><Link href="/turath/stories/karbala/">Karbala · 16 episodes →</Link><Link href="/book/imams/">Twelve Imams →</Link>
  </nav>
  <Survey rows={rows}/>
 </article>;
}
