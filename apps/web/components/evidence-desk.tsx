"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { ReadingPlace } from "./my-path";
import { StudyVerse } from "./quran-reader";
import { EvidenceBalance } from "./evidence-balance";
import { chapters } from "../lib/chapters";
import {notesById, termPath,primaryFor,extendedFor} from "../lib/words";
import type { topics } from "../lib/topics";
import { sourcesById } from "../lib/reassessment";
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
  up:"M5 19 19 5M6 5h13v13", arrow:"M3 12h18m-7-7 7 7-7 7",
};
function Icon({name}:{name:keyof typeof symbols}){
  return <svg className="desk-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
    strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={symbols[name]}/></svg>;
}

const cloak=reportPairs().find(pair=>pair.topic.id==="purification");

// A study's source selection travels with the URL. Leave its hash for the
// document anchors, including older /mizan/#study links and review links.
const paneChange="sirat:study-pane";
function observeLocation(update:()=>void) {
  window.addEventListener(paneChange,update);
  window.addEventListener("popstate",update);
  window.addEventListener("hashchange",update);
  return ()=>{
    window.removeEventListener(paneChange,update);
    window.removeEventListener("popstate",update);
    window.removeEventListener("hashchange",update);
  };
}
function selectPane(pane:Pane) {
  const url=new URL(window.location.href);
  url.searchParams.set("pane",pane.toLowerCase());
  window.history.replaceState(window.history.state,"",url);
  window.dispatchEvent(new Event(paneChange));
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
    const extended=extendedFor(study.id);
    return <div className="dl-pane">
      <span className="desk-kicker">Dalālah · Quran {note.verse}</span>
      <h2><bdi lang="ar" dir="rtl">{note.form}</bdi> {note.gloss}</h2>
      <p><strong>Root </strong><bdi lang="ar" dir="rtl">{[...note.root].join(" ")}</bdi> · {note.grammar}</p>
      <p>{note.reading}</p>
      <nav className="dl-links" aria-label="Study this word">
        <Link prefetch={false} href={termPath(study.id)}>Open word study →</Link>
        {extended&&extended!==study.id&&<Link prefetch={false} href={termPath(extended)}>Compare {notesById.get(extended)?.gloss} →</Link>}
        {primaryFor(note.verse).filter(([k])=>k!==study.id&&k!==extended).map(([k,name])=><Link key={k} href={termPath(k)}>{name} →</Link>)}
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
  const href=useSyncExternalStore(observeLocation,()=>window.location.href,()=>"");
  const url=href?new URL(href):null;
  const requested=url?.searchParams.get("pane")?.toLowerCase();
  const pane=data.panes.find(p=>p.toLowerCase()===requested) ??
    (data.panes.includes(data.first)?data.first:"Quran");
  const reading=study.id+"-reading";
  const chapter=chapters[study.surah-1];
  const arabic=data.mubahilah?"المباهلة":topic.aliases.find(a=>/^[\u0600-\u06ff ]+$/.test(a));
  const matrix="#"+study.id+"-matrix";
  const active=url?.hash==="#"+study.id?"question":
    mode!=="all"||url?.hash===matrix?"finding":"evidence";
  return <div className="evidence-desk" id={study.id} tabIndex={-1}>
    <div className="desk-main">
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
          <a href={"#"+study.id} aria-current={active==="question"?"location":undefined}>Question</a>
          {mode==="all"&&<a href={"#"+reading} aria-current={active==="evidence"?"location":undefined}>Evidence</a>}
          <a href={matrix} aria-current={active==="finding"?"location":undefined}>Finding</a>
          <Link href={"/research/?view=compare&study="+study.id} prefetch={false}>Compare</Link>
        </nav>
        {mode==="all"&&<>
          <section className="desk-reading" id={reading} tabIndex={-1} aria-label="Study evidence">
            <div className="desk-filter">
              <label>
                <span>Study material</span>
                <select aria-controls="desk-reading" value={pane} onChange={event=>{
                  const choice=data.panes.find(p=>p===event.target.value);
                  if(choice)selectPane(choice);
                }}>
                  {data.panes.map(p=><option value={p} key={p}>{p==="Mizan"?"Reasoning":p}</option>)}
                </select>
              </label>
              <a href={"#"+study.id+"-sources"}>All sources ({study.references.length})</a>
            </div>
            <div id="desk-reading" aria-live="polite">
              <EvidencePanel study={study} decision={decision} data={data} pane={pane}/>
            </div>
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
            <Link href={"/contribute/?study="+study.id}>＋ Add evidence</Link>
          </div>
        </>}
        {children}
      </div>
    </div>
  </div>;
}
