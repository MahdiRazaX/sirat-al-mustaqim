import Link from "next/link";
import {prophetRecords} from "../../../lib/prophet-records";
import Guide from "./guide";
import "../prophets.css";
import "./guide.css";

export const metadata={
 title:"The Prophets and Imam Husayn · Quran and Karbala",
 description:"Follow the Quranic narratives into the evidence for Karbala. Compare historical reports, transmitted interpretations and thematic readings.",
 alternates:{canonical:"/prophets/husayn/"}
};
const names=Object.fromEntries(prophetRecords.map(p=>[p.id,p.name]));

export default async function Collection({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const path=typeof params.path==="string"&&params.path.length<32?params.path:"";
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
  <Guide key={path} initial={path} names={names}/>
  <footer className="prophet-note">
   <p>Original AI reading guide · Updated 1 January 2027 · <Link href="/methodology/">Methodology</Link> · <Link href="/licenses/">Editions and rights</Link></p>
   <p>These are research questions. Critical edition and transmission checks remain open. Each named grade belongs to the cited scholar and report. Read the original wording at the linked source.</p>
  </footer>
 </article>;
}
