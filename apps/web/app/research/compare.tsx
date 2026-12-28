import Link from "next/link";
import {BookmarkButton} from "../../components/bookmarks";
import {ReadingPlace,CopyView} from "../../components/my-path";
import {PickStudy} from "../../components/pick-study";
import {compare,linked,moments,url,type Entry} from "../../lib/research";
import {evidenceOptions,evidenceFor,type EvidenceMode} from "../../lib/evidence-views";
import {dossierPath} from "../../lib/foundations";
import {people} from "../../lib/history";
import {termPath} from "../../lib/words";
import {reportPath} from "../../lib/report-path";
import {witnessPath} from "../../lib/witness-path";

function Connections({entry,rows}:{entry:Entry;rows:Entry[]}){
  const {dossier:d,id,witness,topic}=entry;
  const timeline=moments(entry);
  const profiles=people.filter(p=>p.topics.includes(id)||timeline.some(e=>e[3].some(key=>key===p.id))||
    (id==="mubahilah"&&["ali","muhammad"].includes(p.id)));
  const related=linked(entry,rows);
  return <aside className="rp-map" aria-labelledby="map-title">
    <h2 id="map-title">Evidence map</h2>
    <p>Follow a connection to see what the two studies share. A shared source may repeat the same testimony.</p>
    <div className="rp-root">{topic.name}</div>
    <div className="rp-tree">
      <details open><summary>Quran &amp; language</summary>
        <Link prefetch={false} href={termPath(id)}><bdi lang="ar" dir="rtl">{d.word.form}</bdi> · {d.word.gloss}</Link>
        {[...new Set(d.verses)].map(v=><Link key={v} prefetch={false} href={"/explore/?ref="+v}>{v===topic.verse?"Study verse":"Related verse"} · {v}</Link>)}
      </details>
      <details open={!!witness}><summary>Source records · {d.sources.length}</summary>
        {witness&&<Link prefetch={false} href={witnessPath(id)}>Compare transmissions →</Link>}
        {witness?.card.recheck&&<Link href={witnessPath(id)+"#test"}>Set aside selected reports →</Link>}
        <Link prefetch={false} href={dossierPath(id)+"#sources"}>See every source and its role →</Link>
        {d.sources.filter(s=>s.report).map(s=>
          <Link key={s.report!.id} prefetch={false} href={reportPath(s.report!.id)}>{s.ref.work} · {s.ref.locator}</Link>)}
      </details>
      {(timeline.length>0||profiles.length>0)&&<details open><summary>People &amp; events</summary>
        {timeline.map(e=><Link key={e[5]} href={url({view:"explore",event:e[5]})}>{e[0]} CE · {e[1]}</Link>)}
        {profiles.map(p=><Link prefetch={false} key={p.id} href={"/people/"+p.id+"/"}>{p.short}</Link>)}
      </details>}
      {related.length>0&&<details open><summary>Connected studies · {related.length}</summary>
        {related.map(r=><Link key={r.id} prefetch={false} href={compare(r.id)}>{r.title}<small>{r.reason}</small></Link>)}
      </details>}
    </div>
  </aside>;
}

export function Comparison({rows,id,mode}:{rows:Entry[];id:string;mode:EvidenceMode}){
  const entry=rows.find(r=>r.id===id);
  const picker=<PickStudy key={id} id={id} mode={mode} rows={rows.map(r=>({
    id:r.id,label:r.topic.verse+" · "+r.topic.name,group:r.group,
    keys:[r.id,r.question,r.dossier.word.form,r.dossier.word.root,...r.topic.aliases,...(r.group==="Karbala and the Umayyads"?["كربلاء"]:[])].join(" ")
  }))}/>;
  if(!entry)return <><h1>Compare readings</h1><p role="status">This study is unavailable or awaiting a matching review. Choose another study.</p>{picker}</>;
  const {dossier:d,note,topic,question}=entry;
  const subset=mode!=="all"?evidenceFor(d.study,mode,d.decision):null;
  const label=evidenceOptions.find(([k])=>k===mode)![1];
  const here=compare(id,mode);
  const status=subset?.outcome==="open"?"Open on this evidence":subset?.outcome==="same"?"Argument A leads":"Argument B leads";
  return <>
    <ReadingPlace href={here} label={topic.name+" · "+(mode==="all"?"Cumulative review":label)}/>
    {picker}
    <div className="rp-layout">
      <section>
        <div className="rp-label"><span>Mīzān · {topic.name}</span><BookmarkButton label={topic.name+" · "+label} href={here}/></div>
        <h1>{question}</h1>
        <nav className="rp-links" aria-label="Read the study">
          <Link href={"/quran/?ref="+topic.verse}>{topic.related?"Related verse":"Quran"} {topic.verse} →</Link>
          <Link href={"/mizan/"+id+"/"}>Full debate →</Link><Link href={dossierPath(id)}>Dossier →</Link>
        </nav>
        <div className="rp-pair">{(["Sunni","Twelver Shia"] as const).map(t=>{
          const cites=note.evidence.filter(r=>r.tradition===t);
          return <section key={t}><h2>{t} reading</h2>
            <p>{t==="Sunni"?d.review.sunni:d.review.shia}</p>
            <details><summary>Review sources · {cites.length}</summary>
              {cites.map(r=><a key={r.id} href={r.url}>{r.work} · {r.locator} ↗<small>{r.edition}</small></a>)}
            </details>
          </section>;
        })}</div>
        {d.review.alignment&&<p className="rp-muted">{d.review.alignment}</p>}
        <section id="weigh" className="rp-scale">
          <h2>What changes with the evidence?</h2>
          <p>Keep both readings in view. Change the evidence used to weigh the claim below.</p>
          <nav className="rp-tabs" aria-label="Evidence selection">{evidenceOptions.map(([key,name])=>
            <Link prefetch={false} key={key} href={compare(id,key)+"#weigh"} aria-current={key===mode?"page":undefined}>{key==="all"?"Cumulative review":name}</Link>)}</nav>
          <div className="rp-inset">
            {mode==="all"?<>
              <p className="rp-overline">Cumulative AI review · {note.status}</p><p>{note.reason}</p>
              <Link className="rp-row" prefetch={false} href={"/scholarship/"+id+"/"}>Check citations or suggest a correction →</Link>
              <small>Upheld retains the original conclusion. Narrowed limits it. Open leaves the question unresolved.</small>
            </>:subset?<>
              <p className="rp-overline">Filtered view · {label}</p>
              <h3>{status}</h3>
              <p><b>Argument A</b> · {d.decision.winner}</p><p><b>Argument B</b> · {d.decision.loser}</p>
              <p>{subset.reason}</p>
              <details><summary>Evidence in this view · {subset.records.length+subset.verses.length}</summary>
                {subset.records.map((r,i)=><a key={i} href={r.url}>{r.work} · {r.locator} ↗</a>)}
                {subset.verses.map(v=><Link key={v} prefetch={false} href={"/quran/?ref="+v}>Quran {v}</Link>)}
                {!subset.verses.length&&!subset.records.length&&<p>No records qualify in this study.</p>}
              </details>
              <small>These filters apply to the earlier Mīzān assessment. The cumulative review remains {note.status.toLowerCase()}.</small>
            </>:<p>This selection has no verified assessment.</p>}
            <CopyView key={here} href={here+"#weigh"} title={mode==="all"?"Copy cumulative review link":"Copy filtered view link"}/>
          </div>
          <details><summary>Strongest objection</summary><p>{d.test.challenge}</p></details>
          <details><summary>What would change this finding?</summary><p>{d.decision.test}</p></details>
          {entry.witness?.card.recheck&&<Link className="rp-row" href={witnessPath(id)+"#test"}>Test the claim without selected accounts →</Link>}
        </section>
      </section>
      <Connections entry={entry} rows={rows}/>
    </div>
  </>;
}
