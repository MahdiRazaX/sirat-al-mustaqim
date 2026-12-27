import Link from "next/link";
import {foundations,dossierPath} from "../../../lib/foundations";
import {testsByStudy} from "../../../lib/foundation-notes";
import {topics} from "../../../lib/topics";
import "../reports/reports.css";
import "./dossiers.css";

export const metadata={title:"Evidence dossiers · Turāth"};
export default function Dossiers(){
  return <article className="rr fd">
    <nav><Link href="/turath/reports/">← Hadith and transmission</Link><Link href="/mizan/">All {topics.length} studies</Link></nav>
    <header><p className="rr-tag">Turāth · Research series 01</p><h1>Evidence dossiers</h1>
      <p>Start with the question that matters to you. Each dossier tests one argument against the Quran, Sunni and Twelver sources and a specific objection.</p>
      <small>{foundations.length} foundational debates in the collection of {topics.length} studies · AI analysis</small>
    </header>
    <nav aria-label="Suggested starting points">Start with
      <Link href={dossierPath("imamate")}>Divine appointment</Link>
      <Link href={dossierPath("mubahilah")}>“Ourselves” in 3:61</Link>
      <Link href={dossierPath("succession")}>Succession</Link>
    </nav>
    <div className="rr-list">{foundations.map(({id,topic},i)=>
      <Link href={dossierPath(id)} prefetch={false} key={id}>
        <span className="rr-tag">{String(i+1).padStart(2,"0")}　·　Quran {topic.verse}</span>
        <strong>{topic.name}</strong><span>{testsByStudy[id].title} →</span>
      </Link>)}</div>
    <p className="rr-fine">Select a dossier to see which records the current Mīzān uses and which were added for comparison. Several books can preserve the same testimony.</p>
  </article>;
}
