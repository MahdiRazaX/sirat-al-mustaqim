"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VerseJump } from "./verse-jump";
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
      <nav className="study-links search-jumps" aria-label="Jump to results"><a href="#english">Quran</a><a href="#research">Mizan &amp; Turath</a><Link prefetch={false} href={"/turath/hadith/?q="+encodeURIComponent(query)}>Search hadith</Link></nav>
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
    <h1>How we decide</h1>
    <p>Ṣirāṭ al-Mustaqīm approaches each question from a Twelver Shia perspective. We compare the strongest relevant readings we found in both Sunni and Twelver Shia sources. Each verdict judges two specific arguments. People and religious communities are outside the scope of the judgment.</p>
    <section id="scale-guide" tabIndex={-1}>
      <h2>What a win means</h2><p>The 16 original studies compare named readings. The 34 related studies compare Ibn Kathīr and Nūr al-Qurʾān at each verse. A commentary may cover several verses together. Additional reports give context for the related debate. A constructed alternative is not necessarily a position held by a scholar. The lower pan marks the better-supported argument without assigning a percentage.</p>
      <p>The winner explains more of the cited evidence with fewer unsupported assumptions. The losing argument has a specific gap or faces a stronger objection. The short labels summarize competing arguments in our own words. They do not attribute every point to a school.</p>
      <h3>Two different questions</h3>
      <p><strong>Interpretation.</strong> Which reading best explains the wording, context and reports? A documented interpretation can win here even when the history behind it remains uncertain.</p>
      <p><strong>Burden of proof.</strong> Does the evidence establish the proposed conclusion? If an essential step is missing, the narrower argument wins. For example, a report naming several family members establishes inclusion. Excluding everyone else takes more evidence.</p>
      <h2>How to check a verdict</h2>
      <ol>
        <li>Read the verse and surrounding passage. A related verse supplies context, and may concern a different historical event.</li>
        <li>Follow the edition and locator in Turath. Separate the words attributed to a speaker from a later explanation. Reports in different books can share the same narrator.</li>
        <li>Compare the strongest objection with the reason for the win. Look for the missing premise, independent testimony or variant wording identified under each verdict.</li>
      </ol>
      <p>An AI drafted and challenged these comparisons. Independent scholarly review is pending. A verdict can address a narrower question than the original assessment, which remains available on the debate page. When the underlying edition changes, its previous verdict is withheld until reassessed.</p>
    </section>
    <h2>Reading the Quran</h2>
    <p>The reader preserves the Arabic edition and Talal Itani’s English translation. Commentary appears separately. <Link href="/licenses/">Check the editions, permissions and verification status.</Link></p>
    <div className="study-links"><Link href="/mizan/">Browse debates</Link><Link href="/turath/#archive">Browse the archive</Link></div>
  </article>;
}

export function AboutPage() {
  return <article className="page-container home-studies prose">
    <h1>Ṣirāṭ al-Mustaqīm</h1>
    <p lang="ar" dir="rtl">الصراط المستقيم</p>
    <p>“Guide us to the Straight Path.” <Link href="/quran/?ref=1:6">Al-Fātiḥah · 1:6</Link></p>
    <p>We study the Quran and Islamic heritage from a Twelver Shia perspective. Mizan compares interpretations and Turath points to the texts behind them. The verdicts are open to scholarly challenge.</p>
    <Link href="/methodology/">How to read the studies</Link>
  </article>;
}

export function LicensesPage() {
  return <div className="page-container"><header className="page-heading"><h1>Sources and licenses</h1></header><div className="reading-body prose"><h2>Application and supplied material</h2><p>Original application code uses the project’s MIT license. Third-party material retains its own terms. Original reference documents and design archives remain outside the website’s public assets.</p><h2>Hadith search</h2><p>Arabic and English reports are displayed from <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com under its API terms</a>. Searches are sent to that provider. Other editions remain linked at the original publisher.</p><h2>Arabic typography</h2><p>Amiri and Aref Ruqaa are distributed under their accompanying SIL Open Font Licenses. See the <a href="/fonts/Amiri-OFL.txt">Amiri license</a> and <a href="/fonts/ArefRuqaa-OFL.txt">Aref Ruqaa license</a>. Times New Roman uses the reader’s installed system font. The site serves no proprietary font binary.</p><h2>Quran in Arabic</h2><p>The public reader displays unmodified Tanzil Uthmani text, version 1.1, under its Creative Commons Attribution 3.0 license and explicit verbatim, no-change conditions. The reader retains Tanzil attribution, source and update links, and the complete upstream copyright notice. Independent human verification of the Arabic text is pending.</p><p>Chapter numbers, Arabic headings, aliases and counts come from <a href="https://tanzil.net/res/text/metadata/quran-data.xml">Tanzil Quran Metadata v1.0</a>, © 2008–2009 Tanzil.info, Creative Commons Attribution. The displayed Latin names use editorial transliterations.</p><p><Link href="/quran">Inspect the source reader</Link> and the <a href="https://tanzil.net/docs/text_license">Tanzil text license</a>.</p><h2>English translation</h2><p>Translation by Talal Itani, <a href="https://clearquran.com/">ClearQuran.com</a>. The reader uses the Allah Edition dated October 9, 2026 and preserves the publisher’s wording at each numbered verse. <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a> · <a href="https://clearquran.com/download/">Publisher’s edition and terms</a>.</p><h2>Report references</h2><p>Mizan and Turath link to hadith records in their digital editions. The <Link href="/turath/hadith/">hadith library</Link> displays unmodified reports from <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com</a> and attributed search extracts from <a href="https://thaqalayn.com/terms">Thaqalayn (Stichting Thaqalayn)</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The latter are formatted for display with links to full records. Sunnah.com references are links only. Source providers do not endorse our analysis.</p><h2>Other source text</h2><p>Every edition needs its own permitted-use record covering quotation, redistribution and other proposed uses. Pending or restricted records may have metadata without hosted text.</p><h2>Current collection</h2><p>All 50 debate verdicts are original AI analysis. Independent scholarly review is pending.</p><Link href="/turath/" className="text-link">Inspect the source library</Link></div></div>;
}
