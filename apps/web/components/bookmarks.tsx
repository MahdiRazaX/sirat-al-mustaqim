"use client";

import Link from "next/link";
import {validPlace} from "../lib/reading-trail";
import { createContext, useMemo, useState, useSyncExternalStore } from "react";

// The opening selector and the header's bookmark always refer to the same verse.
export const OpeningVerse = createContext<{ayah:number; select:(ayah:number)=>void}>({
  ayah:6, select:()=>{}
});

const storageKey = "sirat:bookmarks:v1";
const changed = "sirat-bookmarks-change";
const limit = 100;
type Bookmark = { href:string; label:string; note?:string };

function subscribe(notify:()=>void) {
  window.addEventListener("storage", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(changed, notify);
  };
}

function read() {
  try { return localStorage.getItem(storageKey); }
  catch { return null; }
}

function valid(value:unknown): value is Bookmark {
  if (!value || typeof value!=="object" || !("href" in value) || !("label" in value)) return false;
  return typeof value.href==="string" && typeof value.label==="string"
    && value.label.trim().length>0 && value.label.length<=240
    && (!("note" in value)||typeof value.note==="string"&&value.note.length<=1500)
    && (validPlace(value.href)||/^\/turath\/stories\/(?:[a-z0-9-]+\/)?$/.test(value.href));
}

function parse(input:string|null) {
  if (!input) return [];
  try {
    const rows:unknown = JSON.parse(input);
    if (!Array.isArray(rows)) return [];
    return rows.filter(valid).slice(0,limit);
  } catch { return []; }
}

function useBookmarks() {
  const raw = useSyncExternalStore(subscribe, read, ()=>null);
  return useMemo(()=>parse(raw),[raw]);
}

function save(item:Bookmark, keep:boolean) {
  if(!valid(item))return "This page cannot be saved.";
  const entries = parse(read()).filter(row=>row.href!==item.href);
  if (keep && entries.length>=limit) return "Remove a bookmark before adding another.";
  try {
    localStorage.setItem(storageKey,JSON.stringify(keep ? [item,...entries] : entries));
    window.dispatchEvent(new Event(changed));
    return "";
  } catch {
    return "This browser has disabled bookmark storage.";
  }
}

export function BookmarkButton({href,label}:Bookmark) {
  const saved = useBookmarks().some(item=>item.href===href);
  const [error, setError]=useState("");
  return <>
    <button className="bookmark-button" type="button" aria-label={"Bookmark "+label} aria-pressed={saved}
      title={saved ? "Remove bookmark" : "Save on this device"}
      onClick={()=>setError(save({href,label},!saved))}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill={saved?"currentColor":"none"} stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round">
        <path d="M6 3h12v18l-6-4-6 4z"/>
      </svg>
    </button>
    {error && <span role="alert" className="bookmark-error">{error}</span>}
  </>;
}

function Note({entry}:{entry:Bookmark}){
  const [message,setMessage]=useState("");
  return <details className="rp-note"><summary>{entry.note?"Read or edit note":"Add a note"}</summary>
    <form onSubmit={e=>{
      e.preventDefault();
      const current=parse(read()).find(x=>x.href===entry.href);
      if(!current||current.note!==entry.note){setMessage("This bookmark changed. Reopen it to continue.");return}
      const note=String(new FormData(e.currentTarget).get("note")??"").trim();
      const problem=save({...entry,note},true);
      setMessage(problem||(note?"Note saved in this browser.":"Note removed."));
    }}>
      <label>Private note<textarea name="note" rows={3} maxLength={1500} defaultValue={entry.note??""}/></label>
      <button type="submit">Save note</button> <span role="status">{message}</span>
    </form>
  </details>;
}

export function Bookmarks({notes=false}:{notes?:boolean}={}) {
  const entries=useBookmarks();
  const [error,setError]=useState("");
  return <section id="bookmarks" tabIndex={-1} className="bookmark-list" aria-labelledby="bookmarks-title">
    <h2 id="bookmarks-title">Bookmarks</h2>
    <p>{entries.length ? "Saved in this browser." : "Use the bookmark icon on a verse, study or story to save it in this browser."}</p>
    {entries.length>0 && <ul>{entries.map(entry=>
      <li key={entry.href}>
        <Link href={entry.href} prefetch={false}>{entry.label}</Link>
        {notes&&<Note entry={entry}/>}
        <button type="button" aria-label={"Remove "+entry.label} onClick={()=>setError(save(entry,false))}>Remove</button>
      </li>
    )}</ul>}
    {error && <p role="alert">{error}</p>}
  </section>;
}
