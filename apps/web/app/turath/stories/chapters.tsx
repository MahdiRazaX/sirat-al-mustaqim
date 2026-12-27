"use client";

import { useEffect, useState } from "react";
import type { Passage } from "../../../lib/stories";

interface MenuChapter {
  title:string;
  entries:Pick<Passage,"id"|"title">[];
}

export function Chapters({chapters}:{chapters:MenuChapter[]}){
  const [current,select] = useState(0);
  useEffect(()=>{
    const sync = ()=>{
      const hash=location.hash.slice(1);
      const chapter=chapters.findIndex(c=>c.entries.some(entry=>entry.id===hash));
      if(chapter>=0) select(chapter);
    };
    const frame=requestAnimationFrame(sync);
    window.addEventListener("hashchange",sync);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange",sync);
    };
  },[chapters]);
  return <>
    <div className="chronicle-line" role="group" aria-label="Choose a chapter">
      {chapters.map(({title},index)=><button type="button" key={title} aria-controls="story-index"
        aria-pressed={index===current} onClick={()=>select(index)}>{title}</button>)}
    </div>
    <div id="story-index" aria-live="polite" aria-atomic="true">
      <nav className="chronicle-items" aria-label={chapters[current].title}>
        {chapters[current].entries.map(({id,title},index)=>
          <a key={id} href={"#"+id}><em aria-hidden="true">{String(index+1).padStart(2,"0")}</em><span>{title}</span><span aria-hidden="true">↗</span></a>
        )}
      </nav>
    </div>
  </>;
}
