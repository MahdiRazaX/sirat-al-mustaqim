"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VerseJump } from "./verse-jump";
import { ClassificationKey } from "./dossier";
import { EnglishResults } from "./english-results";
import { EvidenceResults } from "./evidence-results";
import { matchingTopics } from "../lib/topics";
import { TopicList } from "./topic-list";

export function SearchPage() {
  const input = useSearchParams();
  const query = (input.get("q") || "").slice(0, 200).trim();
  const options = new URLSearchParams({q:query});
  for (const key of ["mode", "scope", "page", "surah"]) {
    const value = input.get(key);
    if (value) options.set(key, value);
  }
  const english = /[a-z]/iu.test(query);
  const params = options.toString();
  return <div className="page-container home-studies">
    <h1>Search</h1>
    <div className="search-form"><VerseJump key={query} id="search-query" label="Search the collection" initial={query} topics/></div>
    <nav className="study-links search-examples" aria-label="Example searches">
      <span>Try</span>{["mercy", "straight path", "Muslim 2408a", "ring"].map(term =>
        <Link key={term} href={"/search/?q=" + encodeURIComponent(term)}>{term}</Link>)}
    </nav>
    {query && <h2 className="search-heading">Results for “<bdi>{query}</bdi>”</h2>}
    {english && <>
      <nav className="study-links search-jumps" aria-label="Jump to results"><a href="#english">Quran</a><a href="#research">Mizan &amp; Turath</a></nav>
      <EnglishResults key={params} params={params}/>
    </>}
    {query && <div id="research" tabIndex={-1}><EvidenceResults key={query} query={query}/></div>}
    {(!query || matchingTopics(query).length > 0) && <>
      <h2>{query ? "Matching topics" : "All studies"}</h2>
      <TopicList query={query}/>
    </>}
    {query && <Link className="text-link" href="/search/">Browse all studies</Link>}
  </div>;
}

export function MethodologyPage() {
  return <article className="page-container home-studies prose">
    <h1>How to read the studies</h1>
    <h2>Quran</h2>
    <p>Read the Arabic alongside Talal Itani’s English translation. The chapter and verse identify the passage in the displayed edition. A related verse points to an interpretation made in a cited source. <Link href="/licenses/">Inspect the editions and licenses.</Link></p>
    <h2>Mizan</h2>
    <p>Each question compares particular texts from a Twelver Shia editorial perspective, with Sunni readings alongside them. The notes describe the arguments of the named sources. Published AI analyses are distinct from the working notes. Human review is optional.</p>
    <section id="scale-guide" tabIndex={-1}>
      <h3>How to read the scale</h3>
      <p>Each AI assessment weighs a single claim against its published answer, strongest objection and evidence test. A direct statement can support a reading even when independent confirmation is limited. A claim that the text proves something can fail if a necessary step is missing.</p>
      <dl className="scale-legend">
        <div><dt>Left lower · Leans in favour</dt><dd>The evidence supports the claim as worded.</dd></div>
        <div><dt>Right lower · Leans against</dt><dd>The objection outweighs the argument as worded. A narrower claim may still hold.</dd></div>
        <div><dt>Level · Unresolved</dt><dd>The available readings leave an important question open.</dd></div>
        <div><dt>Level · No directional rating</dt><dd>The current edition awaits assessment. Revising the text retires its previous rating.</dd></div>
      </dl>
      <p>The scale applies to one proposition. A shared citation can support different arguments. Neither the number of sources nor the angle of a beam gives a numerical score.</p>
      <p>AI comparison v1 publishes original analysis with source locators, an objection, a way to test the conclusion and a version record. The same AI drafts and critiques the analysis. Automated checks verify documentation structure. They cannot guarantee accuracy, neutrality or authenticity. A change to the underlying study hides its analysis until reassessed. Human endorsement follows a separate process.</p>
    </section>
    <ClassificationKey mizan/>
    <h2>Turath</h2>
    <p>Follow the exact edition and locator to check a report in context. Versions can share a narrator or source. Judging authenticity, transmission and theological implications requires a separate assessment.</p>
    <ClassificationKey mizan={false}/>
    <div className="study-links"><Link href="/mizan/">Browse the studies</Link><Link href="/turath/#archive">Browse the archive</Link></div>
  </article>;
}

export function AboutPage() {
  return <article className="page-container home-studies prose">
    <h1>Ṣirāṭ al-Mustaqīm</h1>
    <p lang="ar" dir="rtl">الصراط المستقيم</p>
    <p>“Guide us to the Straight Path.” <Link href="/quran/?ref=1:6">Al-Fātiḥah · 1:6</Link></p>
    <p>We study the Quran and Islamic heritage from a Twelver Shia perspective. Mizan compares interpretations and Turath points to the texts behind them. These working studies are open to scholarly challenge.</p>
    <Link href="/methodology/">How to read the studies</Link>
  </article>;
}

export function LicensesPage() {
  return <div className="page-container"><header className="page-heading"><p className="eyebrow">Open records</p><h1>Rights are part of provenance.</h1><p className="page-lead">Free access does not erase the rights attached to a source.</p></header><div className="reading-body prose"><h2>Application and supplied material</h2><p>Original application code uses the project’s MIT license. Third-party material retains its own terms. Original reference documents and design archives remain outside the website’s public assets.</p><h2>Arabic typography</h2><p>Amiri and Aref Ruqaa are distributed under their accompanying SIL Open Font Licenses. See the <a href="/fonts/Amiri-OFL.txt">Amiri license</a> and <a href="/fonts/ArefRuqaa-OFL.txt">Aref Ruqaa license</a>. Times New Roman uses the reader’s installed system font; no proprietary font binary is served.</p><h2>Quran source witness</h2><p>The protected development preview can display unmodified Tanzil Uthmani text, version 1.1, under its Creative Commons Attribution 3.0 license and explicit verbatim, no-change conditions. The reader retains Tanzil attribution, source and update links, and the complete upstream copyright notice. Named-human canonical verification remains pending; this source witness is not an approved canonical release or scholarly finding.</p><p><Link href="/quran">Inspect the source reader</Link> and the <a href="https://tanzil.net/docs/text_license">Tanzil text license</a>.</p><h2>English translation</h2><p>Translation by Talal Itani, <a href="https://clearquran.com/">ClearQuran.com</a>. The reader uses the Allah Edition dated October 9, 2026 and preserves the publisher’s wording at each numbered verse. <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a> · <a href="https://clearquran.com/download/">Publisher’s edition and terms</a>.</p><h2>Report references</h2><p>Mizan and Turath link to hadith records in their digital editions. Report texts and translations can be read at those editions.</p><h2>Other source text</h2><p>Every edition needs its own permitted-use record covering quotation, redistribution and other proposed uses. Pending or restricted records may have metadata without hosted text.</p><h2>Current collection</h2><p>The approved scholarly collection remains empty. All sixteen reading guides are pending independent review.</p><Link href="/turath/" className="text-link">Inspect the source library</Link></div></div>;
}
