"use client";

import {PeopleResults} from "./people-results";
import {CollectionMatches} from "./turath-matches";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VerseJump } from "./verse-jump";
import { EnglishResults } from "./english-results";
import { EvidenceResults } from "./evidence-results";
import { matchingTopics } from "../lib/topics";
import {matchingReadings} from "./explore-entry";
import {WordHits} from "./word-finder";
import {topics as catalogue} from "../lib/topics";
import { readerURL, verseReference } from "../lib/quran-reference";
import { chapters } from "../lib/chapters";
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
  const reference=verseReference(query);
  const chapter=reference&&chapters[reference.surah-1];
  const exact=reference&&chapter&&reference.ayah<=chapter.ayahCount ? reference.surah+":"+reference.ayah : "";
  const readings=query ? exact ? matchingReadings(query).filter(reading=>reading.verses.includes(exact)) : matchingReadings(query) : [];
  return <div className="page-container home-studies">
    <h1>Search</h1>
    <div className="search-form"><VerseJump key={query} id="search-query" label="Search the collection" initial={query} topics/></div>
    <nav className="study-links search-examples" aria-label="Example searches">
      <span>Try</span>{["mercy", "straight path", "Muslim 2408a", "ring"].map(term =>
        <Link key={term} href={"/search/?q=" + encodeURIComponent(term)}>{term}</Link>)}
    </nav>
    {query && <h2 className="search-heading">Results for “<bdi>{query}</bdi>”</h2>}
    {!exact&&<PeopleResults query={query}/>}
    {exact && reference && chapter && <section className="exact-verse" aria-label="Exact Quran match">
      <h2>Quran {exact} · {chapter.name}</h2>
      <nav className="study-links" aria-label="Read this verse">
        <Link href={readerURL(reference.surah,reference.ayah)}>Read the verse →</Link>
        <Link href={"/explore/?ref="+exact}>Words and commentaries →</Link>
      </nav>
    </section>}
    <WordHits query={exact||query}/>
    <nav className="study-links" aria-label="Research tools">
      <Link href="/dalalah/">Dalālah · Word studies</Link>
      <Link href={"/explore/"+(query?"?q="+encodeURIComponent(query):"")}>Explore Quran words and themes</Link>
      <Link href="/turath/stories/">Living history</Link>
      {query&&!exact&&<Link prefetch={false} href={"/turath/library/?q="+encodeURIComponent(query)}>Find a work or report number</Link>}
      {!english&&!exact&&<Link prefetch={false} href={"/turath/hadith/"+(query?"?q="+encodeURIComponent(query):"")}>Search hadith</Link>}
    </nav>
    <CollectionMatches query={query}/>
    {readings.length>0&&<section><h2 className="search-heading">Related readings</h2><nav className="study-links">
      {readings.map(r=><Link key={r.id} href={"/explore/"+r.id+"/"}>{r.title} · {r.verses[0]}</Link>)}
    </nav></section>}
    {english && <>
      <nav className="study-links search-jumps" aria-label="Jump to results"><Link prefetch={false} href={"/turath/reports/?q="+encodeURIComponent(query)}>Report records</Link><a href="#english">Quran</a><a href="#research">Mizan &amp; Turath</a><Link prefetch={false} href={"/turath/hadith/?q="+encodeURIComponent(query)}>Search hadith</Link></nav>
      <EnglishResults key={params} params={params}/>
    </>}
    {query && !exact && <div id="research" tabIndex={-1}><EvidenceResults key={query} query={query}/></div>}
    {(!query || matchingTopics(exact?"":query).some(topic=>!exact||topic.verse===exact)) && <>
      <h2>{query ? "Matching topics" : "All studies"}</h2>
      <TopicList query={query} verse={exact}/>
    </>}
    {query && <Link className="text-link" href="/search/">Browse all studies</Link>}
  </div>;
}

export function MethodologyPage() {
  return <article className="page-container home-studies prose">
    <h1>How we decide</h1>
    <p>Ṣirāṭ al-Mustaqīm approaches each question from a Twelver Shia perspective. We compare the strongest relevant readings we found in both Sunni and Twelver Shia sources. Each verdict judges two specific arguments. People and religious communities are outside the scope of the judgment.</p>
    <section id="scale-guide" tabIndex={-1}>
      <h2>Reading from a Twelver Shia perspective</h2>
      <p>We ask how the Ahlul Bayt (peace be upon them) transmit the Prophet’s teaching in words and actions. We start with the Quran, compare the exact Sunni and Twelver reports, and test a proposed interpretation against conduct and historical setting. A shared report may come through one witness. A disagreement over its application is a separate question from its wording.</p>
      <p>The 27 December review preserves the earlier arguments in their original order. A level scale means neither answer resolves the whole question. Each evidence filter tests only the selected sources. A finding in one view can differ from the combined assessment.</p>
      <Link href="/turath/readings/">Compare the texts on the two trusts and Karbala →</Link>
      <h2>How the evidence is weighed</h2>
      <p>Each page compares the strongest versions of two answers to one question. The winner explains more of the evidence while requiring fewer extra assumptions. A failure by one side earns the other side no credit by itself. Both need a positive case.</p>
      <ol>
        <li><strong>Individual evidence.</strong> Start with each text in context. Identify the speaker, the report’s setting and the words that bear on the question. Separate a narrator’s explanation from what the Prophet is reported to have said.</li>
        <li><strong>Cumulative evidence.</strong> Compare the relevant verses, variants and reports together. Give more weight to direct, independently supported statements. Trace common transmitters before treating two reports as corroboration. A related debate links to its evidence. Its verdict supplies no additional vote.</li>
        <li><strong>Consistency.</strong> Reverse the names and apply the same test. For instance, an intention to write about one candidate and public praise of another each require more evidence to establish a binding appointment. Check each explanation against the strongest contrary facts.</li>
      </ol>
      <h3 id="filters">How the five evidence views work</h3>
      <p>All evidence compares the two arguments using the full study. The other four views give a separate AI reading of a narrower question. The scale shows whether the first argument still leads, the other argument takes the lead or the evidence leaves the question open. Confidence applies only to the full assessment.</p>
      <p>Quran only uses the linked passages in context. Sunni sources and Twelver Shia sources each use works in the selected tradition. A commentary’s interpretation is separate from the verse. A narrator may appear on several routes. For example, a report transmitted through Abū Mikhnaf in al-Ṭabarī can also appear in a Twelver history. Inclusion in a book establishes neither independent testimony nor agreement by its compiler.</p>
      <p>Authenticated reports includes selected entries from the Ṣaḥīḥ collections of al-Bukhārī and Muslim and individual reports with a documented ṣaḥīḥ assessment by a named critic. A critic can disagree with another about the same chain. We identify the basis beside each record. A sound route to an Imam’s explanation and a sound route to an eyewitness answer different questions. Neither alone determines the meaning of a report.</p>
      <p>The 34 verse studies use their two direct commentaries in the tradition views. Reports about a related debate do not become direct testimony about a different verse. Empty lists mean this study has no qualifying record in that view. The selection is limited and gives no ruling on the rest of the literature. These comparisons are research, not religious rulings.</p>
      <h3 id="confidence">Confidence in each finding</h3>
      <p>All {catalogue.length} studies use five questions. What does the Quran say in context? How secure is the relevant report? Do the accounts have independent support? Does the sequence of events fit? How much has to be assumed for the conclusion to follow?</p>
      <p>We apply those questions to both arguments. A grammatical point can stand without a hadith. A historical claim may depend on a single vulnerable report. The decisive evidence varies by question, so we give reasons without adding up points.</p>
      <ul>
        <li><strong>High.</strong> The narrow finding still holds if a contested report or inference is set aside.</li>
        <li><strong>Moderate.</strong> The balance favours one reading, but a plausible rival depends on how we interpret key wording or its setting.</li>
        <li><strong>Limited.</strong> A disputed premise, uncertain transmission or unresolved question of scope could change the result.</li>
      </ul>
      <p>Confidence belongs to the comparison as phrased. A school, person or collection receives no rating. In Fadak, for instance, the inheritance finding applies only if the land still belonged to the estate.</p>
      <h3>What a winner means</h3>
      <p>The labels identify arguments. A reading can draw support from both Sunni and Twelver Shia witnesses. When the two commentaries agree, we test a stated alternative without attributing it to either community. A close judgment remains open to revision. Each page gives the strongest objection and the evidence that could reverse it.</p>
      <p>We distinguish a critic’s assessment of a chain from the meaning of its text. A favourable grade, an omission from another collection and an ungraded report are different facts. None alone settles the historical question. This review uses selected editions and does not claim a complete survey of every chain.</p>
      <p>The 34 related studies retain their separate verse-level comparisons of Ibn Kathīr and Nūr al-Qurʾān. A commentary can discuss several verses together. The scale illustrates the qualitative preference. Its angle carries no numerical weight.</p>
      <h3>Dalālah and the limits of word analysis</h3>
      <p><Link href="/dalalah/">Dalālah</Link> separates the spelling in the Quran reader, grammatical analysis, and the application of a passage to a debate. A shared root can connect words whose meanings differ. Word notes are original AI commentary and never change a study’s verdict automatically.</p>
      <Link href="/mizan/">Browse all {catalogue.length} studies</Link>
      <h2>How to check a verdict</h2>
      <ol>
        <li>Read the verse and surrounding passage. A related verse supplies context, and may concern a different historical event.</li>
        <li>Follow the edition and locator in Turath. Separate the words attributed to a speaker from a later explanation. Reports in different books can share the same narrator.</li>
        <li>Compare the strongest objection with the reason for the win. Look for the missing premise, independent testimony or variant wording identified under each verdict.</li>
      </ol>
      <p>OpenAI Codex drafted and challenged the original 16 comparisons on 26 December 2026. Independent scholarly review is pending. Each verdict is tied to a specific research revision and its cited records. A changed revision withholds the old verdict until reassessment.</p>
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
  return <div className="page-container"><header className="page-heading"><h1>Sources and licenses</h1></header><div className="reading-body prose"><h2>Application and supplied material</h2><p>Original application code uses the project’s MIT license. Third-party material retains its own terms. Original reference documents and design archives remain outside the website’s public assets.</p><h2>Commentary and report references</h2><p>The <Link href="/turath/readings/#books">book index</Link> identifies selected editions at HolyQuran.net, Rafed, IslamBook, Misbah, Thaqalayn and Sunnah.com. It supplies passage links and original research notes. Full editions and third-party translations remain with their publishers. A source link confers no permission to redistribute the work.</p><h2>Hadith search</h2><p>Arabic and English reports are displayed from <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com under its API terms</a>. Searches are sent to that provider. Other editions remain linked at the original publisher.</p><h2>Arabic typography</h2><p>Amiri and Aref Ruqaa are distributed under their accompanying SIL Open Font Licenses. See the <a href="/fonts/Amiri-OFL.txt">Amiri license</a> and <a href="/fonts/ArefRuqaa-OFL.txt">Aref Ruqaa license</a>. Times New Roman uses the reader’s installed system font. The site serves no proprietary font binary.</p><h2>Quran in Arabic</h2><p>The public reader displays unmodified Tanzil Uthmani text, version 1.1, under its Creative Commons Attribution 3.0 license and explicit verbatim, no-change conditions. The reader retains Tanzil attribution, source and update links, and the complete upstream copyright notice. Independent human verification of the Arabic text is pending.</p><p>Chapter numbers, Arabic headings, aliases and counts come from <a href="https://tanzil.net/res/text/metadata/quran-data.xml">Tanzil Quran Metadata v1.0</a>, © 2008–2009 Tanzil.info, Creative Commons Attribution. The displayed Latin names use editorial transliterations.</p><p><Link href="/quran">Inspect the source reader</Link> and the <a href="https://tanzil.net/docs/text_license">Tanzil text license</a>.</p><h2>English translation</h2><p>Translation by Talal Itani, <a href="https://clearquran.com/">ClearQuran.com</a>. The reader uses the Allah Edition dated October 9, 2026 and preserves the publisher’s wording at each numbered verse. <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a> · <a href="https://clearquran.com/download/">Publisher’s edition and terms</a>.</p><h2>Report references</h2><p>Mizan and Turath link to hadith records in their digital editions. The <Link href="/turath/hadith/">hadith library</Link> displays unmodified reports from <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com</a> and attributed search extracts from <a href="https://thaqalayn.com/terms">Thaqalayn (Stichting Thaqalayn)</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The latter are formatted for display with links to full records. Sunnah.com references are links only. Source providers do not endorse our analysis.</p><h2>Other source text</h2><p>Every edition needs its own permitted-use record covering quotation, redistribution and other proposed uses. Pending or restricted records may have metadata without hosted text.</p><h2>Current collection</h2><p>All {catalogue.length} study assessments and the Dalālah word notes are original AI analysis. Independent scholarly review is pending.</p><Link href="/turath/" className="text-link">Inspect the source library</Link></div></div>;
}
