import Link from "next/link";
import {versePath} from "../../lib/quran-reference";
import {passageBounds} from "./references";

export function Passage({ value }: { value: string }) {
  const { surah, first, last, name, label } = passageBounds(value);
  return <li>
    <Link className="prophet-passage" prefetch={false} href={"/quran/" + surah + "/#verse-" + surah + "-" + first}>
      <span>{name} · {label}</span> <span aria-hidden="true">→</span>
    </Link>
    {first === last
      ? <Link className="prophet-study" prefetch={false} href={versePath(surah, first)}>Study verse {first}</Link>
      : <details className="prophet-verses">
        <summary>Study individual verses<span className="sr-only"> in {label}</span></summary>
        <div>{Array.from({ length: last - first + 1 }, (_, i) =>
          <Link key={i} prefetch={false} href={versePath(surah, first + i)} aria-label={"Study Quran " + surah + ":" + (first + i)}>{first + i}</Link>)}</div>
      </details>}
  </li>;
}

