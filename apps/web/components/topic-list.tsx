import Link from "next/link";
import { matchingTopics } from "../lib/topics";

export function TopicList({ query = "" }: { query?: string }) {
  const results = matchingTopics(query);
  if (!results.length) return <p>No matching topics. <Link href="/search/">Browse all sixteen studies</Link></p>;
  return <ul className="topic-list">{results.map(topic => <li key={topic.id}>
    <Link className="topic-name" href={`/mizan/#${topic.id}`}>{topic.name}</Link>
    <div><Link href={`/quran/?ref=${topic.verse}`}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
      <Link href={`/mizan/#${topic.id}-matrix`} aria-label={`Mizan scale for ${topic.name}`}>Mizan scale</Link>
      <Link href={`/turath/#${topic.id}-sources`} aria-label={`Turath sources for ${topic.name}`}>Turath sources</Link>
    </div>
  </li>)}</ul>;
}
