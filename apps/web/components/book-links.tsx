import Link from "next/link";
import {book,chaptersByVerse,chapterPath,leaf} from "../lib/book";
import {normalizeReading} from "../lib/hijri";
import {westernDigits} from "../lib/quran-reference";

type Reading={verse?:string;study?:string;person?:string;prophet?:string;query?:string};
export function BookLinks({verse,study,person,prophet,query}:Reading){
 const term=query&&normalizeReading(westernDigits(query));
 const collection=term&&["husayn","hussain","hussein","husain","karbala","الحسين","كربلاء","imam hussain","imam husayn","digital book","illustrated book","imam husayn in the quran"].includes(term);
 const rows=verse?chaptersByVerse.get(verse)??[]:book.filter(c=>
  (study&&c.studies.includes(study))||(person&&c.people.includes(person))||
  (prophet&&c.lives.includes(prophet))||(term&&term.length>=3&&
   ((" "+normalizeReading(c.title+" "+c.subtitle)+" ").includes(" "+term+" ")||c.lives.includes(term)||c.people.includes(term))));
 if(!rows.length&&!collection)return null;
 const max=query?3:4;
 return <section aria-label="Chapters in the illustrated book" className="cross-dates fb-related">
  <p><Link href="/book/" prefetch={false}>Imam Ḥusayn in the Quran</Link> · Illustrated book</p>
  {rows.slice(0,max).map(c=><Link prefetch={false} key={c.id} href={chapterPath(c)}>
   {leaf(c)} · {c.title} → <small>{c.kind}</small></Link>)}
  {rows.length>max&&<Link href="/book/#contents" prefetch={false}>View the full contents →</Link>}
 </section>;
}
