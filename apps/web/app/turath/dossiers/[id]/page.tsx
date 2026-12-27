import Link from "next/link";
import {notFound} from "next/navigation";
import {connection} from "next/server";
import {publicResearch,released} from "../../../../lib/public-reader";
import {publishedStudies} from "../../../../lib/archive-records";
import {dossierFor,dossierPath,foundations} from "../../../../lib/foundations";
import {readerURL} from "../../../../lib/quran-reference";
import {reportPath} from "../../../../lib/report-path";
import {people,events} from "../../../../lib/history";
import {termPath} from "../../../../lib/words";
import "../../reports/reports.css";
import "../dossiers.css";

type Props={params:Promise<{id:string}>};
const versePath=(ref:string)=>{const [s,a]=ref.split(":").map(Number);return readerURL(s,a);};
export async function generateMetadata({params}:Props){
  const {id}=await params;
  const entry=foundations.find(x=>x.id===id);
  if(!entry)notFound();
  return {title:entry.topic.name+" · Evidence dossier",alternates:{canonical:dossierPath(id)}};
}
export default async function EvidenceFile({params}:Props){
  const {id}=await params;
  const position=foundations.findIndex(x=>x.id===id);
  if(position<0)notFound();
  const {topic}=foundations[position];
  const next=foundations[(position+1)%foundations.length];
  const mizan="/mizan/"+id+"/";
  await connection();
  const data=released?await publicResearch():null;
  const study=data&&publishedStudies({studies:data.studies.filter(s=>s.id===id),editions:data.editions.filter(e=>e.id===id)})[0];
  const dossier=study&&dossierFor(study);
  if(!dossier)return <article className="rr fd"><Link href="/turath/dossiers/">← All dossiers</Link>
    <h1>{topic.name}</h1><p>This dossier is waiting for a matching edition and review. Its conclusions are withheld.</p>
    <Link href={mizan}>Check the current study →</Link></article>;
  const {decision:d,review,word,test,focus,reading,sources,verses}=dossier;
  const groupNames=["Sunni reports","Twelver Shia reports","Tafsir","Arabic grammar","History and studies"];
  const profiles=people.filter(p=>p.topics.includes(id)||(id==="mubahilah"&&["ali","muhammad"].includes(p.id)));
  const timeline=events.filter(e=>e[4]===id);
  const selected=sources.some(s=>s.report?.id===focus.id&&s.selected);
  return <article className="rr fd">
    <nav><Link href="/turath/dossiers/">← All dossiers</Link><Link href={mizan}>Open Mīzān</Link></nav>
    <header><p className="rr-tag">Evidence dossier {position+1} / {foundations.length} · Quran {topic.verse}</p>
      <h1>{test.title}</h1><p>{d.question}</p>
      <small>AI analysis · {sources.length} source locations · {verses.length} Quran passages</small>
    </header>
    <nav className="fd-strip" aria-label="In this dossier">
      <a href="#text">Wording</a><a href="#cases">Both readings</a><a href="#report">Report</a>
      <a href="#finding">Mīzān</a><a href="#sources">Sources</a>
    </nav>
    <p className="rr-tag">The argument</p><p>{test.reading}</p>
    <section id="text"><h2>Quran and Dalālah</h2>
      <Link href={versePath(word.verse)}>Quran {word.verse} ↗</Link>
      <p><bdi className="fd-word" lang="ar" dir="rtl">{word.form}</bdi>　{word.gloss} · Root <bdi lang="ar" dir="rtl">{[...word.root].join(" ")}</bdi></p>
      <p>{word.grammar} {word.reading}</p>
      {test.passages.map(([v,note])=><div key={v} className="fd-verse"><Link href={versePath(v)}>Quran {v}</Link><span>{note}</span></div>)}
      <nav aria-label="Related wording"><Link href={termPath(id)}>Word study →</Link>
        {verses.filter(v=>v!==word.verse&&!test.passages.some(([a])=>a===v)).map(v=><Link key={v} href={versePath(v)}>Quran {v}</Link>)}</nav>
    </section>
    <section id="cases"><h2>How the readings differ</h2>
      <div className="rr-pair"><section><h3>Sunni evidence</h3><p>{review.sunni}</p></section>
        <section><h3>Twelver Shia evidence</h3><p>{review.shia}</p></section></div>
      <h3>Common ground</h3><p>{review.alignment}</p>
    </section>
    <section id="report" className="fd-focus">
      <p className="rr-tag">{focus.tradition} · {selected?"Used in the current comparison":"Additional comparison outside the scale"}</p>
      <h2>{reading.title}</h2><a href={focus.url}>{focus.label} ↗</a>
      <p>{reading.finding}</p><h3>Transmission and grading</h3>
      <p>{reading.grade||focus.assessment||"No individual grade documented here."}</p><p>{reading.limit}</p>
      <nav><Link href={reportPath(focus.id)}>Follow the chain →</Link><Link href={"/turath/reports/?study="+id}>Compare reports →</Link></nav>
    </section>
    <section><h2>Historical setting</h2><p>{d.assessment.history}</p>
      {(profiles.length>0||timeline.length>0)&&<nav aria-label="Historical background">
        {profiles.map(p=><Link href={"/people/"+p.id+"/"} key={p.id}>{p.short}</Link>)}
        {timeline.length>0&&<Link href="/timeline/">Timeline · {timeline.map(e=>e[1]).join(", ")}</Link>}
      </nav>}
      <h3>Independence of the evidence</h3><p>{d.assessment.independence}</p>
    </section>
    <section id="finding"><h2>{d.open?"Mīzān · Still open":"Mīzān · Current finding"}</h2>
      <div className="rr-pair fd-claim"><section><span className="rr-tag">{d.open?"Argument A":"Stronger argument"}</span><p>{d.winner}</p></section>
        <section><span className="rr-tag">{d.open?"Argument B":"Weaker argument"}</span><p>{d.loser}</p></section></div>
      <p>{d.reassessment.reason}</p><h3>Challenge to the inference</h3><p>{test.challenge}</p>
      <details><summary>Original objection and revision test</summary><p>{d.objection}</p><h3>What would change the finding?</h3><p>{d.test}</p></details>
      <nav><Link href={mizan}>Test the evidence filters in Mīzān →</Link></nav>
    </section>
    <section id="sources"><h2>Trace the sources</h2>
      <p>Each location is counted once in this dossier. Multiple records may share a witness. Additional comparisons leave the current finding unchanged.</p>
      {groupNames.map(group=>{
        const list=sources.filter(s=>s.group===group);
        if(!list.length)return null;
        return <details key={group}><summary>{group} · {list.length}</summary>
          {list.map(({ref:r,report,selected:used})=><div className="fd-record" key={r.id}>
            <span className="fd-source">{r.tradition} · {used?"Used in Mīzān":"Additional comparison"}</span>
            <strong>{r.work}</strong><small>{r.edition} · {r.locator}</small>
            {(report?.reading?.finding||r.note)&&<p>{report?.reading?.finding??r.note}</p>}
            {report&&<p><small>{report.reading?.grade||report.assessment||"No grade recorded here."}</small></p>}
            <nav><a href={r.url}>Open edition ↗</a>{report&&<Link prefetch={false} href={reportPath(report.id)}>Report details →</Link>}</nav>
          </div>)}
        </details>;
      })}
    </section>
    <p className="rr-fine">Original AI analysis · OpenAI Codex · 27 December 2026. Linked digital editions. Source counts include commentary and grammar. A recorded grade concerns the cited version. Independent print collation and full narrator review remain outstanding.</p>
    <nav className="fd-bottom"><Link href="/turath/dossiers/">All dossiers</Link><Link prefetch={false} href={dossierPath(next.id)}>Next · {next.topic.name} →</Link></nav>
  </article>;
}
