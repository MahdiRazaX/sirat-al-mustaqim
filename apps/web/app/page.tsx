import Link from "next/link";
import { Bookmarks } from "../components/bookmarks";
import { Opening } from "../components/opening";
import { TopicList } from "../components/topic-list";
import manifest from "../lib/library-works.json";
import { publicChapter, released } from "../lib/public-reader";

export const metadata={alternates:{canonical:"/"}};
const doors = [
  ["/quran/", "Quran", "القرآن", "Read in Arabic and English", "114 surahs · 6,236 verses"],
  ["/mizan/", "Mizan", "الميزان", "Weigh the arguments", "100 studies · 7 subjects"],
  ["/turath/", "Turath", "التراث", "Trace a claim to its source", manifest.count.toLocaleString("en-US")+" report links"],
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
      <Bookmarks/>
      <nav className="sirat-highlights" aria-label="Featured readings">
        <Link href="/explore/"><span className="eyebrow">Research index</span>Explore the Quran by verse <span aria-hidden="true">→</span></Link>
        <Link href="/turath/stories/mubahilah/"><span className="eyebrow">Living history</span>Who came to Mubāhalah? <span aria-hidden="true">→</span></Link>
      </nav>
      <nav className="study-links" aria-label="Reading shortcuts">
        <Link href="/quran/1/">Al-Fātiḥah</Link>
        <Link href="/quran/?ref=2:255">Ayat al-Kursi</Link>
        <Link href="/mizan/ghadir-khumm/">Ghadir Khumm</Link>
        <Link href="/turath/hadith/">Search hadith</Link>
        <Link href="/turath/library/">Twelver report index</Link>
        <Link href="/turath/history/">Five historical comparisons</Link>
        <Link href="/timeline/">Timeline and biographies</Link>
      </nav>
      <Link className="succession-feature" href="/mizan/prophetic-choice/">
        <span><small>Succession · A cumulative assessment</small><strong>Who was to lead after the Prophet?</strong></span>
        <span>Test the evidence →</span>
      </Link>
      <section aria-labelledby="studies-title" className="front-topics">
        <p className="section-kicker">Mizan</p><h2 id="studies-title">Debates by topic</h2>
        <p>Compare the evidence for each reading and see which questions remain open.</p>
        <Link className="review-index-link" href="/mizan/verdicts/">Read the 16 cumulative verdicts →</Link>
        <details className="all-home-studies">
          <summary>Browse all 100 studies</summary>
          <TopicList/>
        </details>
      </section>
      <aside className="perspective-note">
        <p>Our starting point is Twelver Shia. Each debate compares Sunni and Twelver Shia sources. AI wrote and checked the arguments. Independent scholarly review is pending.</p>
        <Link href="/methodology/">How we decide</Link>
      </aside>
    </div>
  </>;
}
