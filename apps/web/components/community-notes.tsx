"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import type {PublishedNote} from "../lib/community";
import "./community-notes.css";

export function CommunityNotes({study}:{study:string}){
 const [notes,setNotes]=useState<PublishedNote[]>([]);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{
   let active=true;
   const load=async()=>{
     if(document.hidden)return;
     try{
       const res=await fetch("/api/community/published/?study="+encodeURIComponent(study),{cache:"no-store",credentials:"omit"});
       if(!res.ok)throw Error();
       const next=await res.json();
       if(active){setNotes(next);setFailed(false)}
     }catch{if(active){setNotes([]);setFailed(true)}}
   };
   void load();
   document.addEventListener("visibilitychange",load);
   window.addEventListener("pageshow",load);
   return ()=>{active=false;document.removeEventListener("visibilitychange",load);window.removeEventListener("pageshow",load)};
 },[study]);
 return <section className="community-notes" id="community">
   <div className="cn-header"><h2>Community sources &amp; stories</h2>
    <Link prefetch={false} href={"/contribute/?study="+study}>Add a source or story →</Link>
   </div>
   {failed&&<p>Published community notes could not be loaded.</p>}
   {notes.filter(n=>n.study===study).map(n=><article key={n.id} id={"note-"+n.id}>
    {n.withdrawn?<p>Withdrawn · <bdi>{n.reason}</bdi></p>:<>
     <p className="cn-meta">{n.kind==="source"?"Source note":"Historical account"} · Reviewed and published <time dateTime={n.published}>{n.published.slice(0,10)}</time></p>
     <h3><a rel="nofollow ugc noreferrer" href={n.url}><bdi>{n.title}</bdi> ↗</a></h3>
     <p className="cn-meta"><bdi>{n.author}</bdi> · <bdi>{n.edition}</bdi> · <bdi>{n.locator}</bdi></p>
     <p className="cn-writing" dir="auto">{n.claim}</p>
     <details><summary>Objection or uncertainty</summary><p className="cn-writing" dir="auto">{n.objection}</p></details>
     <p className="cn-meta">Community contribution · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Separate from the Mizan assessment</p>
    </>}
   </article>)}
 </section>;
}
