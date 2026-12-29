"use client";

import {useState} from "react";
import Link from "next/link";
import {BookmarkButton} from "../../components/bookmarks";
import {ReadingPlace,ResumeBook} from "../../components/my-path";

export function BookResume({pages}:{pages:string[]}){
 return <ResumeBook pages={pages}/>;
}
export function PageTools({label,href,page,count,children}:{label:string;href:string;page:number;count:number;children:React.ReactNode}){
 const [size,resize]=useState(0);
 return <div className={"fb-reader fb-size-"+size}>
  <ReadingPlace label={label} href={href}/>
  <nav className="fb-bar" aria-label="Chapter tools">
   <Link href="/book/#contents"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 4h2m3 0h13M1 10h2m3 0h13M1 16h2m3 0h13"/></svg>Contents</Link>
   <span>Chapter {page} of {count}</span>
   <div>
    <button type="button" onClick={()=>resize(n=>Math.max(-1,n-1))} disabled={size===-1} aria-label="Smaller type">A−</button>
    <button type="button" onClick={()=>resize(n=>Math.min(2,n+1))} disabled={size===2} aria-label="Larger type">A+</button>
    <BookmarkButton href={href} label={label}/>
   </div>
  </nav>
  {children}
 </div>;
}
