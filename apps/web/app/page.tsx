import Link from "next/link";
import { TopicList } from "../components/topic-list";
import { VerseJump } from "../components/verse-jump";

export const metadata={alternates:{canonical:"/"}};
const doors = [
  ["/quran/", "Read the Quran", "114 surahs in Arabic and English", "القرآن"],
  ["/mizan/", "Compare debates", "100 studies · five evidence views", "الميزان"],
  ["/turath/#archive", "Explore sources", "Sunni and Twelver Shia texts", "التراث"],
];

export default function Home() {
  return <>
    <section className="front" aria-labelledby="home-title">
      <svg className="lattice" aria-hidden="true" width="100%" height="100%">
        <defs><pattern id="octagon" width="96" height="96" patternUnits="userSpaceOnUse">
          <path stroke="currentColor" fill="none" d="M14 14H82V82H14ZM48 0L96 48L48 96L0 48ZM0 0H20L48 28L76 0H96V20L68 48L96 76V96H76L48 68L20 96H0V76L28 48L0 20Z"/>
        </pattern></defs><rect width="100%" height="100%" fill="url(#octagon)"/>
      </svg>
      <div className="page-container">
        <div><h1 id="home-title">Ṣirāṭ al-Mustaqīm</h1>
          <p>“Guide us to the Straight Path.” <Link href="/quran/?ref=1:6">Al-Fātiḥah · 1:6</Link></p>
        </div>
        <p className="calligraphy" lang="ar" dir="rtl">الصراط المستقيم</p>
      </div>
    </section>
    <div className="page-container entrance">
      <nav className="doors" aria-label="Start here">{doors.map(([url, title, description, arabic]) =>
        <Link key={url} href={url}><span lang="ar" dir="rtl">{arabic}</span><strong>{title} <span aria-hidden="true">→</span></strong><small>{description}</small></Link>
      )}</nav>
      <div className="quick-find"><VerseJump id="home-search" label="Find a surah, verse or topic" topics/>
        <div><Link href="/quran/1/">Al-Fātiḥah</Link><Link href="/quran/?ref=2:255">Ayat al-Kursi</Link><Link href="/mizan/ghadir-khumm/">Ghadir Khumm</Link></div>
      </div>
      <nav className="study-links" aria-label="More from Turath"><Link href="/turath/hadith/">Search hadith</Link><Link href="/turath/history/">Five historical comparisons</Link><Link href="/timeline/">Timeline and biographies</Link></nav>
      <Link className="succession-feature" href="/mizan/prophetic-choice/">
        <span><small>Succession · A cumulative assessment</small><strong>Who was to lead after the Prophet?</strong></span>
        <span>Test the evidence →</span>
      </Link>
      <section aria-labelledby="studies-title" className="front-topics">
        <p className="section-kicker">Mizan</p><h2 id="studies-title">Debates by topic</h2>
        <p>See which argument wins, why it wins and what could change the verdict.</p>
        <Link className="review-index-link" href="/mizan/verdicts/">Read the 16 cumulative verdicts →</Link>
        <TopicList/>
      </section>
      <aside className="perspective-note">
        <p>Our starting point is Twelver Shia. Each debate compares Sunni and Twelver Shia sources. AI wrote and checked the arguments. Independent scholarly review is pending.</p>
        <Link href="/methodology/">How we decide</Link>
      </aside>
    </div>
  </>;
}
