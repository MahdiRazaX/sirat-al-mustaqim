import Link from "next/link";
import { matchingTopics } from "../lib/topics";

export function TopicList({ query = "" }: { query?: string }) {
  const results = matchingTopics(query);
  if (!results.length) return <p>No matching topics. <Link href="/search/">Browse all seven studies</Link></p>;
  return <ul className="topic-list">{results.map(topic => <li key={topic.id}>
    <Link className="topic-name" href={`/mizan/#${topic.id}`}>{topic.name}</Link>
    <div><Link href={`/quran/?ref=${topic.verse}`}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
      <Link href={`/turath/#${topic.id}`} aria-label={`Sources for ${topic.name}`}>Sources</Link>
    </div>
  </li>)}</ul>;
}
