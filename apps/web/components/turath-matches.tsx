import {householdFor} from "../lib/household";
import Link from "next/link";
import {researchGuides,findTexts,indexURL,cardURL,destination,sectionOf,sections,type Section} from "../lib/turath-paths";

export function LinkedGuides({id,verse}:{id?:string;verse?:string}){
 const matches=researchGuides.filter(e=>(id&&e.related.includes(id))||(verse&&e.verses.includes(verse)));
 const people=householdFor({study:id,verse});
 if(!matches.length&&!people.length)return null;
 return <section><h2>Further reading in Turath</h2>
  <p>Compare these themes in the linked editions.</p>
  <nav className="study-links" aria-label="Related works and prayers">
   {people.map(p=><Link prefetch={false} href={p.href} key={p.id}>{p.name}</Link>)}
   {matches.map(e=><Link key={e.id} prefetch={false} href={cardURL(e)}>{e.title}</Link>)}
  </nav></section>;
}

export function CollectionMatches({query}:{query:string}){
 const found=query?findTexts(query):null;
 const links=found?[...found.texts.map(p=>({section:p.section==="Ziyarat"?"ziyarat":"duas",url:indexURL(p),label:p.title})),
  ...found.entries.map(e=>({section:sectionOf(e.category),url:cardURL(e),label:e.title}))]:[];
 const people=query.length>1?householdFor({query}):[];
 if(found&&!links.length&&!people.length)return null;
 return <section><h2 className="search-heading">Books, duas and ziyarat</h2>
  <nav className="study-links" aria-label="Turath reading results">
    {people.map(p=><Link prefetch={false} key={p.id} href={p.href}>{p.name}</Link>)}
    {links.slice(0,4).map(l=><Link key={l.url} href={l.url} prefetch={false}>{l.label}</Link>)}
    {Object.entries(sections).map(([s,title])=>{
      const count=links.filter(l=>l.section===s).length;
      return (!found||count>0)&&<Link key={s} prefetch={false} href={destination(s as Section)+(query?"?q="+encodeURIComponent(query):"")}>{title}{found?" ("+count+")":""}</Link>;
    })}
  </nav></section>;
}
