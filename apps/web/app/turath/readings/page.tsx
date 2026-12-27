import Link from "next/link";
import {ReadingIndex} from "../../../components/reading-index";
import {sourcesById} from "../../../lib/reassessment";
import {readerURL} from "../../../lib/quran-reference";

export const metadata={
  title:"The Ahlul Bayt in Quran, hadith and practice",
  description:"Read three Twelver Shia arguments alongside Sunni reports. Follow each reference to tafsir, hadith and the related historical studies.",
  alternates:{canonical:"/turath/readings/"}
};
function Ref({id}:{id:string}){
  const r=sourcesById.get(id)!;
  return <a href={r.url}>{r.work} · {r.locator}</a>;
}
export default function Readings(){
  return <div className="page-container library-page reading-guide">
    <nav className="study-links" aria-label="Collections"><Link href="/turath/">← Turath</Link><Link href="/turath/hadith/">Hadith library</Link><Link href="/mizan/">Mizan studies</Link></nav>
    <p className="section-kicker">Turath · Guided readings</p>
    <h1>How the Household teaches</h1>
    <p>What does it mean to follow the Prophet Muhammad (peace and blessings be upon him and his family)? In the Twelver Shia reading, the teachings and conduct of the Imams of the Ahlul Bayt preserve his guidance. Three examples show where the traditions meet and which conclusions need a further argument.</p>
    <nav className="study-links" aria-label="On this page"><a href="#trusts">The two trusts</a><a href="#husayn">Imam al-Ḥusayn</a><a href="#practice">Ablution</a><a href="#books">Search the books ↓</a></nav>
    <p className="credit">Twelver Shia perspective · Original AI analysis and self-review · OpenAI Codex · 27 December 2026 · No independent endorsement claimed</p>
    <article id="trusts" className="library-report" tabIndex={-1}>
      <p className="section-kicker">01 · Authority</p>
      <h2>Who carries the Prophet’s teaching?</h2>
      <p><Link href={readerURL(16,44)}>Quran 16:44</Link> assigns the Prophet the work of explaining revelation. <Link href={readerURL(4,59)}>Quran 4:59</Link> raises the question of authority. Who should a reader turn to when two people disagree about his example?</p>
      <h3>Compare the actual instructions</h3>
      <p>In <a href="https://sunnah.com/muslim:2408a">Muslim 2408a</a>, the Prophet urges adherence to the Book and repeatedly calls attention to duties toward his Household. <a href="https://sunnah.com/tirmidhi:3786">Al-Tirmidhī 3786</a> and <a href="https://sunnah.com/tirmidhi:3788">3788</a> connect the Book and his family with guidance against going astray. Read the explanation in <a href="https://thaqalayn.com/hadith/28/1/33/1">Maʿānī al-Akhbār 28/1/33/1</a> alongside these wordings.</p>
      <p><Ref id="malik-46-3"/> pairs the Book with the Prophet’s Sunnah. Mālik introduces this report as something that reached him, without naming the intervening transmitters here. That observation concerns this entry alone. Other routes need their own chain analysis.</p>
      <h3>Where the Twelver argument turns</h3>
      <p>The promise of guidance in al-Tirmidhī gives a reason to consult the Household when interpreting scripture. A duty of love alone leaves that promise unexplained. <Ref id="ayyashi-59"/> identifies specific bearers of authority. The next question is whether the reports establish exclusive authority for each Imam. That requires evidence about succession as well as the wording of the two trusts.</p>
      <nav className="study-links" aria-label="Authority studies"><Link href="/mizan/two-trusts-words/">Compare the wording</Link><Link href="/mizan/thaqalayn/">Weigh the evidence</Link><Link href="/mizan/prophetic-choice/">Authority after the Prophet</Link></nav>
    </article>
    <article id="husayn" className="library-report" tabIndex={-1}>
      <p className="section-kicker">02 · A life in the reports</p>
      <h2>What follows from love of al-Ḥusayn?</h2>
      <p><Link href={readerURL(33,21)}>Quran 33:21</Link> presents the Messenger as an example. In a scene of affection toward Imam al-Ḥusayn (peace be upon him), the Prophet describes their bond in both directions. The same core wording appears in a Sunni collection and a Twelver Shia collection.</p>
      <blockquote lang="ar" dir="rtl">حسين مني وأنا من حسين</blockquote>
      <p>“Ḥusayn is from me and I am from Ḥusayn.” Both <Ref id="tirmidhi-3775"/> and <Ref id="kamil-11"/> name Yaʿlā ibn Murrah. Both connect loving al-Ḥusayn with divine love. <Ref id="bihar-261"/> preserves this account in a later collection. The shared route matters when counting independent witnesses.</p>
      <h3>From a childhood scene to Karbala</h3>
      <p>What would fidelity to that love require when the Imam and his companions were denied water? <Link href={readerURL(5,8)}>Quran 5:8</Link> requires justice even toward an adversary. Read the <Link href="/mizan/water-order/">evidence for the order to block access to water</Link> alongside the <Link href="/mizan/companions-choice/">companions’ decision to stay</Link>.</p>
      <p>On the Twelver reading, killing al-Ḥusayn strikes at the Prophet’s own mission. That is a theological conclusion. Neither cited narration literally says that killing al-Ḥusayn kills the Prophet. Establishing who ordered or carried out particular acts requires separate historical testimony.</p>
      <nav className="study-links" aria-label="Karbala studies"><Link href="/people/husayn/">Life of al-Ḥusayn</Link><Link href="/turath/history/#karbala">Accounts of Karbala</Link><Link href="/mizan/hurr-prayer/">Prayer with al-Ḥurr</Link><Link href="/mizan/ashura-eve/">The eve of ʿĀshūrāʾ</Link></nav>
    </article>
    <article id="practice" className="library-report" tabIndex={-1}>
      <p className="section-kicker">03 · Law and practice</p>
      <h2>How does a demonstration explain a verse?</h2>
      <p>Read the commands to wash and wipe in <Link href={readerURL(5,6)}>Quran 5:6</Link> with <Ref id="tebyan-5-6"/>. Which command governs the feet? A report of conduct can show how a transmitter understood the verse.</p>
      <p>In <a href="https://sunnah.com/bukhari:159">al-Bukhārī 159</a>, ʿUthmān washes his feet when demonstrating the Prophet’s ablution. In <Ref id="faqih-wudu"/>, the sequence includes wiping the feet. <Ref id="tahdhib-28"/> addresses how to wipe by describing the movement of the hand.</p>
      <p>The Twelver case joins the grammatical reading to the Imam’s demonstration. Its force depends on the attribution and on why the Imam’s teaching carries authority. The washing report presents a concrete counterexample that must be weighed. Compare how <Ref id="istibsar-37"/> and <Ref id="wasail-25"/> organize their evidence. A chapter heading expresses an editor’s judgement.</p>
      <nav className="study-links" aria-label="Ablution studies"><Link href="/mizan/wudu-feet/">Weigh the two practices</Link><Link href="/mizan/dry-ablution/">Compare dry ablution</Link></nav>
    </article>
    <ReadingIndex/>
  </div>;
}
