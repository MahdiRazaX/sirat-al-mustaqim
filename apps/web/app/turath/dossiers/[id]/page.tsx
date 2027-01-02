import {comparisonFor} from "../../../../lib/witnesses";
import {witnessPath} from "../../../../lib/witness-path";
import {chainReading} from "../../../../lib/chain-reading";
import {ChainPanel} from "../../../../components/chain-panel";
import {cumulative,reviewPath} from "../../../../lib/cumulative";
import Link from "next/link";
import {notFound} from "next/navigation";
import {connection} from "next/server";
import {publicResearch,released} from "../../../../lib/public-reader";
import {publishedStudies} from "../../../../lib/archive-records";
import {dossierPath} from "../../../../lib/foundations";
import {collectionDossier,series} from "../../../../lib/dossier-collection";
import {evidenceOptions,evidenceFor} from "../../../../lib/evidence-views";
import {readerURL} from "../../../../lib/quran-reference";
import {passageReading} from "../../../../lib/passage-readings";
import {reportPath} from "../../../../lib/report-path";
import {people,events} from "../../../../lib/history";
import {paths,readAt} from "../../../../lib/research";
import {termPath} from "../../../../lib/words";
import "../../reports/reports.css";
import "../dossiers.css";

type Props={params:Promise<{id:string}>};
const versePath=(ref:string)=>{const [s,a]=ref.split(":").map(Number);return readerURL(s,a);};
export async function generateMetadata({params}:Props){
  const {id}=await params;
  const entry=series.find(x=>x.id===id);
  if(!entry)notFound();
  return {title:entry.topic.name+" · Evidence dossier",alternates:{canonical:dossierPath(id)}};
}
export default async function EvidenceFile({params}:Props){
  const {id}=await params;
  const position=series.findIndex(x=>x.id===id);
  if(position<0)notFound();
  const {topic,group}=series[position];
  const next=series[(position+1)%series.length];
  const mizan="/mizan/"+id+"/";
  const journey=paths.find(p=>p.steps.some(s=>s[0]===id));
  const guided=journey?readAt(journey.id,journey.steps.findIndex(s=>s[0]===id)+1):null;
  await connection();
  const data=released?await publicResearch():null;
  const study=data&&publishedStudies({studies:data.studies.filter(s=>s.id===id),editions:data.editions.filter(e=>e.id===id)})[0];
  const dossier=study&&collectionDossier(study);
  if(!dossier)return <article className="rr fd"><Link href="/turath/dossiers/">← All dossiers</Link>
    <h1>{topic.name}</h1><p>This dossier is waiting for a matching edition and review. Its conclusions are withheld.</p><p>Independent scholarly review pending.</p>
    <nav><Link href={mizan}>Check the current study →</Link>{guided&&<Link href={guided}>Guided reading →</Link>}</nav></article>;
  const {decision:d,review,word,test,focus,reading,sources,verses,paired,related,parent}=dossier;
  const comparison=passageReading(id,d.reassessment.revision);
  const note=cumulative(dossier);
  const chains=chainReading(note);
  const further=series.filter(s=>s.id===parent||s.id===related);
  const reports=sources.filter(s=>s.report);
  const traditions=new Set(reports.map(s=>s.ref.tradition));
  const context=group==="Quran in context";
  const karbala=group==="Karbala and the Umayyads";
  const missing=["Sunni","Twelver Shia"].filter(t=>!traditions.has(t));
  const eventsByStudy:Record<string,string>={
    "siffin-responsibility":"event-6","basra-authority":"event-jamal","delayed-pledge":"event-2",
    "pledge-kinship":"event-2","successor-precedents":"event-3","prophetic-choice":"event-2","mawla-meaning":"event-1"
  };
  const eventId=karbala?"event-9":eventsByStudy[id];
  const timeline=events.filter(e=>eventId?e[5]===eventId:e[4]===id);
  const associated=new Set<string>(eventId?timeline.flatMap(e=>[...e[3]]):[]);
  if(karbala)associated.clear();
  if(karbala)associated.add("husayn");
  const groupNames=["Sunni reports","Twelver Shia reports","Tafsir","Arabic grammar","History and studies"];
  const profiles=people.filter(p=>p.topics.includes(id)||associated.has(p.id)||(["mubahilah","delegation-rank"].includes(id)&&["ali","muhammad"].includes(p.id)));
  const selected=sources.some(s=>s.report?.id===focus?.id&&s.selected);
  return <article className="rr fd">
    <nav><Link href="/turath/dossiers/">← All dossiers</Link><Link href={"/turath/dossiers/?group="+encodeURIComponent(group)}>{group}</Link><Link href={mizan}>Open Mīzān</Link><Link href={"/research/?view=compare&study="+id}>Evidence map</Link>{guided&&<Link href={guided}>Guided reading →</Link>}</nav>
    <header><p className="rr-tag">Evidence dossier {position+1} / {series.length} · Quran {topic.verse}</p>
      <h1>{test.title}</h1><p>{d.question}</p>
      <small>AI analysis · {sources.length} source locations · {verses.length} Quran passages</small>
    </header>
    <nav className="fd-strip" aria-label="In this dossier">
      <a href="#review">Review</a>{chains&&<a href="#chains">Hadith chains</a>}<a href="#text">Wording</a><a href="#cases">Both readings</a>{focus&&<a href="#report">Report</a>}
      {comparison&&<a href="#passages">Compare texts</a>}<a href="#finding">Mīzān</a><a href="#sources">Sources</a>
    </nav>
    <section className="fd-focus" id="review">
      <p className="rr-tag">Mīzān · Cumulative AI review · {note?.status??"Withheld"}</p>
      <p className="rr-fine">Independent scholarly review pending. This review may narrow or leave open the earlier finding; it does not change the edition-specific scale or its filtered views.</p>
      <Link href={mizan+"#"+id+"-matrix"}>Open the original scale and evidence filters →</Link>
      {note?<><h2>{d.question}</h2>
        <p>{note.reason}</p>
        <Link style={{minHeight:44,display:"inline-flex",alignItems:"center"}} prefetch={false} href={"/scholarship/"+id+"/"}>Review this study or suggest a correction →</Link>
        <details><summary>Compare with the earlier finding</summary>
          <p>{d.open?"Open question":d.winner}</p><p>{d.reassessment.reason}</p>
          <a href="#finding">See both arguments and filters ↓</a>
        </details>
        <details><summary>Challenge this reading</summary>
          <p>{comparison?.check??test.challenge}</p>
          <h3>What could change it?</h3><p>{d.test}</p>
        </details>
        <details><summary>Key evidence · {note.evidence.length} locations</summary>
          {note.evidence.map(r=><div key={r.id} className="fd-record">
            <span className="fd-source">{r.tradition} · {r.edition}</span>
            <nav><a href={r.url}>{r.work} · {r.locator} ↗</a></nav>
          </div>)}
          <p>These locations may share a witness. See the full dossier for transmission and context.</p>
        </details></>:<p>The expanded evidence needs a matching review before a conclusion can be shown.</p>}
      <nav>{comparisonFor(note)&&<Link href={witnessPath(id)}>Compare accounts →</Link>}{chains&&<a href="#chains">Trace the reports ↓</a>}<Link href={reviewPath}>All cumulative reviews →</Link><a href="#sources">Full bibliography</a></nav>
    </section>
    {chains&&<ChainPanel reading={chains}/>}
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
      {review.alignment&&<><h3>Common ground</h3><p>{review.alignment}</p></>}
      {paired&&<nav aria-label="Direct commentaries">{["ibn-","nur-"].map(prefix=>{
        const ref=sources.find(s=>s.ref.id===prefix+id)!.ref;
        return <a key={prefix} href={ref.url}>{prefix==="ibn-"?"Ibn Kathīr":"Nūr al-Qurʾān"} · {word.verse} ↗</a>;
      })}</nav>}
      {context&&<p className="fd-gap">This comparison uses the two commentaries on {word.verse}. A shared parent report appears here only when reviewed for this question. It stays outside the verse’s filtered evidence views. A report cited inside a commentary still needs a separate chain check.</p>}
    </section>
    {comparison&&<section id="passages">
      <p className="rr-tag">Arabic passage review · {comparison.fit}</p>
      <h2>What do the sources establish?</h2>
      <p>{comparison.result}</p>
      <div className="rr-pair">{["Sunni","Twelver Shia"].map(t=><section key={t}>
        <h3>{t} sources</h3>
        {comparison.sources.filter(p=>p.tradition===t).map(p=><div className="fd-passage" key={p.id}>
          <small>{p.kind} · {p.edition}</small>
          <nav><a href={p.url}>{p.work} · {p.locator} ↗</a></nav>
          <p>{p.summary}</p>
          <details><summary>Arabic and attribution</summary>
            <p>Find in Arabic · <bdi lang="ar" dir="rtl">{p.term}</bdi></p>
            <p>{p.route.length?"Selected links · "+p.route.join(" → "):"No continuous chain mapped here."}</p>
            <p>{p.grade||"No individual grade recorded for this passage."}</p>
            {p.key&&<Link href={reportPath(p.key)} prefetch={false}>Report and related studies →</Link>}
          </details>
        </div>)}
      </section>)}</div>
      <h3>What remains uncertain?</h3><p>{comparison.check}</p>
      <p className="fd-gap">This review tests the current finding. The scale retains its existing evidence and weights. Shared passages and alternate editions add no votes.</p>
    </section>}
    {focus&&reading&&<section id="report" className="fd-focus">
      <p className="rr-tag">{focus.tradition} · {selected?"Used in the current comparison":"Additional comparison outside the scale"}</p>
      <h2>{reading.title}</h2><a href={focus.url}>{focus.label} ↗</a>
      <p>{reading.finding}</p><h3>Transmission and grading</h3>
      <p>{reading.grade||focus.assessment||"No individual grade documented here."}</p><p>{reading.limit}</p>
      <nav><Link href={reportPath(focus.id)}>Inspect the transmission →</Link><Link href={"/turath/reports/?study="+id}>Compare reports →</Link></nav>
    </section>}
    <section><h2>Historical setting</h2><p>{d.assessment.history}</p>
      {(profiles.length>0||timeline.length>0)&&<nav aria-label="Historical background">
        {profiles.map(p=><Link href={"/people/"+p.id+"/"} key={p.id}>{p.short}</Link>)}
        {timeline.length>0&&<Link href="/timeline/">Historical timeline</Link>}
      {timeline.filter(e=>e[6]).map(e=><Link key={e[5]} href={"/turath/history/#"+e[6]}>{e[1]} · Compare accounts</Link>)}
        {karbala&&<Link href="/turath/stories/karbala/">Karbala · Illustrated history</Link>}
      </nav>}
      <h3>Independence of the evidence</h3><p>{d.assessment.independence}</p>
    </section>
    <section id="finding"><h2>{d.open?"Mīzān · Still open":"Mīzān · Earlier finding"}</h2>
      <div className="rr-pair fd-claim"><section><span className="rr-tag">{d.open?"Argument A":"Stronger argument"}</span><p>{d.winner}</p></section>
        <section><span className="rr-tag">{d.open?"Argument B":"Weaker argument"}</span><p>{d.loser}</p></section></div>
      <p>{d.reassessment.reason}</p><h3>Challenge to the inference</h3><p>{test.challenge}</p>
      <h3>What would change the finding?</h3><p>{d.test}</p>
      {test.challenge!==d.objection&&<details><summary>Original objection</summary><p>{d.objection}</p></details>}
      <details><summary>Does the finding change with the evidence?</summary>
        <p>These are the existing Mīzān readings. Additional dossier sources are excluded. The authenticated view follows the reader’s selected grading criteria.</p>
        {evidenceOptions.map(([mode,label])=>{
          if(mode==="all")return null;
          const view=evidenceFor(dossier.study,mode,d);
          if(!view)return <p key={mode}>{label} · Withheld</p>;
          const result=view.outcome==="open"?"Open":view.outcome==="same"?d.winner:d.loser;
          return <div className="fd-mode" key={mode}><b>{label}</b><p>{result}</p>
            <p>{view.reason}</p><small>{mode==="quran"?view.verses.length+" passages":view.records.length+" selected records"}</small></div>;
        })}
      </details>
      <nav><Link href={mizan}>Test the evidence filters in Mīzān →</Link></nav>
    </section>
    <section id="sources"><h2>Trace the sources</h2>
      <p>Each location is counted once in this dossier. Multiple records may share a witness. The earlier scale excludes the additional comparisons.</p>
      {!!missing.length&&<p className="fd-gap">{reports.length?"No separate "+missing[0]+" entry in the hadith directory. See the source types listed in this dossier.":"No standalone hadith entry for this question. See the source genres above."} This describes the current bibliography. It does not establish that a report is absent from the tradition.</p>}
      {id==="water-order"&&<p className="fd-gap">Rechecked al-Ṭabarī <a href="https://ablibrary.net/book_content/b/6254/311">4:311</a> and <a href="https://ablibrary.net/book_content/b/6254/312">4:312</a>. The water order and the deployment appear across the page break. Dār al-Maʿārif 5:412 is another edition of the same work. Compare <a href="https://najafdesertlibrary.com/book/%D8%A7%D9%84%D8%A5%D8%B1%D8%B4%D8%A7%D8%AF/v/2/p/86">al-Irshād 2:86</a> in the Najaf digital edition. Its account also distinguishes the order from the deployment.</p>}
      {!!reports.length&&!focus&&<nav><Link href={"/turath/reports/?study="+id}>Browse related reports →</Link></nav>}
      {groupNames.map(group=>{
        const list=sources.filter(s=>s.group===group);
        if(!list.length)return null;
        return <details key={group}><summary>{group} · {list.length}</summary>
          {list.map(source=>{const {ref:r,report,selected:used}=source;return <div className="fd-record" key={r.id}>
            <span className="fd-source">{r.tradition} · {used?"Used in Mīzān":"inherited" in source&&source.inherited?"Shared with parent · cumulative view only":"Additional comparison"}</span>
            <strong>{r.work}</strong><small>{r.edition} · {r.locator}</small>
            {(report?.reading?.finding||report?.audit?.finding||r.note)&&<p>{report?.reading?.finding??report?.audit?.finding??r.note}</p>}
            {report&&<p><small>{report.reading?.grade||report.audit?.grade||report.assessment||"No grade recorded here."}</small></p>}
            <nav><a href={r.url}>Open edition ↗</a>{report&&<Link prefetch={false} href={reportPath(report.id)}>Report details →</Link>}</nav>
          </div>})}
        </details>;
      })}
    </section>
    <nav aria-label="Connected dossiers">{further.map(s=>
      <Link key={s.id} href={dossierPath(s.id)}>{s.id===parent?"Parent study":"Compare"} · {s.topic.name} →</Link>)}</nav>
    <p className="rr-fine">Original AI analysis · OpenAI Codex · 27 December 2026. Linked digital editions. Source counts include commentary and grammar. A recorded grade concerns the cited version. Independent print collation and full narrator review remain outstanding.</p>
    <nav className="fd-bottom"><Link href="/turath/dossiers/">All dossiers</Link><Link prefetch={false} href={dossierPath(next.id)}>Next · {next.topic.name} →</Link></nav>
  </article>;
}
