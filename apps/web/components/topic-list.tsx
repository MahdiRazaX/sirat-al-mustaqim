import Link from "next/link";
import { matchingTopics } from "../lib/topics";

export function TopicList({ query = "" }: { query?: string }) {
  const results = matchingTopics(query);
  if (!results.length) return <p>No matching topics. <Link href="/search/">Browse all sixteen studies</Link></p>;
  return <ul className="topic-list">{results.map(topic => <li key={topic.id}>
    <Link className="topic-name" prefetch={false} href={"/mizan/"+topic.id+"/"}>
      <span>{topic.name}</span><small>{topic.related ? "Related " : ""}{topic.verse} <span aria-hidden="true">→</span></small>
    </Link>
  </li>)}</ul>;
}
