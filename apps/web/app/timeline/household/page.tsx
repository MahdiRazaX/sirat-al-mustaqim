import {EraNavigation} from "../era-navigation";
import Link from "next/link";
import {HouseholdDirectory} from "../../../components/household-directory";
import {biographies} from "../../../lib/household-evidence";
import "./household.css";

export const metadata={
 title:"The Prophet and his household · Fourteen lives",
 description:"Follow the fourteen Maʿṣūmīn in Twelver Shia tradition through their reported words, relationships and disputed dates.",
 alternates:{canonical:"/timeline/household/"}
};

export default function Household(){
 const rows=biographies.map(({id,title,place,milestone})=>({id,title,place,milestone}));
 return <div className="hh-page">
  <EraNavigation current="household"/>
  <nav className="hh-nav" aria-label="History"><Link href="/timeline/">← History and people</Link><Link href="/people/">All biographies</Link><Link href="/turath/stories/">Stories</Link><Link href="/turath/books/">Books</Link><Link href="/book/imams/">The Quran and the Twelve Imams</Link></nav>
  <header className="hh-intro">
   <div className="hh-eyebrow">Turath · Fourteen lives</div>
   <h1>The Prophet and his household <span lang="ar" dir="rtl">أهل البيت</span></h1>
   <p>Follow the fourteen Maʿṣūmīn of Twelver Shia tradition, from the Prophet’s early life in Mecca to the two occultations. Open a life to read its chapters, compare sources and trace the Quranic connections.</p>
  </header>
  <HouseholdDirectory rows={rows}/>
  <footer className="hh-foot">
   <h2>Reading this chronology</h2>
   <p>The order follows selected episodes. Some overlap. Dates mark the episode or a point in the life, with alternative accounts shown in each biography. Quran links include thematic comparisons.</p>
   <p>Original AI research · Twelver Shia perspective · 30 December 2026 · <Link href="/methodology/">How we decide</Link></p>
  </footer>
 </div>;
}

