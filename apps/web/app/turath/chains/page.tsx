import Link from "next/link";
import {connection} from "next/server";
import {publicResearch,released} from "../../../lib/public-reader";
import {publishedStudies} from "../../../lib/archive-records";
import {collectionDossier} from "../../../lib/dossier-collection";
import {dossierPath} from "../../../lib/foundations";
import {cumulative,reviewPath} from "../../../lib/cumulative";
import {chainReading,chainStudies} from "../../../lib/chain-reading";
import "../reports/reports.css";
import "../dossiers/dossiers.css";

export const metadata={title:"Hadith chains · Turāth",robots:{index:false}};
export default async function ChainIndex(){
  await connection();
  const data=released?await publicResearch():null;
  const studies=new Map((data?publishedStudies(data):[]).map(s=>[s.id,s]));
  const entries=chainStudies.flatMap(id=>{
    const study=studies.get(id);
    const d=study&&collectionDossier(study);
    const row=d&&chainReading(cumulative(d));
    return row?[row]:[];
  });
  const critics=new Set(entries.flatMap(r=>r.people.map(person=>person.id)));
  const reports=new Set(entries.flatMap(r=>r.reports.map(report=>report.id)));
  const sources=new Set(entries.flatMap(r=>r.links.map(source=>source.url)));
  return <article className="rr fd">
    <nav><Link href="/turath/">← Turāth</Link><Link href={reviewPath+"?status=Open"}>Open questions</Link><Link href="/turath/reports/">Report directory</Link><Link href="/turath/witnesses/">Compare accounts</Link></nav>
    <header><p className="rr-tag">Turāth · Hadith transmission</p>
      <h1>Who passed it on?</h1>
      <p>Two books can preserve one witness. Follow each chain, see where the wording changes and compare how critics judged the narrators.</p>
      <small>{entries.length} studies · {reports.size} report notes · {critics.size} narrators examined · {sources.size} source locations</small>
    </header>
    {entries.length<chainStudies.length&&<p className="fd-gap">Some readings are withheld pending a matching edition and evidence review.</p>}
    <div className="rr-list">{entries.map(({card,reports,people})=>
      <Link key={card.id} href={dossierPath(card.id)+"#chains"} prefetch={false} data-study={card.id}>
        <span className="rr-tag">Quran {card.verse} · Open</span>
        <strong>{card.title}</strong>
        <span>{card.result}</span>
        <span className="cr-open">{reports.length} reports · {people.length} narrator {people.length===1?"profile":"profiles"} →</span>
      </Link>)}</div>
    <h2>How to weigh the evidence</h2>
    <p>A chain tells you who is said to have passed on a report. A grade records a critic’s judgment. Even a sound chain leaves a separate question about what the words establish.</p>
    <p>Counts describe coverage. Related studies reuse some of the same reports. No totals are added to the Mīzān scale.</p>
    <p className="rr-fine">Original AI analysis and self-review · OpenAI Codex · 27 December 2026. Independent scholarly review pending.</p>
  </article>;
}
