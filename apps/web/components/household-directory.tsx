"use client";

import Link from "next/link";
import {useState} from "react";
import {householdFor} from "../lib/household";

type Entry={id:string;title:string;place:string;milestone:string};
export function HouseholdDirectory({rows}:{rows:Entry[]}){
 const [query,setQuery]=useState("");
 const clean=query.trim();
 const ref=clean.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0)).replace(/\s/g,"");
 const profiles=householdFor(/^\d+:\d+$/.test(ref)?{verse:ref}:{query:clean});
 return <section aria-label="Chronology" id="household-index">
  <div className="hh-search">
   <label htmlFor="hh-filter">Find a person, place or verse</label>
   <div>
    <input id="hh-filter" type="search" dir="auto" placeholder="Fāṭimah, Karbala, 3:61…" value={query}
     onChange={e=>setQuery(e.target.value)} maxLength={100} aria-controls="hh-rows"/>
    <button type="button" onClick={()=>setQuery("")}>Show all</button>
   </div>
  </div>
  <div className="hh-key">
   <span role="status">{profiles.length} {profiles.length===1?"biography":"biographies"}</span>
   <span>AH · Hijri years</span>
  </div>
  <ol id="hh-rows" className="hh-rows">
   {rows.map(r=>{
    const p=profiles.find(v=>v.id===r.id);
    if(!p)return null;
    return <li key={p.id} id={"life-"+p.id}>
     <Link href={p.href} prefetch={false}>
      <span className="hh-marker">{r.milestone}<small>{r.place}</small></span>
      <span className="hh-name">{p.name}<small>{r.title}</small></span>
      <span className="hh-script" lang="ar" dir="rtl">{p.arabic}</span>
      <span className="hh-arrow" aria-hidden="true">→</span>
     </Link>
    </li>;
   })}
  </ol>
  {!profiles.length&&<p>No matching biographies. Try a shorter name or <Link href={"/search/?q="+encodeURIComponent(clean)}>search across the site</Link>.</p>}
 </section>;
}
