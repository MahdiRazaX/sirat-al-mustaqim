"use client";

import Link from "next/link";
import {useEffect,useState,useSyncExternalStore} from "react";
import {readerURL} from "../lib/quran-reference";
import {advance,trail,type Visit} from "../lib/reading-trail";
import {Bookmarks} from "./bookmarks";

const consent="sirat:keep-place:v1",positions="sirat:recent:v1",signal="sirat:reading";
function subscribe(f:()=>void){
  window.addEventListener(signal,f);
  window.addEventListener("storage",f);
  return ()=>{window.removeEventListener(signal,f);window.removeEventListener("storage",f)};
}
function state(){
  try{return localStorage.getItem(consent)==="yes"?localStorage.getItem(positions)??"[]":null}
  catch{return null}
}
function useTrail(){
  return useSyncExternalStore(subscribe,state,()=>null);
}
function remember(place:Visit){
  const current=state();
  if(current===null)return;
  try{
    const next=JSON.stringify(advance(current,place));
    if(next===current)return;
    localStorage.setItem(positions,next);
    window.dispatchEvent(new Event(signal));
  }catch{/* Storage may be blocked. Keep the reader usable. */}
}
export function ReadingPlace({label,href}:Visit){
  useEffect(()=>{remember({label,href})},[label,href]);
  return null;
}

export function useVersePosition(ready:boolean,surah:number,ayah:number|null){
  useEffect(()=>{
    if(!ready||state()===null)return;
    const save=(verse:number)=>remember({label:"Quran "+surah+":"+verse,href:readerURL(surah,verse)});
    if(ayah){save(ayah);return}
    const rows=Array.from(document.querySelectorAll<HTMLElement>('.quran-source-verse[id^="verse-'+surah+'-"]'));
    let timer=0,anchored=false;
    function anchor(){
      const target=rows.find(el=>"#"+el.id===location.hash);
      anchored=!!target;
      if(target)save(Number(target.id.split("-").pop()));
    }
    function release(){anchored=false}
    function read(){
      if(anchored)return;
      const line=window.innerHeight*.32;
      const current=rows.find(el=>{const box=el.getBoundingClientRect();return box.top<=line&&box.bottom>line});
      if(current)save(Number(current.id.split("-").pop()));
    }
    function schedule(){window.clearTimeout(timer);timer=window.setTimeout(read,260)}
    const controller=new AbortController(),signal=controller.signal;
    anchor();
    schedule();
    for(const type of ["wheel","touchstart","pointerdown","keydown"]){
      window.addEventListener(type,release,{passive:true,signal});
    }
    window.addEventListener("hashchange",anchor,{signal});
    window.addEventListener("scroll",schedule,{passive:true,signal});
    return ()=>{window.clearTimeout(timer);controller.abort()};
  },[ready,surah,ayah]);
}

export function Resume(){
  const [place]=trail(useTrail());
  return place?<Link className="rp-resume" prefetch={false} href={place.href}>Continue reading · {place.label} →</Link>:null;
}

export function MyPath(){
  const raw=useTrail(),items=trail(raw);
  const [notice,say]=useState("");
  function edit(action:"enable"|"disable"|"clear"){
    try{
      if(action!=="enable")localStorage.removeItem(positions);
      if(action==="disable")localStorage.removeItem(consent);
      if(action==="enable")localStorage.setItem(consent,"yes");
      window.dispatchEvent(new Event(signal));
      say(action==="clear"?"Reading history cleared.":action==="disable"?"History erased and turned off.":"Reading history is on for this browser.");
    }catch{say("Storage is unavailable. Check your browser settings.")}
  }
  return <section className="rp-personal">
    <h1>My path</h1>
    <p>Bookmarks, notes and recent readings stay in this browser. Anyone who uses this browser profile can see them.</p>
    <section className="rp-inset">
      <h2>Continue reading</h2>
      <p>Keep up to 20 recent readings and the last verse you reached in each chapter. Turning this off erases recent readings and leaves your bookmarks intact.</p>
      <div className="rp-links">
        <button type="button" className="rp-action" onClick={()=>edit(raw===null?"enable":"disable")}>{raw===null?"Remember my place":"Turn off and erase history"}</button>
        {items.length>0&&<button type="button" onClick={()=>edit("clear")}>Clear history</button>}
      </div>
      <span role="status">{notice}</span>
      {items.map((item,i)=><Link className="rp-row" prefetch={false} key={item.href} href={item.href}>{i===0?"Resume · ":""}{item.label} →</Link>)}
    </section>
    <Bookmarks notes/>
  </section>;
}

export function CopyView({href,title}:{href:string;title:string}){
  const [result,set]=useState("");
  async function copy(){
    const link=new URL(href,window.location.origin).href;
    try{await navigator.clipboard.writeText(link);set("Link copied.")}
    catch{set(link)}
  }
  return <div className="rp-copy"><button type="button" onClick={copy}>{title}</button>
    <span role="status">{result}</span></div>;
}

export function ResumeBook({pages}:{pages:string[]}){
 const place=trail(useTrail()).find(v=>pages.includes(v.href));
 const chapter=place?pages.indexOf(place.href)+1:1;
 return <Link className="fb-start" href={place?.href??pages[0]} prefetch={false}>
  {place?"Resume chapter "+chapter:"Begin reading"} →
 </Link>;
}
