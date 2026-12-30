import Link from "next/link";
import {household,householdFor} from "../lib/household";
import {people} from "../lib/history";
import "./people-results.css";

const historical=people.filter(p=>!household.some(h=>h.id===p.id));
const key=(s:string)=>s.normalize("NFD").toLowerCase().replace(/[\p{M}ʿʾ’'ʻ]/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();

export function peopleResults(query:string){
 const term=key(query);
 if(term.length<3||/^\d+$/.test(term))return [];
 const profiles=householdFor({query}).map(p=>({href:p.href,name:p.name,arabic:p.arabic}));
 const other=historical.filter(p=>key(p.id+" "+p.name).includes(term))
  .map(p=>({href:"/people/"+p.id+"/",name:p.name,arabic:""}));
 return [...profiles,...other];
}

export function PeopleResults({query}:{query:string}){
 const matches=peopleResults(query);
 if(!matches.length)return null;
 return <section className="people-hits" aria-label="People">
  <div><h2>People</h2><Link href="/timeline/household/">All fourteen lives →</Link></div>
  <nav aria-label="Matching biographies">
   {matches.map(p=><Link key={p.href} href={p.href} prefetch={false}>
    <span>{p.name}</span>{p.arabic&&<bdi lang="ar" dir="rtl">{p.arabic}</bdi>}
   </Link>)}
  </nav>
 </section>;
}
