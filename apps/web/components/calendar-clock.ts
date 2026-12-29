"use client";
import {useSyncExternalStore} from "react";
import {localDay} from "../lib/observances";

const preference="sirat-calendar-zone-v1",change="sirat-calendar-zone";
let memory:string|undefined;
function preferences(){
 if(memory!==undefined)return memory;
 try{return localStorage.getItem(preference)??""}catch{return ""}
}
export function setCalendarZone(zone:string){
 memory=zone;
 try{if(zone)localStorage.setItem(preference,zone);else localStorage.removeItem(preference)}catch{/* Browser storage is optional. */}
 window.dispatchEvent(new Event(change));
}
function snapshot(){
 const stored=preferences();
 const local=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
 try{return localDay(new Date(),stored||local)+"|"+(stored||local)+"|"+stored}
 catch{return localDay()+"|"+local+"|"}
}
function subscribe(refresh:()=>void){
 const sync=(e:StorageEvent)=>{if(e.key===preference||e.key===null){memory=undefined;refresh()}};
 const timer=window.setInterval(refresh,30000);
 window.addEventListener(change,refresh);
 window.addEventListener("storage",sync);
 window.addEventListener("focus",refresh);
 document.addEventListener("visibilitychange",refresh);
 return ()=>{
  window.clearInterval(timer);
  window.removeEventListener(change,refresh);
  window.removeEventListener("storage",sync);
  window.removeEventListener("focus",refresh);
  document.removeEventListener("visibilitychange",refresh);
 };
}
export function useCalendarClock(){
 const [today,zone,saved]=useSyncExternalStore(subscribe,snapshot,()=>"||").split("|");
 return {today,zone,saved};
}
