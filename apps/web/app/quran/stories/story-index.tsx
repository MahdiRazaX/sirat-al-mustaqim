"use client";

import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {passageIncludes,passagePath,searchQuranStories,storyCategory,storyGroups,storyPath} from "../../../lib/quran-stories";
import {verseReference} from "../../../lib/quran-reference";

const featured=["ibrahim","yusuf","musa","maryam","mubahilah","light"];

export function StoryIndex({initial,group}:{initial:string;group:string}){
  const [query,setQuery]=useState(initial);
  const [category,setCategory]=useState(group);
  const input=useRef<HTMLInputElement>(null);
  // Restore filters if the reader comes back from a verse or a story via a cached page.
  useEffect(()=>{
    const restore=()=>{
      const params=new URLSearchParams(window.location.search);
      setQuery((params.get("q")??"").slice(0,100));
      setCategory(storyCategory(params.get("category")));
    };
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);
  function filter(q:string,cat:string){
    setQuery(q);
    setCategory(cat);
    const url=new URL(window.location.href);
    if(q)url.searchParams.set("q",q);else url.searchParams.delete("q");
    if(cat)url.searchParams.set("category",cat);else url.searchParams.delete("category");
    window.history.replaceState(window.history.state,"",url);
  }
  const all=searchQuranStories(query);
  const location=verseReference(query);
  const ref=location?location.surah+":"+location.ayah:"";
  const rank=(id:string,focus:string)=>ref?Number(focus!==ref):
    !query&&!category&&featured.includes(id)?featured.indexOf(id)-featured.length:0;
  const results=all.filter(s=>!category||s.categories.some(c=>c===category))
    .sort((a,b)=>rank(a.id,a.focus)-rank(b.id,b.focus));
  return <>
    <form className="qs-find" role="search" action="/quran/stories/" onSubmit={event=>{
      event.preventDefault();input.current?.blur();
    }}>
      <label htmlFor="qs-term">Search the stories</label>
      <div>
        <input ref={input} type="search" id="qs-term" name="q" dir="auto" maxLength={100}
          placeholder="Yusuf, موسى, justice or 3:61" value={query} onChange={e=>filter(e.target.value,category)}/>
        {category&&<input type="hidden" name="category" value={category}/>}
        {(query||category)&&<button type="button" onClick={()=>{filter("","");input.current?.focus()}}>Clear</button>}
      </div>
    </form>
    <div className="qs-filters" role="group" aria-label="Filter stories">
      <button type="button" aria-pressed={!category} onClick={()=>filter(query,"")}>All <span>{all.length}</span></button>
      {storyGroups.map(([key,label])=><button key={key} type="button" aria-pressed={category===key}
        onClick={()=>filter(query,category===key?"":key)}>{label} <span>{all.filter(s=>s.categories.includes(key)).length}</span></button>)}
    </div>
    <div className="qs-info" role="status">
      <span>{results.length} {results.length===1?"reading":"readings"}{query.trim()&&<> for “<bdi>{query}</bdi>”</>}</span>
      {ref&&results.length>0&&<Link prefetch={false} href={passagePath(ref)}>Open Quran {ref} →</Link>}
    </div>
    {!results.length&&<div className="qs-empty">
      <h2>No matching reading</h2>
      {category&&all.length>0?<button type="button" onClick={()=>filter(query,"")}>Show {all.length} across all groups →</button>:
        <p>Try a name like Maryam, or <Link href={"/search/?q="+encodeURIComponent(query)}>search the whole collection</Link>.</p>}
    </div>}
    <ul className="qs-list" aria-label="Quran stories">
      {results.map(s=>{
        const scene=ref&&s.passages.find(p=>passageIncludes(p,ref));
        const target=scene?ref:s.focus;
        return <li key={s.id}>
          <Link prefetch={false} href={storyPath(s.id)} className="qs-title">
            <span>{s.title} <bdi lang="ar" dir="rtl">{s.arabic}</bdi></span>
            <small>{scene?scene.heading:s.subtitle}</small>
          </Link>
          <Link prefetch={false} className="qs-reference" href={passagePath(target)}
            aria-label={"Read Quran "+target+" · "+s.title}>{target} <span aria-hidden="true">↗</span></Link>
        </li>;
      })}
    </ul>
  </>;
}
