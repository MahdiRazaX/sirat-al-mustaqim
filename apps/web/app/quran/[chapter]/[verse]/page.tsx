import Link from "next/link";
import {guidedRoutesForVerse} from "../../../../lib/guided-paths";
import {VerseJourneys} from "../../../../components/prophet-connections";
import {notFound} from "next/navigation";
import {chapters} from "../../../../lib/chapters";
import {notesByVerse,verseEvidence} from "../../../../lib/verse-evidence";
import {ReadTogether,ReportNotes,TafsirNotes} from "../../../../components/verse-evidence";
import {publicChapter,publicResearch,released} from "../../../../lib/public-reader";
import {SingleVerse} from "../../../../components/quran-reader";
import {versePath} from "../../../../lib/quran-reference";

type Props={params:Promise<{chapter:string;verse:string}>};
async function read({params}:Props){
 const {chapter,verse}=await params;
 const book=chapters.find(c=>String(c.number)===chapter);
 if(!book||!(/^[1-9]\d{0,2}$/).test(verse)||Number(verse)>book.ayahCount)notFound();
 return {book,ayah:Number(verse)};
}
export async function generateMetadata(props:Props){
 const {book,ayah}=await read(props);
 return {
  title:book.name+" "+book.number+":"+ayah+" · Quran in Arabic and English",
  description:"Read verse "+ayah+" of "+book.name+" in Arabic with Talal Itani’s English translation. Explore its words and compare Twelver Shia and Sunni tafsir.",
  alternates:{canonical:versePath(book.number,ayah)},
  ...(!released?{robots:{index:false}}:{})
 };
}
export default async function Page(props:Props){
 const {book,ayah}=await read(props);
 const ref=book.number+":"+ayah;
 const initial=released?publicChapter(book.number,ayah):null;
 const note=notesByVerse[ref];
 const guides=guidedRoutesForVerse(ref);
 const rows=initial?.studies.length?verseEvidence(await publicResearch(),ref):[];
 const evidence={ref,title:note?.title,count:rows.length,
  tafsir:note||rows.length?<>{note&&<ReadTogether note={note}/>}<TafsirNotes rows={rows}/>{guides.length>0&&<nav className="ve-guided" aria-label="Guided readings for this verse"><h3>Guided reading checkpoints</h3><ul>{guides.map(g=><li key={g.id}><Link href={g.href} prefetch={false}>{g.label} · {g.title} →</Link></li>)}</ul></nav>}</>:null,
  reports:rows.some(r=>r.reports.length||r.pairs.length)?<ReportNotes rows={rows}/>:null};
 return <SingleVerse evidence={evidence} journeys={<VerseJourneys verse={ref}/>} chapter={book.number} ayah={ayah} initial={initial}/>;
}
