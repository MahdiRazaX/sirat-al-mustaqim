"use client";

import Link from "next/link";
import {topics} from "../lib/topics";
import {useReading,setReading,verseLink,SaveButton,StorageNote,ThemePicker} from "./reading";

function entry(id:string){
  if(id.includes(":"))return verseLink(id);
  const topic=topics.find(t=>t.id===id);
  return topic?{title:topic.name,href:"/mizan/"+id+"/"}:null;
}
function Items({ids,saved=false}:{ids:string[];saved?:boolean}){
  return <ul className="shelf-list">{ids.map(id=>{
    const item=entry(id);
    return item?<li key={id}><Link prefetch={false} href={item.href}><small>{id.includes(":")?"Quran":"Mizan"}</small>{item.title}</Link>
      {saved&&<SaveButton id={id}/>}</li>:null;
  })}</ul>;
}
export function Shelf(){
  const {saved,recent,remember}=useReading();
  return <div className="page-container library-page shelf">
    <p className="section-kicker">Your library</p>
    <h1>Saved and recent</h1>
    <p className="credit">Saved on this browser only. Links open the current edition.</p>
    <StorageNote/>
    <Link className="research-bridge" href="/journeys/">Reading journeys and progress →</Link>
    <h2>Bookmarks</h2>
    {saved.length?<Items ids={saved} saved/>:<p>Choose Save beside a <Link href="/quran/">verse</Link> or <Link href="/mizan/">debate</Link> to return to it here.</p>}
    <h2>Recently viewed</h2>
    <label className="history-check"><input type="checkbox" checked={remember} onChange={e=>setReading({remember:e.target.checked})}/>Remember reading progress and recent visits</label>
    {recent.length?<><Items ids={recent}/><button type="button" className="text-link" onClick={()=>setReading({recent:[],verse:""})}>Clear reading history</button></>:<p className="credit">No recent visits.</p>}
    <h2>Appearance</h2><ThemePicker/>
  </div>;
}
