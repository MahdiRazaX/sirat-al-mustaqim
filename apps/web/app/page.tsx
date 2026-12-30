import {Upcoming} from "../components/upcoming";
import Link from "next/link";
import { Resume } from "../components/my-path";
import { Bookmarks } from "../components/bookmarks";
import { Opening } from "../components/opening";
import { topics } from "../lib/topics";
import { areas } from "../lib/reassessment";
import manifest from "../lib/library-works.json";
import { publicChapter, released } from "../lib/public-reader";

export const metadata = { alternates: { canonical: "/" } };

const doors = [
  ["/quran/", "Quran", "القرآن", "Read in Arabic and English", "114 surahs · 6,236 verses"],
  ["/mizan/", "Mizan", "الميزان", "Compare Sunni and Twelver Shia readings", topics.length + " studies · " + areas.length + " subjects"],
  ["/turath/", "Turath", "التراث", "Find hadith, books and history", manifest.count.toLocaleString("en-US") + " report links"],
  ["/research/", "Research", "البحث", "Follow a guided reading", "Timelines · Evidence maps"],
];

const journey = [
  ["/quran/3/61/", "Read verse 3:61"],
  ["/dalalah/mubahilah/", "Study the word anfusanā"],
  ["/mizan/mubahilah/", "Compare the arguments"],
  ["/turath/dossiers/mubahilah/", "Open the evidence dossier"],
];

export default function Home() {
  const chapter = released ? publicChapter(1, null) : null;
  if (released && chapter?.verses.length !== 7) throw Error("The opening chapter is incomplete");
  const initial = chapter && {
    configured: chapter.configured, status: chapter.status, source: chapter.source,
    verses: chapter.verses, english: chapter.english,
  };
  return (
    <div className="page-container entrance home-collection">
      <section className="encyclopedia-search" aria-labelledby="encyclopedia-title">
        <h1 id="encyclopedia-title">Ṣirāṭ al-Mustaqīm</h1>
        <form action="/explore/" role="search" aria-label="Search the Quran research index">
          <label htmlFor="encyclopedia-query">Search by verse, Quranic word, or research topic</label>
          <div>
            <input type="hidden" name="from" value="home"/>
            <input id="encyclopedia-query" name="q" type="search" dir="auto" required maxLength={120} placeholder="3:61, نور, the unseen…"/>
            <button type="submit">Search</button>
          </div>
        </form>
        <nav aria-label="Popular research starting points">
          <Link href="/quran/stories/">Quran story index</Link>
          <Link href="/book/">Illustrated book</Link>
          <Link href="/calendar/">Islamic calendar</Link>
          <Link href="/prophets/">Lives of the Prophets</Link>
          <Link href="/timeline/household/">The Prophet &amp; Twelve Imams</Link>
          <Link href="/quran/24/35/">Verse of Light · 24:35</Link>
          <Link href="/turath/hadith/">Hadith search</Link>
        </nav>
      </section>
      <Upcoming/>
      <Resume/>
      <section className="home-directory" aria-labelledby="browse-collections">
        <h2 id="browse-collections">Browse the encyclopedia</h2>
        <nav className="home-doors" aria-label="Start here">
          {doors.map(([url, title, arabic, description, detail]) => (
            <Link key={url} href={url} prefetch={false}>
              <span className="home-door-title">{title}<span lang="ar" dir="rtl">{arabic}</span></span>
              <span>{description}</span>
              <small>{detail}</small>
            </Link>
          ))}
        </nav>
      </section>
      <section className="home-journey" aria-labelledby="featured-question">
        <div>
          <p className="eyebrow">Mubāhalah · 3:61</p>
          <h2 id="featured-question">Who is included in “ourselves”?</h2>
        </div>
        <ol>
          {journey.map(([url, title]) => (
            <li key={url}><Link href={url} prefetch={false}>{title}<span aria-hidden="true">→</span></Link></li>
          ))}
        </ol>
      </section>
      <details className="home-directory">
        <summary>More ways to explore</summary>
        <nav className="dl-start" aria-label="Reading shortcuts">
          <div>
            <h2>Read the Quran</h2>
            <Link href="/quran/1/">Al-Fātiḥah</Link>
            <Link href="/quran/?ref=2:255">Ayat al-Kursi</Link>
            <Link href="/explore/">Verse and phrase index</Link>
            <Link href="/dalalah/">Dalālah · Word studies</Link>
          </div>
          <div>
            <h2>Study an argument</h2>
            <Link href="/mizan/">All {topics.length} Mizan studies</Link>
            <Link href="/mizan/review/">Cumulative evidence review</Link>
            <Link href="/mizan/ghadir-khumm/">Ghadir Khumm</Link>
            <Link href="/mizan/prophetic-choice/">Who was to lead after the Prophet?</Link>
          </div>
          <div>
            <h2>Follow the sources</h2>
            <Link href="/turath/stories/">Read the stories</Link>
            <Link href="/calendar/">Shia calendar</Link>
            <Link href="/timeline/">Timeline and biographies</Link>
            <Link href="/research/?view=explore">Explore history</Link>
            <Link href="/research/?view=compare">Compare evidence</Link>
            <Link href="/scholarship/">Review a study</Link>
          </div>
        </nav>
      </details>
      <details className="home-directory encyclopedia-opening">
        <summary>Read the opening chapter · Al-Fātiḥah</summary>
        <Opening initial={initial}/>
      </details>
      <Bookmarks/>
      <aside className="perspective-note">
        <p>Our starting point is Twelver Shia. Each debate compares Sunni and Twelver Shia sources. AI wrote and checked the arguments. Independent scholarly review is pending.</p>
        <Link href="/methodology/">How we decide</Link>
      </aside>
    </div>
  );
}

