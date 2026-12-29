import Link from "next/link";
import type {ReadingLink} from "../lib/collection-index";

export function ReadingLinks({items,label}:{items?:ReadingLink[];label:string}){
 if(!items?.length)return null;
 return <nav className="cross-dates fb-related" aria-label={label}>
  <p>{label}</p>
  {items.map(({href,label})=><Link key={href} href={href} prefetch={false}>{label} →</Link>)}
 </nav>;
}
