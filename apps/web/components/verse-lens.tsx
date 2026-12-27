import Link from "next/link";
import {getReadings} from "../lib/reading-index";
import {chapters} from "../lib/chapters";
import {type VerseRow,type PhraseRow} from "../lib/text-study";
import {Commentaries,QuranLink} from "./explore-entry";
export const qlink=(ref:string)=>"/explore/?ref="+ref;
export const plink=(key:string)=>"/explore/?pair="+encodeURIComponent(key);
export const wlink=(key:string)=>"/explore/?word="+encodeURIComponent(key);
export const format=(n:number)=>n.toLocaleString("en-US");
export function SourceCredit(){
 const readings=getReadings();
 if(!readings)return null;
 const {source,english}=readings;
 return <footer className="fw-notice">
  <p><a href={source.sourceUrl}>{source.title}</a> · <a href={source.licenseUrl}>Text licence</a> · <a href={english.sourceUrl}>{english.credit}</a> · <a href={english.licenseUrl}>{english.license}</a></p>
  <details><summary>Arabic text and copyright notice</summary><p>{source.attribution}</p><pre>{source.copyrightNotice}</pre></details>
 </footer>;
}
export function VerseCard({row,study=true}:{row:VerseRow;study?:boolean}){
 return <article className="fw-verse">
  <div className="fw-label">{chapters[row.surah-1].name} · {row.ref}</div>
  <p lang="ar" dir="rtl" translate="no">{row.text}</p>
  <p lang="en" translate="no">{row.en}</p>
  <nav className="fw-back"><QuranLink verse={row.ref}/>{study&&<Link prefetch={false} href={qlink(row.ref)}>Words and tafsir →</Link>}</nav>
 </article>;
}
export function PhraseIndex({pairs}:{pairs:PhraseRow[]}){
 return <div className="fw-pairs">{pairs.map(p=>
  <Link prefetch={false} key={p.key} href={plink(p.key)}>
    <bdi lang="ar" dir="rtl">{p.form}</bdi>
    <span>{p.list.length} verses · {p.surahs} {p.surahs===1?"surah":"surahs"}</span>
  </Link>)}</div>;
}
export function TextMethod(){
 return <details className="fw-fold"><summary>How the text comparisons work</summary>
   <p>The displayed Arabic is the unmodified Tanzil Uthmani 1.1 witness. The analysis divides a verse at spaces, omits stand-alone recitation marks and counts the opening invocation only at 1:1 and within the verse at 27:30. Attached particles remain attached.</p>
   <p>Lookup keys omit elongation marks and diacritics and group forms of alif (أ إ آ ٱ ا). A letter count is a count of these written forms. It does not count sounds, double a consonant with shaddah or infer a hidden meaning. Different readings and spellings can share a key.</p>
   <p>Each comparison examines two adjacent word forms that recur in at least two verses. The heading uses the first occurrence. The counts include all occurrences in the matching verses. Similar wording alone cannot establish identical meaning, a common historical setting or a reference to a specific person.</p>
 </details>;
}
export function PrimaryVerse({verse}:{verse:string}){
 const row=getReadings()?.index.byRef.get(verse);
 return <>{row?<VerseCard row={row}/>:<p><QuranLink verse={verse}/></p>}
   <details className="fw-fold"><summary>Read the tafsir on {verse}</summary><Commentaries verse={verse}/></details></>;
}
