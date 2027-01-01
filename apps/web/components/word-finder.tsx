"use client";
import Link from "next/link";
import {useState} from "react";
import {mainWords,notesById,termPath,wordForms} from "../lib/words";
import {areas,reassessments} from "../lib/reassessment";
import {evidenceKey} from "../lib/evidence-search";
import {topics} from "../lib/topics";
import {westernDigits,verseReference} from "../lib/quran-reference";

// A numeric verse query is an exact address, not a substring of an alias.
const numericVerse=(query:string)=>/^\s*\d+\s*[:：/]\s*\d+\s*$/u.test(westernDigits(query));
const sameVerse=(id:string,query:string)=>{
  const ref=verseReference(query);
  return !!ref&&notesById.get(id)?.verse===ref.surah+":"+ref.ayah;
};

export const wordLabels=(id:string)=>{
  const n=notesById.get(id);
  const main=mainWords.find(m=>m[0]===id);
  return n?[...wordForms(n),n.root,[...n.root].join(" "),n.gloss,n.verse,...(main?.slice(1)??[])].join(" "):"";
};
function matches(id:string,query:string,more=""){
  if(numericVerse(query))return sameVerse(id,query);
  const text=evidenceKey(wordLabels(id)+" "+more);
  return evidenceKey(query).split(" ").every(k=>text.includes(k));
}
export function WordHits({query}:{query:string}){
  const key=evidenceKey(query);
  if(!key)return null;
  const hits=mainWords.filter(([id])=>matches(id,query));
  const notes=topics.filter(t=>{
    const n=notesById.get(t.id);
    return n&&!hits.some(([id])=>id===t.id)&&(numericVerse(query)?sameVerse(t.id,query):[...wordForms(n),n.root,n.gloss,n.verse].some(v=>evidenceKey(v)===key));
  });
  if(!hits.length&&!notes.length)return null;
  return <nav className="study-links" aria-label="Matching word studies">
    {hits.map(([id,name,meaning])=><Link prefetch={false} key={id} href={termPath(id)}>Dalālah · {name} · {meaning}</Link>)}
    {notes.slice(0,4).map(t=><Link prefetch={false} key={t.id} href={termPath(t.id)}>Word note · {t.name} · {t.verse}</Link>)}
  </nav>;
}
export function WordFinder(){
  const [query,setQuery]=useState("");
  const extended=mainWords.filter(([id])=>matches(id,query,topics.find(t=>t.id===id)?.aliases.join(" ")));
  const list=topics.filter(t=>notesById.has(t.id)&&matches(t.id,query,[t.name,...t.aliases,reassessments.get(t.id)?.area].join(" ")));
  const active=!!query.trim();
  return <>
    <div className="dl-search">
      <label htmlFor="dl-q">Find a word, root, verse or topic</label>
      <div><input id="dl-q" type="search" placeholder="Ourselves, نفس, 3:61…" dir="auto" value={query} onChange={e=>setQuery(e.target.value)}/>
        {active&&<button onClick={()=>setQuery("")}>Clear</button>}
      </div>
    </div>
    <p role="status" className="fw-muted">{extended.length} extended {extended.length===1?"study":"studies"} · {list.length} Mizan {list.length===1?"note":"notes"}</p>
    {!extended.length&&!list.length&&<p>Try another spelling or <Link href={"/explore/?q="+encodeURIComponent(query)}>search the Quran for this term</Link>.</p>}
    {!!extended.length&&<nav className="dl-index" aria-label="Extended word studies">
      {extended.map(([id,name,meaning,tag])=>{
        const w=notesById.get(id)!;
        return <Link prefetch={false} key={id} href={termPath(id)}>
          <span><small>{tag} · {w.verse}</small><strong>{name}</strong>{meaning}</span>
          <bdi lang="ar" dir="rtl">{w.form}</bdi>
        </Link>;
      })}
    </nav>}
    {!!list.length&&<section className="dl-groups">
      <h2>Language notes by subject</h2>
      {areas.map(area=>{
        const rows=list.filter(t=>reassessments.get(t.id)?.area===area);
        return !!rows.length&&<details key={area+query} open={active&&list.length<=12}>
          <summary>{area} <span>{rows.length}</span></summary>
          {rows.map(t=><Link key={t.id} href={termPath(t.id)} prefetch={false}>
            <span>{t.name} · {t.verse}</span><bdi lang="ar" dir="rtl">{notesById.get(t.id)?.form}</bdi>
          </Link>)}
        </details>;
      })}
    </section>}
  </>;
}
