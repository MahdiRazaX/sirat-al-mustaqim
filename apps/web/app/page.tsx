import { TopicList } from "../components/topic-list";
import Link from "next/link";
import { VerseJump } from "../components/verse-jump";

export default function Home() {
  return <>
    <section className="home-hero" aria-labelledby="home-title"><div className="hero-inner">
      <div className="hero-topline"><span className="eyebrow">The Islamic Encyclopedia</span><span className="hero-edition">A source-led institution</span></div>
      <div className="hero-lockup"><h1 id="home-title" className="hero-name">Ṣirāṭ al-Mustaqīm</h1><p className="hero-arabic" lang="ar" dir="rtl">الصراط المستقيم</p><span className="hero-rule"/><p className="hero-verse">“Guide us to the Straight Path.”</p><p className="hero-reference"><Link href="/quran/?surah=1&ayah=6">Al-Fātiḥah · 1:6</Link></p></div>
      <div className="hero-search"><VerseJump id="home-search" label="Find a verse or search the encyclopedia" topics/><div className="search-suggestions"><Link href="/quran/?surah=2&ayah=255">Ayat al-Kursi · 2:255</Link><Link href="/search/?q=straight+path&mode=phrase">Search “straight path”</Link></div></div>
    </div></section>
    <section className="page-container home-studies" aria-labelledby="studies-title">
      <p className="section-kicker">Mizan &amp; Turath</p>
      <h2 id="studies-title">Explore the sixteen studies</h2>
      <nav className="study-links home-library" aria-label="Explore the collection">
        <Link href="/search/">Search the Quran in English</Link>
        <Link href="/mizan/">Compare evidence in Mizan</Link>
        <Link href="/turath/#archive">Browse the Turath archive</Link>
      </nav>
      <TopicList/>
    </section>
    <section className="perspective-section page-container"><p className="section-kicker">An open statement of perspective</p><p>We approach Islamic knowledge from a Twelver Shia perspective, with serious engagement with Sunni scholarship. Our aim is to make the evidence, reasoning and limits of each argument visible to every reader.</p><Link href="/methodology" className="text-link">How we research and review</Link></section>
  </>;
}
