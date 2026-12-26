import Link from "next/link";
import { HistoricalLinks } from "../../../components/historical-links";
import { events, people } from "../../../lib/history";
import { accounts, eventCitations } from "../../../lib/historical-accounts";
import { topics } from "../../../lib/topics";

export const metadata={
  title:"Five events in Sunni and Twelver Shia sources",
  description:"Compare accounts of Saqifah, Fadak, Jamal, Ṣiffīn and Karbala with links to the original editions, chronology and biographies.",
  alternates:{canonical:"/turath/history/"}
};

const comparisons=events.filter(e=>e[6]!==null);

export default function History(){
  return <div className="page-container library-page history-reader" id="history-index">
    <nav className="study-links" aria-label="Collections">
      <Link href="/turath/">← Turath</Link><Link href="/timeline/">Timeline and biographies</Link>
    </nav>
    <p className="section-kicker">Turath · 632–680 CE</p>
    <h1>Five events, two traditions</h1>
    <p>Read each account in its own setting. A public speech, a letter seeking support and a later history give different kinds of evidence. Open any citation to check the wording in the linked edition.</p>
    <nav className="history-index" aria-label="Jump to an event">
      {comparisons.map(([year,title,,,,,key])=><a key={key} href={"#"+key}><span>{year}</span>{title}</a>)}
    </nav>
    <p className="credit">Original AI analysis · OpenAI Codex · 26 December 2026 · Independent scholarly review pending</p>
    <p className="credit">Tradition labels describe the collections. The selected accounts leave other voices out. Nahj al-balāghah is a later collection of material attributed to ʿAlī. Its editorial notes and the text of each letter or sermon must be considered separately.</p>
    {comparisons.map(([year,title,,ids,study,anchor,key])=>{
      const account=accounts[key!];
      return <article className="library-report historical-account" key={key} id={key!} tabIndex={-1}>
        <p className="section-kicker">{year} CE · {title}</p>
        <h2>{account.question}</h2>
        <div className="history-readings">
          <section><h3>Sunni account</h3><p>{account.sunni}</p><HistoricalLinks items={account.sunniLinks}/></section>
          <section><h3>Twelver Shia account</h3><p>{account.shia}</p><HistoricalLinks items={account.shiaLinks}/></section>
        </div>
        {account.variants && account.variantLinks && <section className="history-variants">
          <h3>How al-Balādhurī’s accounts differ</h3>
          <p>{account.variants}</p>
          <HistoricalLinks items={account.variantLinks}/>
        </section>}
        <h3>What the accounts support</h3><p>{account.finding}</p>
        <h3>What could change this reading</h3><p>{account.test}</p>
        <h3>Check the chronology</h3><HistoricalLinks items={eventCitations(anchor,year)}/>
        <nav className="study-links" aria-label={title+" · related pages"}>
          <Link href={"/timeline/#"+anchor}>Timeline · {year}</Link>
          {ids.map(id=><Link key={id} href={"/people/"+id+"/"}>{people.find(p=>p.id===id)?.short}</Link>)}
          <Link href={"/mizan/"+study+"/"}>Mizan · {topics.find(t=>t.id===study)?.name}</Link>
          <a href="#history-index">All five events ↑</a>
        </nav>
      </article>;
    })}
  </div>;
}
