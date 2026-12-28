"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ReadingPlace } from "./my-path";
import { BookmarkButton } from "./bookmarks";
import { StudyVerse } from "./quran-reader";
import { EvidenceBalance } from "./evidence-balance";
import { chapters } from "../lib/chapters";
import {notesById, termPath,primaryFor} from "../lib/words";
import { topics } from "../lib/topics";
import { areas, reassessments, sourcesById } from "../lib/reassessment";
import { people } from "../lib/history";
import { debateFor } from "../lib/debates";
import { evidenceFor, type EvidenceMode } from "../lib/evidence-views";
import { reportPairs } from "../lib/report-pairs";
import { readerURL } from "../lib/quran-reference";
import type { VerseStudy } from "../lib/verse-study";
import "./evidence-desk.css";

type Decision = NonNullable<ReturnType<typeof debateFor>>;
type Topic = typeof topics[number];
type RecordRef = VerseStudy["references"][number];
type Pane = "Words" | "Quran" | "Tafsir" | "Hadith" | "Accounts" | "Lives" | "Mizan";
type Reading = {label:string;title:string;body?:string;href:string;link?:string};

const symbols={
  search:"M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5.5 5.5",
  Quran:"M12 6C8 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
  Mizan:"M12 2v19M7 21h10M3 6l9-2 9 2M5 6l-4 9h8L5 6M2 15q3 5 6 0M19 6l-4 9h8l-4-9m-3 9q3 5 6 0",
  Turath:"M3 4h4v16H3ZM10 4h3v16h-3ZM15 5l3-1 4 15-3 1Z",
  upload:"M12 16V3m-6 6 6-6 6 6M3 15v5h18v-5",
  up:"M5 19 19 5M6 5h13v13", right:"M9 5l7 7-7 7", arrow:"M3 12h18m-7-7 7 7-7 7",
};
function Icon({name}:{name:keyof typeof symbols}){
  return <svg className="desk-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={symbols[name]}/></svg>;
}

const subjects=areas.map(area=>({area,items:topics.filter(t=>reassessments.get(t.id)?.area===area)}));
const cloak=reportPairs().find(pair=>pair.topic.id==="purification");

function Rail({study,area}:{study:VerseStudy;area:string}){
  return <aside className="desk-rail" aria-label="Mizan navigation">
    <div className="desk-rail-content">
      <Link className="desk-brand" href="/">Ṣirāṭ al-Mustaqīm<span lang="ar" dir="rtl">الصراط المستقيم</span></Link>
      <nav aria-label="Main sections" className="desk-primary">
        {(["Quran","Mizan","Turath"] as const).map(name=>
          <Link key={name} href={"/"+name.toLowerCase()+"/"} aria-current={name==="Mizan"?"location":undefined}><Icon name={name}/>{name}</Link>)}
      </nav>
      <div className="desk-kicker">Study by subject</div>
      <nav aria-label="Studies by subject" className="desk-subjects">
        {subjects.map(({area:name,items})=><details key={name} name="study-category">
          <summary className={area===name?"current-subject":""}><span>{name}</span><span>{items.length}</span></summary>
          {items.map(t=><Link key={t.id} href={"/mizan/"+t.id+"/"} prefetch={false}
            aria-current={t.id===study.id?"page":undefined}>{t.name}</Link>)}
        </details>)}
      </nav>
      <nav className="desk-tools" aria-label="Study tools">
        <Link href="/dalalah/">Dalālah · Word studies</Link><Link href="/#bookmarks">Bookmarks</Link>
        <Link href={"/contribute/?study="+study.id}><Icon name="upload"/>Contribute a source</Link>
      </nav>
    </div>
  </aside>;
}

function ReadingPair({title,items}:{title:string;items:Reading[]}){
  return <>
    <h2>{title}</h2>
    <div className="desk-pair">
      {items.slice(0,2).map(item=><section key={item.href}>
        <span className="desk-kicker">{item.label}</span>
        <h3>{item.title}</h3>
        {item.body&&<p>{item.body}</p>}
        <Link className="desk-read" prefetch={false} href={item.href}>{item.link??"Read the source"}<Icon name="up"/></Link>
      </section>)}
    </div>
    {items.length>2&&<details className="desk-more"><summary>{items.length-2} more {items.length===3?"reference":"references"}</summary>
      {items.slice(2).map(item=><p key={item.href}><Link prefetch={false} href={item.href}>{item.title} · {item.label}</Link>{item.body&&<> · {item.body}</>}</p>)}
    </details>}
  </>;
}

function isTafsir(r:RecordRef){
  return sourcesById.get(r.id)?.kind==="Tafsir" || /^(ibn-|nur-|kathir-|light-|tabari-5-55)/.test(r.id)
    || /^(https:\/\/(quran\.com\/|thaqalayn\.com\/quran\/|quran\.ksu\.edu\.sa\/tafseer\/))/.test(r.url);
}
function isHadith(r:RecordRef){
  return sourcesById.get(r.id)?.kind==="Hadith" || /^https:\/\/(sunnah\.com\/|thaqalayn\.com\/hadith\/)/.test(r.url);
}

function sourceReadings(refs:RecordRef[],tab:Pane):Reading[]{
  // Keep report locators distinct from the commentary around them. Use the notes attached
  // to this edition, never treat a bare verse locator as a commentary's interpretation.
  const ordered=refs.filter((r,i)=>refs.findIndex(a=>a.url===r.url)===i);
  const other=ordered.findIndex(r=>r.tradition!==ordered[0].tradition);
  if(other>1)ordered.splice(1,0,...ordered.splice(other,1));
  return ordered.map(r=>({
    title:r.work,label:r.tradition,href:r.url,link:tab==="Tafsir"?"Read commentary":"Read the source",
    body:r.locator+(r.note&&!r.note.startsWith("Verse locator")?" · "+r.note:""),
  }));
}

function material(study:VerseStudy,decision:Decision){
  const direct=(r:RecordRef)=>r.id==="ibn-"+study.id||r.id==="nur-"+study.id;
  const inherited=study.id.startsWith("context-");
  const commentary=study.references.filter(r=>isTafsir(r)&&
    (!inherited||direct(r)||decision.further.some(s=>s.id===r.id)))
    .sort((a,b)=>Number(direct(b))-Number(direct(a)));
  const accounts=study.references.filter(r=>!isTafsir(r)&&r.tradition!=="Arabic grammar");
  const reports=accounts.filter(isHadith);
  const history=decision.reassessment.area==="Karbala" || accounts.some(r=>!isHadith(r));
  const mubahilah=study.id==="mubahilah";
  const karbala=decision.reassessment.area==="Karbala";
  const profiles=people.filter(p=>p.topics.includes(study.id) || (mubahilah&&["ali","muhammad"].includes(p.id)) || (karbala&&p.id==="husayn"));
  const panes:Pane[]=["Quran"];
  if(notesById.get(study.id)?.verse===study.surah+":"+study.ayah)panes.push("Words");
  if(commentary.length)panes.push("Tafsir");
  if(accounts.length)panes.push(history?"Accounts":"Hadith");
  if(profiles.length)panes.push("Lives");
  panes.push("Mizan");
  const first:Pane=inherited||!accounts.length?"Tafsir":history?"Accounts":"Hadith";
  return {panes,first,commentary,accounts,reports,profiles,karbala,mubahilah};
}

function EvidencePanel({study,decision,pane,data}:{study:VerseStudy;decision:Decision;pane:Pane;data:ReturnType<typeof material>}){
  const {mubahilah,karbala,commentary,accounts,reports,profiles}=data;
  if(pane==="Words"){
    const note=notesById.get(study.id);
    if(!note)return null;
    return <div className="dl-pane">
      <span className="desk-kicker">Dalālah · Quran {note.verse}</span>
      <h2><bdi lang="ar" dir="rtl">{note.form}</bdi> {note.gloss}</h2>
      <p><strong>Root </strong><bdi lang="ar" dir="rtl">{[...note.root].join(" ")}</bdi> · {note.grammar}</p>
      <p>{note.reading}</p>
      <nav className="dl-links" aria-label="Study this word">
        <Link prefetch={false} href={termPath(study.id)}>Open word study →</Link>
        {note.deep&&note.deep!==study.id&&<Link prefetch={false} href={termPath(note.deep)}>Compare {notesById.get(note.deep)?.gloss} →</Link>}
        {primaryFor(note.verse).filter(([k])=>k!==study.id&&k!==note.deep).map(([k,name])=><Link key={k} href={termPath(k)}>{name} →</Link>)}
      </nav>
      <details className="dl-fold"><summary>How the two readings affect this question</summary>
        {(["shia","sunni"] as const).map(key=>{
          const view=evidenceFor(study,key,decision);
          if(!view)return null;
          return <section key={key}><h3>{key==="shia"?"Twelver Shia":"Sunni"} evidence</h3>
            <p>{view.reason}</p>
            {view.records.map(r=><a key={r.id} href={r.url}>{r.work} · {r.locator} ↗</a>)}
          </section>;
        })}
        <h3>What would change the finding?</h3><p>{decision.test}</p>
      </details>
    </div>;
  }
  if(pane==="Quran"){
    const related=evidenceFor(study,"quran",decision)?.verses.slice(1)??[];
    return <>
      <h2>Quran {study.surah}:{study.ayah}</h2>
      <StudyVerse studyId={study.id} surah={study.surah} ayah={study.ayah}/>
      <p>{decision.assessment.quran}</p>
      <nav className="study-links" aria-label="Read in context">
        <Link href={"/explore/?ref="+study.surah+":"+study.ayah}>Explore this verse</Link>
        {related.map(v=><Link key={v} href={"/quran/?ref="+v}>Quran {v}</Link>)}
      </nav>
    </>;
  }
  if(pane==="Mizan")return <>
    <h2>{mubahilah?decision.question:decision.open?"Where the evidence leaves a question open":"What supports the finding"}</h2>
    <p>{decision.reassessment.reason}</p>
    <a className="desk-read" href={"#"+study.id+"-matrix"}>Test the evidence <Icon name="arrow"/></a>
  </>;
  if(pane==="Lives")return <>
    <h2>{mubahilah?"The Prophet and the four he called":karbala?"Lives at Karbala":"Follow the biographies"}</h2>
    <nav className="desk-profiles" aria-label="Biographies">
      {profiles.map(p=><Link key={p.id} href={"/people/"+p.id+"/"}>{p.name}<Icon name="up"/></Link>)}
      {(mubahilah||karbala)&&<Link href={mubahilah?"/turath/stories/mubahilah/":"/turath/stories/karbala/"}>Read the illustrated story <Icon name="arrow"/></Link>}
    </nav>
  </>;
  if(pane==="Tafsir"){
    const items=sourceReadings(commentary,pane);
    if(decision.expansion?.citations.length===2){
      const {readings}=decision.expansion;
      for(const item of items){
        const id=commentary.find(c=>c.url===item.href)?.id;
        if(id==="ibn-"+study.id)item.body=readings.sunni.reason;
        if(id==="nur-"+study.id)item.body=readings.shia.reason;
      }
    }
    if(mubahilah){
      for(const item of items){
        if(item.title.startsWith("Ibn Kathīr") && item.href.includes("en-tafisr"))item.body="Ibn Kathīr places the invitation in the delegation’s dispute about Jesus (peace be upon him).";
        if(item.title==="An Enlightening Commentary")item.body="This commentary places Imam ʿAlī (peace be upon him) under “ourselves” in the invitation.";
      }
    }
    return <ReadingPair title="Commentary on the passage" items={items}/>;
  }
  const muslim=reports.find(r=>r.id==="muslim-2404d");
  if(mubahilah&&muslim&&cloak)return <ReadingPair title="The same four, two occasions" items={[
    {title:"Ṣaḥīḥ Muslim · 2404d",label:"Mubāhalah · 3:61",href:muslim.url,
      body:"Saʿd reports that the Prophet called ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them) when the verse was revealed."},
    {title:"Al-Kāfī · 1/4/64/1",label:"The cloak · 33:33",href:cloak.shiaURL,
      body:"In a report from Imam al-Ṣādiq (peace be upon him), the Prophet gathers the same four under his cloak in Umm Salamah’s home."},
  ]}/>;
  if(pane==="Accounts"&&decision.expansion){
    const row=decision.expansion;
    return <ReadingPair title="Read the accounts together" items={([
      ["Sunni",row.readings.sunni.reason],["Twelver Shia",row.readings.shia.reason]
    ] as const).map(([tradition,body])=>({
      title:tradition+" sources",label:row.name,body,
      href:"/turath/#"+study.id+"-"+(accounts.find(r=>r.tradition===tradition)??row.citations.find(r=>r.tradition===tradition)!).id,link:"Inspect the record"
    }))}/>;
  }
  return <><ReadingPair title={study.id.startsWith("context-")?"Related reports":pane==="Hadith"?"Compare the reports":"Accounts and sources"}
    items={sourceReadings(pane==="Hadith"?reports:accounts,pane)}/>
    <p className="desk-note">{decision.assessment.reports}</p></>;
}

export function EvidenceDesk({study,topic,decision,mode,children}:{
  study:VerseStudy;topic:Topic;decision:Decision;mode:EvidenceMode;children:ReactNode;
}){
  const data=material(study,decision);
  const [pane,setPane]=useState<Pane>(data.first);
  const chapter=chapters[study.surah-1];
  const arabic=data.mubahilah?"المباهلة":topic.aliases.find(a=>/^[\u0600-\u06ff ]+$/.test(a));
  const matrix="#"+study.id+"-matrix";
  return <div className="evidence-desk" id={study.id} tabIndex={-1}>
    <Rail study={study} area={decision.reassessment.area}/>
    <div className="desk-main">
      <header className="desk-glass">
        <nav aria-label="Breadcrumb">
          <Link href="/mizan/">Mizan</Link><Icon name="right"/>
          <span>{decision.reassessment.area}</span><Icon name="right"/>
          <strong>{data.mubahilah?"Mubāhalah":topic.name}</strong>
        </nav>
        <div className="desk-actions">
          <Link href="/research/?view=explore" aria-label="Search Quran and sources"><Icon name="search"/></Link>
          <BookmarkButton label={topic.name} href={"/mizan/"+study.id+"/"}/>
        </div>
      </header>
      <div className="desk-paper">
        <ReadingPlace href={"/mizan/"+study.id+"/"} label={topic.name}/>
        <header className="desk-title">
          <div>
            <div className="desk-kicker"><Link href={readerURL(study.surah,study.ayah)}>{topic.related?"Related · ":""}{chapter.name} · {topic.verse}</Link>
              <span lang="ar" dir="rtl">{arabic??chapter.arabic}</span>
            </div>
            <h1>{data.mubahilah?<>Who did the Prophet<br/> bring to Mubāhalah?</>:decision.question}</h1>
          </div>
          <a className="desk-scale" href={matrix} aria-label="Go to the evidence scale"><EvidenceBalance direction="balanced"/></a>
        </header>
        <nav className="desk-jump" aria-label="Study shortcuts">
          <a href={"#"+study.id}>Question</a>
          <a href={matrix}>Finding</a>
          <a href={"#"+study.id+"-sources"}>Sources</a>
          <Link href={"/research/?view=compare&study="+study.id} prefetch={false}>Compare</Link>
        </nav>
        {mode==="all"&&<>
          <div className="desk-switch" data-size={data.panes.length} role="group" aria-label="Study material">
            {data.panes.map(p=><button key={p} type="button" aria-pressed={pane===p} aria-controls="desk-reading" onClick={()=>setPane(p)}>{p}</button>)}
          </div>
          <section className="desk-reading" aria-live="polite" id="desk-reading">
            <EvidencePanel study={study} decision={decision} data={data} pane={pane}/>
          </section>
          <Link className="desk-insight" href={data.mubahilah?"/turath/stories/mubahilah/#argument":matrix} prefetch={false}>
            <span><span className="desk-kicker">{data.mubahilah?"The Twelver reading":"Weigh the arguments"}</span>
              {data.mubahilah?"Why does the choice of these four matter for guidance after the Prophet?":decision.reassessment.outcome==="open"?"Why does the combined evidence leave this question open?":"How do the sources support this finding?"}</span>
            <Icon name="arrow"/>
          </Link>
          {data.reports.length>0 && !study.id.startsWith("context-") && <nav className="study-links" aria-label="Report research">
            <Link prefetch={false} href={"/turath/reports/?study="+study.id}>Explore hadith and transmission routes →</Link>
          </nav>}
          <nav className="study-links" aria-label="Evidence dossier">
            <Link prefetch={false} href={"/research/?view=compare&study="+study.id}>Evidence map →</Link>
            <Link prefetch={false} href={"/turath/dossiers/"+study.id+"/#review"}>Cumulative AI review →</Link>
            <Link prefetch={false} href={"/turath/dossiers/"+study.id+"/"}>Read the evidence dossier →</Link>
          </nav>
          <div className="desk-credit">
            <span>AI analysis · Source comparison</span>
            <BookmarkButton label={topic.name} href={"/mizan/"+study.id+"/"}/>
            <Link href={"/contribute/?study="+study.id}>＋ Add evidence</Link>
          </div>
        </>}
        {children}
      </div>
    </div>
  </div>;
}
