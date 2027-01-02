import Link from "next/link";
import {prophetRecords} from "../../../lib/prophet-records";
import Guide from "./guide";
import {evidenceItems} from "../../../lib/prophet-evidence";
import {notesByVerse} from "../../../lib/verse-evidence";
import "../prophets.css";
import "./guide.css";

export const metadata={
 title:"The Prophets and Imam Husayn · Quran and Karbala",
 description:"Follow the Quranic narratives into the evidence for Karbala. Compare historical reports, transmitted interpretations and thematic readings.",
 alternates:{canonical:"/prophets/husayn/"}
};
const names=Object.fromEntries(prophetRecords.map(p=>[p.id,p.name]));
const refs=[...new Set(evidenceItems.flatMap(e=>e.verses))];
const covered=refs.filter(ref=>notesByVerse[ref]);

export default async function Collection({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const path=typeof params.path==="string"&&params.path.length<32?params.path:"";
 const focus=typeof params.evidence==="string"&&evidenceItems.some(e=>e.id===params.evidence)?params.evidence:"";
 return <article className="prophet-page karbala-guide">
  <header className="prophet-mast">
   <div><p className="prophet-label">Quran · Research collection</p>
    <h1>The Prophets and Imam Ḥusayn</h1></div>
   <span className="prophet-calligraphy" lang="ar" dir="rtl">الأنبياء والحسين</span>
   <p className="prophet-lead">How do the stories of the prophets illuminate Karbala? Trace a connection to Imam al-Ḥusayn ibn ʿAlī (peace be upon him) from the verse to the source that makes it.</p>
  </header>
  <nav className="prophet-links" aria-label="Around Karbala">
   <Link href="/book/">Read the illustrated book →</Link>
   <Link href="/book/prophets/">Browse 25 lives and Shīth</Link>
   <Link href="/book/salih-and-the-calf/">Ṣāliḥ and the calf</Link>
   <Link href="/book/imams/">The Twelve Imams</Link>
   <Link href="/timeline/household/husayn/">Life of al-Ḥusayn</Link>
   <Link href="/turath/stories/karbala/">The Karbala narrative</Link>
   <Link href="/calendar/readings/?event=ashura">ʿĀshūrāʾ</Link>
  </nav>
  <p className="hg-status">{covered.length} of {refs.length} distinct verses in these evidence questions have a standalone comparative reading. A note is not a finding that the verse was revealed about Karbala.</p>
  <Guide key={path+focus} initial={path} focus={focus} names={names} covered={covered}/>
  <footer className="prophet-note">
   <p>Original AI reading guide · Updated 2 January 2027 · <Link href="/methodology/">Methodology</Link> · <Link href="/licenses/">Editions and rights</Link></p>
   <p>These are research questions. Critical edition and transmission checks remain open. Each named grade belongs to the cited scholar and report. Read the original wording at the linked source.</p>
  </footer>
 </article>;
}
