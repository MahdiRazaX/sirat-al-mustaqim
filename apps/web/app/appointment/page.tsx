import Link from "next/link";
import {Suspense} from "react";
import {JourneyStep} from "../../components/journey-reader";
import {appointmentPassages,reportGroups} from "../../lib/appointment";

export const metadata={title:"Who chooses the caliph?",description:"Divine appointment, consultation and the evidence for Imam ʿAlī in the Quran and hadith.",alternates:{canonical:"/appointment/"}};
export default function Appointment(){
  return <article className="page-container library-page appointment">
    <Suspense fallback={null}><JourneyStep id="appointment"/></Suspense>
    <p className="section-kicker">Mizan · A challenge to the open-choice argument</p>
    <h1>Who chooses the caliph?</h1>
    <p className="credit">AI analysis by OpenAI Codex · Dec 26, 2026 · Twelver Shia perspective · Independent review pending</p>
    <p className="lead-answer">The Quran gives Allah the decisive choice in the cases of Ṭālūt and David. If Allah and His Messenger have settled an appointment, a vote cannot undo it. Did they settle the first succession to Prophet Muḥammad (peace and blessings be upon him and his family)?</p>
    <nav className="study-links" aria-label="In this study"><a href="#passages">{appointmentPassages.length} Quran passages</a><a href="#reports">{reportGroups.reduce((n,g)=>n+g.refs.length,0)} hadith records</a><a href="#judgement">Assessment</a></nav>
    <section className="study-callout"><h2>Why 2:247 matters</h2>
      <p>The people ask for a king and then object to the one Allah chooses. They participate in the process, but their objection does not displace Ṭālūt. That distinction between asking for leadership and conferring it is central to the case for divine designation.</p>
      <Link href="/quran/2/#verse-2-246">Read 2:246–248 in context →</Link>
    </section>
    <section id="passages" tabIndex={-1}>
      <h2>Who acts, and what office is given?</h2>
      <p>Adam’s story uses <i>khalīfah</i>, Abraham is made an <i>imam</i>, and Ṭālūt is a <i>king</i>. David is called <i>khalīfah</i> and told to judge. The recurrence of divine choice matters even though the offices differ.</p>
      <p className="credit">Open a passage for the two commentaries. The summaries below are AI analysis. The Quran links open the named Arabic and English editions. Commentary links open the English abridgement of Ibn Kathīr on Quran.com and Nūr al-Qurʾān on Thaqalayn.</p>
      {appointmentPassages.map(([verse,title,scope,sunni,shia])=>
        <details className="paired-verse" id={"verse-"+verse.replace(":","-")} key={verse} open={verse==="38:26"}>
          <summary><span>{verse}</span> {title}</summary>
          <p>{scope}</p>
          <Link href={"/quran/?ref="+verse}>Read Quran {verse} →</Link>
          <div className="parallel-grid">
            <section><h3>Sunni commentary</h3><p>{sunni}</p><a href={"https://quran.com/"+verse+"/tafsirs/en-tafisr-ibn-kathir"}>Ibn Kathīr · {verse}</a></section>
            <section><h3>Twelver Shia commentary</h3><p>{shia}</p><a href={"https://thaqalayn.com/quran/"+verse.replace(":","/")}>Nūr al-Qurʾān · {verse}</a></section>
          </div>
        </details>)}
    </section>
    <section id="reports" tabIndex={-1}>
      <h2>What the reports add</h2>
      <p>Imam ʿAlī ibn Abī Ṭālib (peace be upon him) is identified in the reports. To test the claim, ask who was speaking, when the authority was to apply and whether the words convey political office.</p>
      <p className="credit">Sunnah.com and Thaqalayn digital editions, checked Dec 26, 2026. Al-Kāfī locators give volume, book, chapter and report. Grades are attributed as displayed by the providers. They address transmission separately from meaning.</p>
      {reportGroups.map(group=><section className="report-group" key={group.title}>
        <h3>{group.title}</h3>
        {group.refs.map(([name,url,tradition,note])=><div key={url}><small>{tradition}</small><a href={url}>{name} ↗</a><p>{note}</p></div>)}
      </section>)}
    </section>
    <section id="judgement" tabIndex={-1}>
      <h2>Where the argument turns</h2>
      <h3>Divine choice and consultation</h3>
      <p>Divine appointment prevails over any claim that consultation can override a revealed choice. The clearest evidence is 2:247 read with 33:36. The command to consult in 3:159 is addressed to a leader whom Allah has already appointed. Consultation therefore cannot, by itself, prove a vacancy was open.</p>
      <h3>The strongest objection</h3>
      <p>A Sunni reader can accept all three points and ask whether the first caliph held the same kind of commissioned office as David or Abraham. If the office was public administration under a completed revelation, consultation could be appropriate. The examples establish real precedents for appointment. They leave the reach of that rule to be argued.</p>
      <p>Al-Bukhārī 7198 makes divine agency explicit within a Sunni collection. The harder question is whether Allah grants office through events and human decisions, or communicates a binding designation in advance. Al-Kāfī 1:4:60:2 expressly describes a covenant passed to particular individuals. That additional claim needs its own evidence.</p>
      <h3>What changes for the case of ʿAlī?</h3>
      <p>The strongest case joins the timing in al-Tirmidhī 3712, the relationship in 3713 and the explanation of 4:59 in al-Kāfī 1:4:64:1. Together they support continuing authority more strongly than a reading confined to the expedition. The last report goes further and assigns priority at the Prophet’s death. It is a later transmitted explanation, and its authority is itself contested between the traditions.</p>
      <p>The open-choice case relies heavily on ʿUmar’s reading of events. His proximity gives that evidence weight. His own role in the succession gives a reason to check it independently. Equally, treating an Imam’s authority as already proven in order to prove that same authority would be circular. Neither the outcome at Saqifah nor a chain grade alone resolves the dispute.</p>
      <h3>What could change this assessment?</h3>
      <p>An independent early account explaining the authority as the first transfer of government would strengthen designation. An explicit prophetic instruction to choose freely after his death, or an equally early restriction of the authority to a particular dispute, would strengthen the alternative. The same test of timing, office and independence applies to both.</p>
      <p className="credit">This source study challenges the reasoning in the succession debate. It leaves the published verdict and its revision record intact.</p>
      <nav className="study-links" aria-label="Test this reading">
        <Link href="/mizan/prophetic-choice/#prophetic-choice-compare">Compare both arguments</Link>
        <Link href="/mizan/prophetic-choice/">Full verdict</Link>
        <Link href="/journeys/#imamate">Understanding Imamate</Link>
      </nav>
    </section>
    <Suspense fallback={null}><JourneyStep id="appointment" end/></Suspense>
  </article>;
}
