import Link from "next/link";
import {connection} from "next/server";
import {BookmarkButton} from "../../components/bookmarks";
import {MyPath,ReadingPlace,Resume} from "../../components/my-path";
import {VerseCard,SourceCredit} from "../../components/verse-lens";
import {getReadings} from "../../lib/reading-index";
import {collection,selection,paths,readAt,compare,url,type Entry,type Query} from "../../lib/research";
import {guidedStudyCount} from "../../lib/guided-paths";
import {series} from "../../lib/dossier-collection";
import {readerURL} from "../../lib/quran-reference";
import {termPath} from "../../lib/words";
import {guidedEvidence,checkpointVersePath} from "../../lib/guided-evidence";
import {witnessPath} from "../../lib/witness-path";
import {Comparison} from "./compare";
import {Results,Timeline} from "./explore";
import "../fieldwork.css";
import "./research.css";

export const metadata={title:"Research · Read, explore and compare",robots:{index:false}};
function EvidenceCheckpoint({id}:{id:string}){
  const note=guidedEvidence[id];
  if(!note)return null;
  return <section className="rp-reflect rp-checkpoint" aria-label="Evidence checkpoint">
    <h3>Evidence checkpoint</h3>
    <p><strong>Quran {note.verse} · Context</strong> — {note.quran}</p>
    <div className="rp-check-witnesses">
      {([["Sunni source",note.sunni],["Twelver Shia source",note.shia]] as const).map(([label,w])=><div key={label}>
        <h4>{label}</h4><p>{w.observation}</p><a href={w.url}>{w.label} ↗</a>
      </div>)}
    </div>
    <p><strong>What the evidence does not settle</strong> — {note.limit}</p>
    <p><strong>Test the inference</strong> — {note.test}</p>
    <nav className="rp-links" aria-label="Checkpoint sources and comparison">
      <Link href={checkpointVersePath(note.verse)}>Read the verse commentary →</Link>
      <Link href={"/turath/dossiers/"+id+"/"}>Inspect the source dossier →</Link>
    </nav>
    <p className="rp-check-credit">Original AI reading exercise · {note.checked??"1 January 2027"} · Based on cited editions and documented earlier comparisons; independent scholarly review pending.</p>
  </section>;
}
function JourneyNext({path,step}:{path:typeof paths[number];step:number}){
  const next=path.steps[step];
  return <nav className="rp-next" aria-label="Next reading">
          {step>1&&<Link href={readAt(path.id,step-1)+"#passage"}>← Previous</Link>}
          {next?<Link className="rp-action" href={readAt(path.id,step+1)+"#passage"}>Next · {next[1]} →</Link>:
          <Link className="rp-action" href={readAt(paths[(paths.indexOf(path)+1)%paths.length].id,1)}>Next journey · {paths[(paths.indexOf(path)+1)%paths.length].label} →</Link>}
        </nav>;
}
function Journey({path,step,rows,active}:{path:typeof paths[number];step:number;rows:Entry[];active:boolean}){
  const [id,title,prompt]=path.steps[step-1];
  const entry=rows.find(r=>r.id===id);
  const verse=entry&&getReadings()?.index.byRef.get(entry.topic.verse);
  const address=readAt(path.id,step);
  const label=path.label+" · "+step+" · "+title;
  return <>
    <header className="rp-lead">
      <div className="rp-overline">Guided reading</div>
      <h1>{path.title}</h1>
      <p>{path.intro}</p>
      <small>{guidedStudyCount} of {series.length} studies have guided checkpoints · {paths.length} journeys</small>
      <nav className="rp-tabs" aria-label="Choose a reading journey">
        <Link href="/book/">Illustrated book</Link>{paths.map(g=>
        <Link key={g.id} prefetch={false} href={readAt(g.id,1)} aria-current={g===path?"page":undefined}>{g.label}</Link>)}</nav>
    </header>
    <div className="rp-layout rp-reading" id="passage">
      <details key={path.id+step} className="guided-outline"><summary>Reading outline · {path.steps.length} steps</summary>
        <nav aria-label="Reading outline">{path.steps.map(([key,name],i)=>
          <Link key={key} prefetch={false} aria-current={step===i+1?"step":undefined} href={readAt(path.id,i+1)+"#passage"}>{i+1}. {name}</Link>)}</nav>
      </details>
      <nav className="rp-steps" aria-label="Steps in this reading">
        {path.steps.map(([key,name],i)=><Link key={key} prefetch={false} aria-current={step===i+1?"step":undefined} href={readAt(path.id,i+1)+"#passage"}>
          <span>0{i+1}</span><span>{name}</span>
        </Link>)}
      </nav>
      {entry&&verse?<article>
        {active&&<ReadingPlace label={label} href={address}/>}
        <div className="rp-label"><span>Step {step} of {path.steps.length} · {entry.topic.related?"Related verse":"Quran"} {verse.ref}</span>
          <BookmarkButton href={address} label={label}/></div>
        <h2>{title}</h2><p>{prompt}</p>
        <VerseCard row={verse}/>
        <div className="rp-line">
          <span>Arabic · Tanzil &nbsp; / &nbsp; English · Talal Itani</span>
          <BookmarkButton href={readerURL(verse.surah,verse.ayah)} label={"Quran "+verse.ref}/>
        </div>
        <section className="rp-reflect">
          <div className="rp-overline">Read closely</div>
          <h3><bdi dir="rtl" lang="ar">{entry.dossier.word.form}</bdi> · {entry.dossier.word.gloss}</h3>
          <p>{entry.dossier.word.reading}</p>
          <nav className="rp-links" aria-label="Follow the evidence">
            <Link href={termPath(id)}>Study the word →</Link>
            <Link href={compare(id)}>Compare both readings →</Link>
            {entry.witness&&<Link href={witnessPath(id)}>Trace the reports →</Link>}
          </nav>
        </section>
        <EvidenceCheckpoint id={id}/>
        <JourneyNext path={path} step={step}/>
        <SourceCredit/>
      </article>:<div><p role="status">This reading needs a matching study and source edition. The documented reading exercise remains available below.</p><EvidenceCheckpoint id={id}/><JourneyNext path={path} step={step}/></div>}
    </div>
  </>;
}
export default async function Research({searchParams}:{searchParams:Promise<Query>}){
  await connection();
  const p=await searchParams;
  const {view,q,path,step,id,mode}=selection(p);
  const rows=view==="path"?[]:await collection();
  return <div className={"rp rp-view-"+view}>
    <header className="rp-head">
      <div className="rp-mast">
        <Link className="rp-name" href="/research/">Research <bdi dir="rtl" lang="ar">البحث</bdi></Link>
        <form role="search" action="/research/" key={q} method="get">
          <input type="hidden" name="view" value="explore"/>
          <input name="q" type="search" dir="auto" aria-label="Search the collection" maxLength={160} defaultValue={q} placeholder="Verse, hadith or topic"/>
          <button type="submit">Search</button>
        </form>
      </div>
      <nav aria-label="Research sections">{[["read","Read"],["explore","Explore"],["compare","Compare"],["path","My path"]].map(([key,name])=>
        <Link prefetch={false} key={key} href={key==="read"?url():url({view:key})} aria-current={key===view?"page":undefined}>{name}</Link>)}
      </nav>
    </header>
    <div className="rp-body">
      {view==="read"&&<><Resume/><Journey path={path} step={step} rows={rows} active={!!p.path}/></>}
      {view==="explore"&&(q?<Results p={p} q={q} rows={rows}/>:<Timeline p={p} rows={rows}/>)}
      {view==="compare"&&<Comparison id={id} rows={rows} mode={mode}/>}
      {view==="path"&&<MyPath/>}
      {view!=="path"&&<footer className="rp-foot">AI research and self-review · Twelver Shia perspective with Sunni comparison. Independent scholarly review is pending. <Link href="/methodology/">Methodology</Link></footer>}
    </div>
  </div>;
}
