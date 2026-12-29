import {studyLinks} from "../../../lib/collection-index";
import {ReadingLinks} from "../../../components/reading-links";
import {BookLinks} from "../../../components/book-links";
import {CalendarLinks} from "../../../components/prophet-connections";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { SourceStudies } from "../../../components/source-studies";
import { topics } from "../../../lib/topics";
import { publicResearch, released } from "../../../lib/public-reader";

type Props = { params: Promise<{ id: string }> };

async function topicFor({params}: Props) {
  const {id} = await params;
  const topic = topics.find(item => item.id === id);
  if (!topic) notFound();
  return topic;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const topic = await topicFor(props);
  return {alternates:{canonical:"/mizan/"+topic.id+"/"},title: topic.name + " · Mizan", description: "Compare the arguments about " + topic.name +
    " with the Quran (" + topic.verse + "), Sunni and Twelver Shia sources."};
}

export default async function Page(props: Props) {
  const topic = await topicFor(props);
  await connection();
  const data = released ? await publicResearch() : null;
  const initial = data && {
    studies: data.studies.filter(s => s.id === topic.id),
    editions: data.editions.filter(e => e.id === topic.id),
  };
  return <><SourceStudies module="Mizan" initialId={topic.id} initial={initial}/><div className="cross-studies"><BookLinks study={topic.id}/><ReadingLinks items={studyLinks.get(topic.id)} label="Related episodes and readings"/><CalendarLinks study={topic.id}/></div></>;
}
