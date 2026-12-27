"use client";

import {useEffect,useState,useSyncExternalStore} from "react";
import Link from "next/link";
import {chapters} from "../lib/chapters";
import {Icon} from "./icon";

const storageKey="sirat.reader.v1";
const event="sirat:reading";
export const themes=["Light","Sepia","Dark"] as const;
type Theme=typeof themes[number];
type ReaderState={
  theme:Theme; size:number; english:boolean; remember:boolean;
  completed:string[]; saved:string[]; recent:string[]; verse:string;
};
const empty:ReaderState={theme:"Light", size:1, english:true, remember:true, completed:[], saved:[], recent:[], verse:""};
let state=empty,loaded=false,volatile=false;
function valid(id:unknown):id is string{
  if(typeof id!=="string")return false;
  if(/^[a-z][a-z0-9-]{0,79}$/.test(id))return true;
  if(!/^[1-9]\d{0,2}:[1-9]\d{0,2}$/.test(id))return false;
  const [s,a]=id.split(":").map(Number);
  return !!chapters[s-1] && a<=chapters[s-1].ayahCount;
}
function snapshot(){
  if(loaded)return state;
  loaded=true;
  try{
    const value=JSON.parse(localStorage.getItem(storageKey)||"{}");
    const list=(v:unknown)=>Array.isArray(v)?Array.from(new Set(v.filter(valid))):[];
    state={
      theme:themes.includes(value?.theme)?value.theme:"Light",
      size:[0,1,2,3].includes(value?.size)?value.size:1,
      english:value?.english!==false,remember:value?.remember!==false,
      completed:list(value?.completed).filter(id=>!id.includes(":")).slice(0,80),saved:list(value?.saved),recent:list(value?.recent).slice(0,12),
      verse:valid(value?.verse)&&value.verse.includes(":")?value.verse:""
    };
  }catch{state=empty}
  return state;
}
function subscribe(update:()=>void){
  const refresh=(e:StorageEvent)=>{
    if(e.key===storageKey||!e.key){loaded=false;update()}
  };
  window.addEventListener("storage",refresh);
  window.addEventListener(event,update);
  return ()=>{window.removeEventListener("storage",refresh);window.removeEventListener(event,update)};
}
export function useReading(){
  return useSyncExternalStore(subscribe,snapshot,()=>empty);
}
export function useSetting<K extends keyof ReaderState>(key:K){
  return useSyncExternalStore(subscribe,()=>snapshot()[key],()=>empty[key]);
}
export function setReading(patch:Partial<ReaderState>){
  state={...snapshot(),...patch};
  try{localStorage.setItem(storageKey,JSON.stringify(state));volatile=false}
  catch{volatile=true}
  window.dispatchEvent(new Event(event));
}
export function remember(id:string){
  const {remember,recent,verse}=snapshot();
  if(!valid(id)||!remember||id===recent[0])return;
  const chapter=id.includes(":")?id.split(":")[0]+":":"";
  const rest=recent.filter(t=>t!==id&&(!chapter||!t.startsWith(chapter)));
  setReading({recent:[id,...rest].slice(0,12),verse:chapter?id:verse});
}
export function ThemePicker(){
  const theme=useSetting("theme");
  useEffect(()=>{
    document.documentElement.dataset.appearance=theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",({Light:"#F8F4E9",Sepia:"#F1E4CA",Dark:"#10221E"})[theme]);
  },[theme]);
  return <div className="appearance" role="group" aria-label="Reading theme">
    {themes.map(t=><button key={t} aria-pressed={theme===t} onClick={()=>setReading({theme:t})}>{t}</button>)}
  </div>;
}
export function SaveButton({id}:{id:string}){
  const saved=useSetting("saved"),active=saved.includes(id);
  const label=id.includes(":")?"verse "+id:"debate";
  return <button className="save-action" type="button" aria-label={(active?"Unsave ":"Save ")+label} aria-pressed={active}
    onClick={()=>setReading({saved:active?saved.filter(item=>item!==id):[id,...saved]})}>
      <Icon name="saved"/>{active?"Saved":"Save"}
    </button>;
}
export function StorageNote(){
  useReading();
  return volatile?<p role="status" className="credit">Device storage is unavailable. Changes last until you reload.</p>:null;
}
export function verseLink(verse:string){
  const [s,a]=verse.split(":").map(Number);
  return {title:chapters[s-1].name+" · "+verse,href:"/quran/"+s+"/#verse-"+s+"-"+a};
}
export function ContinueReading({start=false}:{start?:boolean}){
  const verse=useSetting("verse");
  if(!verse&&!start)return null;
  const entry=verse?verseLink(verse):{title:"Al-Fātiḥah",href:"/quran/1/"};
  return <Link className="resume" prefetch={false} href={entry.href}><Icon name="book"/>
    <span><small>{verse?"Continue reading":"Begin reading"}</small>{entry.title}</span><Icon name="arrow"/></Link>;
}
export function ReadingProgress({surah,ayah}:{surah:number;ayah:number|null}){
  const [current,setCurrent]=useState(ayah||1);
  const count=chapters[surah-1].ayahCount;
  useEffect(()=>{
    if(ayah){remember(surah+":"+ayah);return}
    const verses=Array.from(document.querySelectorAll<HTMLElement>(".quran-source-verses > li"));
    if(!verses.length)return;
    const list=verses[0].parentElement!;
    let index=0,frame=0,lockedUntil=0;
    // Capture the reading location while the layout is stable. A sticky toolbar can
    // lose its sticky positioning in landscape and pull the browser back to verse 1.
    let layout="",anchor:{node:HTMLElement;top:number;ratio:number}|null=null;
    const unlock=()=>{lockedUntil=0};
    const track=()=>{
      frame=0;
      const line=Math.min(window.innerHeight*.38,300);
      const next=[innerWidth,list.offsetHeight,list.offsetWidth,list.offsetTop].join("/");
      const changed=layout!==next;
      layout=next;
      if(anchor && changed)lockedUntil=performance.now()+460;
      if(anchor && performance.now()<lockedUntil){
        const rect=anchor.node.getBoundingClientRect();
        // Keep an in-verse offset for a long passage. Short verses align below the controls.
        const top=anchor.top>=0?Math.min(anchor.top,line-4):line-anchor.ratio*rect.height;
        if(Math.abs(rect.top-top)>1)window.scrollBy({top:rect.top-top,behavior:"instant"});
        return;
      }
      while(index>0 && verses[index].getBoundingClientRect().top>line)index--;
      while(index+1<verses.length && verses[index+1].getBoundingClientRect().top<=line)index++;
      const target=verses[index],rect=target.getBoundingClientRect();
      anchor=rect.top<=line && rect.bottom>line && window.scrollY>0
        ? {node:target,top:rect.top,ratio:(line-rect.top)/rect.height}:null;
      if(rect.top>innerHeight-60||rect.bottom<0)return;
      const n=index+1;
      setCurrent(n);
      if(rect.top<=line||scrollY<100)remember(surah+":"+n);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(track)};
    const input=["pointerdown","touchstart","wheel","keydown","hashchange"];
    input.forEach(event=>window.addEventListener(event,unlock,{passive:true}));
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    const resize=new ResizeObserver(schedule);
    resize.observe(list);
    return ()=>{
      cancelAnimationFrame(frame);
      input.forEach(event=>window.removeEventListener(event,unlock));
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      resize.disconnect();
    };
  },[surah,ayah]);
  return <div className="reading-progress">
    <span>{surah}:{current}</span><progress aria-label="Verse position" max={count} value={current}/><span>{count}</span>
  </div>;
}
