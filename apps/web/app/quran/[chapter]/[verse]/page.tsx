import {VerseJourneys} from "../../../../components/prophet-connections";
import {notFound} from "next/navigation";
import {chapters} from "../../../../lib/chapters";
import {publicChapter,released} from "../../../../lib/public-reader";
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
 return <SingleVerse journeys={<VerseJourneys verse={book.number+":"+ayah}/>} chapter={book.number} ayah={ayah} initial={released?publicChapter(book.number,ayah):null}/>;
}
