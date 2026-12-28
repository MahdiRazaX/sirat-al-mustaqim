import Link from "next/link";
import { Resume } from "../components/my-path";
import { Bookmarks } from "../components/bookmarks";
import { Opening } from "../components/opening";
import {topics} from "../lib/topics";
import {areas} from "../lib/reassessment";
import manifest from "../lib/library-works.json";
import { publicChapter, released } from "../lib/public-reader";

export const metadata={alternates:{canonical:"/"}};
const doors = [
  ["/quran/", "Quran", "القرآن", "Read in Arabic and English", "114 surahs · 6,236 verses"],
  ["/mizan/", "Mizan", "الميزان", "Compare Sunni and Twelver Shia readings", topics.length+" studies · "+areas.length+" subjects"],
  ["/turath/", "Turath", "التراث", "Find hadith, books and history", manifest.count.toLocaleString("en-US")+" report links"],
];

export default function Home() {
  const chapter=released ? publicChapter(1,null) : null;
  if(released && chapter?.verses.length!==7)throw Error("The opening chapter is incomplete");
  const initial=chapter && {
    configured:chapter.configured,status:chapter.status,source:chapter.source,
    verses:chapter.verses,english:chapter.english
  };
  return <>
    <div className="sirat-cover">
      <Opening initial={initial}/>
      <nav className="sirat-pillars" aria-label="Start here">
        <div>
          {doors.map(([url,title,arabic,description,detail])=>
            <Link key={url} href={url}>
              <span className="pillar-name">{title}<span lang="ar" dir="rtl">{arabic}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>
              </span>
              <span>{description}</span>
              <small>{detail}</small>
            </Link>)}
        </div>
      </nav>
    </div>
    <div className="page-container entrance">
      <Resume/>
      <nav className="rp-home" aria-label="Research and saved readings">
        <Link href="/research/">Guided readings →</Link>
        <Link href="/research/?view=explore">Explore history →</Link>
        <Link href="/research/?view=compare">Compare evidence →</Link>
        <Link href="/scholarship/">Review a study →</Link>
      </nav>
      <nav className="sirat-highlights dl-home" aria-label="Featured readings">
        <Link href="/dalalah/mubahilah/"><span className="eyebrow">Dalālah · 3:61</span>Who is included in “ourselves”? <span aria-hidden="true">→</span></Link>
        <Link href="/mizan/prophetic-choice/"><span className="eyebrow">Mizan · Succession</span>Who was to lead after the Prophet? <span aria-hidden="true">→</span></Link>
      </nav>
      <details className="home-directory"><summary>Browse all collections</summary>
      <nav className="dl-start" aria-label="Reading shortcuts">
        <div><h2>Read the Quran</h2>
          <Link href="/quran/1/">Al-Fātiḥah</Link><Link href="/quran/?ref=2:255">Ayat al-Kursi</Link>
          <Link href="/explore/">Verse and phrase index</Link>
        </div>
        <div><h2>Study an argument</h2>
          <Link href="/mizan/">All {topics.length} Mizan studies</Link>
          <Link href="/mizan/review/">Cumulative evidence review</Link>
          <Link href="/dalalah/">Dalālah · Word studies</Link>
          <Link href="/mizan/ghadir-khumm/">Ghadir Khumm</Link>
        </div>
        <div><h2>Follow the sources</h2>
          <Link href="/turath/hadith/">Search hadith</Link>
          <Link href="/turath/stories/">Read the stories</Link>
          <Link href="/timeline/">Timeline and biographies</Link>
        </div>
      </nav>
      </details>
      <Bookmarks/>
      <aside className="perspective-note">
        <p>Our starting point is Twelver Shia. Each debate compares Sunni and Twelver Shia sources. AI wrote and checked the arguments. Independent scholarly review is pending.</p>
        <Link href="/methodology/">How we decide</Link>
      </aside>
    </div>
  </>;
}
