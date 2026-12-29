import {chaptersByVerse,chapterPath} from "../../../lib/book";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterReader } from "../../../components/quran-reader";
import { chapters } from "../../../lib/chapters";
import { publicChapter, released } from "../../../lib/public-reader";

type Props = { params: Promise<{chapter:string}> };
export const dynamicParams = false;
export function generateStaticParams() { return chapters.map(c => ({chapter: String(c.number)})); }

async function getChapter({params}: Props) {
  const {chapter} = await params;
  const item = chapters.find(c => String(c.number) === chapter);
  if (!item) notFound();
  return item;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const item = await getChapter(props);
  return { alternates:{canonical:"/quran/"+item.number+"/"},title: "Surah " + item.number + " · " + item.name + " · " + item.arabic,
    description: "Read all " + item.ayahCount + " verses of " + item.name + " in Arabic with Talal Itani’s English translation." };
}

export default async function Page(props: Props) {
  const item = await getChapter(props);
  const initial = released ? publicChapter(item.number, null) : null;
  if (released && initial?.verses.length !== item.ayahCount) throw Error("Chapter count mismatch");
  const bookRefs=Object.fromEntries([...chaptersByVerse].filter(([ref])=>ref.startsWith(item.number+":"))
    .map(([ref,links])=>[ref,links.map(c=>({title:c.title,href:chapterPath(c)}))]));
  return <ChapterReader chapter={item.number} initial={initial} bookRefs={bookRefs}/>;
}
