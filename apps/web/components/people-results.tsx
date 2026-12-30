import Link from "next/link";
import {peopleResults} from "../lib/people-directory";
import "./people-results.css";

export {peopleResults};

export function PeopleResults({query}:{query:string}){
 const matches=peopleResults(query);
 if(!matches.length)return null;
 return <section className="people-hits" aria-label="People">
  <div><h2>People</h2><Link href="/people/">All biographies →</Link></div>
  <nav aria-label="Matching biographies">
   {matches.map(p=><Link key={p.href} href={p.href} prefetch={false}>
    <span>{p.name}</span>{p.arabic&&<bdi lang="ar" dir="rtl">{p.arabic}</bdi>}
   </Link>)}
  </nav>
 </section>;
}
