import Link from "next/link";
import {imamVerseProvenance} from "../lib/imam-verse-provenance";
import styles from "./imam-verse-provenance.module.css";
import type {ImamReading} from "../lib/imam-readings";

export function ImamVerseProvenance({reading}:{reading:ImamReading}){
 const rows=imamVerseProvenance[reading.id];
 return <section className={`imam-provenance ${styles.provenance}`} aria-label="Verse provenance">
  <h4>How each verse is connected</h4>
  <p>These labels identify the relationship to the cited source, not its authenticity. A reported analogy is not a quotation of each verse in the story.</p>
  <ul>{rows.map(row=>{
   const [label,url]=reading.sources[row.source];
   return <li key={row.ref}>
    <strong><Link href={"/quran/"+row.ref.replace(":","/")+"/#tafsir"} prefetch={false}>Quran {row.ref} · {row.relation}</Link></strong>
    <p>{row.detail}</p>
    <a href={url}>Source · {label} ↗</a>
    {url.startsWith("https://thaqalayn.com/hadith/")&&<> · <a href={url.replace("/hadith/","/ar/hadith/")}>Arabic locator ↗</a></>}
   </li>;
  })}</ul>
 </section>;
}
