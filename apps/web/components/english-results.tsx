import { ContextLinks, ManuscriptLinks } from "./study-guide";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { readerURL } from "../lib/quran-reference";
import { chapters } from "../lib/chapters";
import { topics } from "../lib/topics";

interface Match { witnesses:unknown; contexts: unknown; surah: number; ayah: number; text: string; studies: string[] | null }
interface Results {
  total: number; manuscripts:number; linked: number; verses: Match[];
  credit: string; sourceUrl: string; license: string; licenseUrl: string;
}
function valid(data: Results & {status: string; sha256: string}) {
  return data.status === "staged" && data.sha256 === "138b00041d6013f2dd96e84038529044da53748e8c534942af37edd2a4ca3eb5"
    && data.sourceUrl === "https://clearquran.com/" && data.licenseUrl === "https://creativecommons.org/licenses/by-nd/4.0/"
    && data.credit === "Translation by Talal Itani, ClearQuran.com" && data.license === "CC BY-ND 4.0"
    && Number.isInteger(data.manuscripts) && data.manuscripts >= 0 && data.manuscripts <= data.total
    && Number.isInteger(data.total) && Number.isInteger(data.linked) && data.linked >= 0 && data.linked <= data.total
    && Array.isArray(data.verses) && data.verses.length <= 10 && data.verses.every(v =>
      Number.isInteger(v.surah) && v.surah > 0 && v.surah <= 114 && Number.isInteger(v.ayah) && v.ayah > 0
      && typeof v.text === "string" && v.text.length > 0 && (v.studies === null || (Array.isArray(v.studies)
      && v.studies.every(id => topics.some(t => t.id === id && t.verse === v.surah + ":" + v.ayah)))));
}

function SearchText({text, query}: {text: string; query: string}) {
  const terms = new Set(query.toLowerCase().split(/[^a-z0-9]+/u).filter(Boolean));
  return <>{text.split(/([a-zA-Z0-9]+)/u).map((part, i) =>
    terms.has(part.toLowerCase()) ? <mark key={i}>{part}</mark> : part)}</>;
}

export function EnglishResults({ params }: {params: string}) {
  const [results, setResults] = useState<Results | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const router = useRouter();
  const options = new URLSearchParams(params);
  const page = Number(options.get("page") || 1);
  const manuscripts = options.get("scope") === "manuscripts";
  const linked = options.get("scope") === "linked";
  function url(field: string, value: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    if (value) next.set(field, value); else next.delete(field);
    return "/search/?" + next.toString() + "#english";
  }
  useEffect(() => {
    const controller = new AbortController();
    async function run() {
      try {
        const response = await fetch("/api/quran/search/?" + params, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (!valid(data)) throw new Error();
        if (!controller.signal.aborted) setResults(data);
      } catch { if (!controller.signal.aborted) setFailed(true); }
    }
    void run();
    return () => controller.abort();
  }, [attempt, params]);

  const count = results ? (linked ? results.linked : manuscripts ? results.manuscripts : results.total) : 0;
  const pages = Math.ceil(count / 10);
  return <section id="english" className="english-results" aria-labelledby="english-title" tabIndex={-1}>
    <h2 id="english-title">Quran in English</h2>
    <p className="muted">Search all 114 surahs or choose a chapter. Select “With studies” to find verses connected to Mizan and Turath.</p>
    <div className="search-options">
      <label>Match <select value={options.get("mode") || "words"} onChange={e => router.push(url("mode", e.target.value))}>
        <option value="words">All words</option><option value="phrase">Exact phrase</option>
      </select></label>
      <label>Chapter <select value={options.get("surah") || ""} onChange={e => router.push(url("surah", e.target.value))}>
        <option value="">All surahs</option>
        {chapters.map(c=><option key={c.number} value={c.number}>Surah {c.number} · {c.name}</option>)}
      </select></label>
    </div>
    {failed ? <p role="alert">English search is unavailable. <button className="text-link" onClick={() => { setFailed(false); retry(n => n+1); }}>Try again</button></p>
      : !results ? <p role="status">Searching the English translation…</p> : <>
        <nav className="study-links" aria-label="Filter verse results">
          <Link href={url("scope","")} aria-current={!linked && !manuscripts ? "true" : undefined}>All matches ({results.total})</Link>
          <Link href={url("scope","linked")} aria-current={linked ? "true" : undefined}>With studies ({results.linked})</Link>
          {(results.manuscripts>0 || manuscripts) && <Link href={url("scope","manuscripts")} aria-current={manuscripts ? "true" : undefined}>With manuscripts ({results.manuscripts})</Link>}
        </nav>
        {manuscripts && <p>These English matches fall within passages listed in the Turath manuscript catalogue. The translation follows the reader edition. Individual manuscript readings have not been compared.</p>}
        {results.verses.length ? <>
          <p className="muted"><a href={results.sourceUrl}>{results.credit}</a> · <a href={results.licenseUrl}>{results.license}</a></p>
          <ol start={10*(page-1)+1}>{results.verses.map(v => <li key={v.surah+":"+v.ayah}>
            <Link className="verse-number" href={readerURL(v.surah,v.ayah)}>Quran {v.surah}:{v.ayah}</Link>
            <Link prefetch={false} className="verse-study-link" href={"/quran/"+v.surah+"/"+v.ayah+"/"}> · Words, tafsir and sources →</Link>
            <p lang="en" translate="no"><SearchText text={v.text} query={options.get("q") ?? ""}/></p>
            {!v.studies?.length && <details><summary>Explore related research</summary>
              <p>No dedicated study for this verse yet. Search these words in the other collections.</p>
              <div className="study-links"><a href="#research">Mizan and Turath matches</a><Link prefetch={false} href={"/turath/hadith/?q="+encodeURIComponent(options.get("q")??"")}>Hadith search</Link></div>
            </details>}
            {v.studies?.map(id => {
              const topic = topics.find(t => t.id === id)!;
              return <div className="study-links" key={id}>
                <strong>{topic.related ? "Related study · " : ""}{topic.name}</strong>
                <Link href={"/mizan/"+id+"/"}>Mizan</Link><Link href={"/turath/#"+id}>Turath</Link>
                <Link href={"/mizan/"+id+"/#"+id+"-matrix"}>View scale</Link>
                <Link href={"/turath/#"+id+"-sources"}>Source records</Link>
              </div>;
            })}
            <ContextLinks contexts={v.contexts} surah={v.surah} ayah={v.ayah}/>
            <ManuscriptLinks witnesses={v.witnesses} surah={v.surah} ayah={v.ayah}/>
          </li>)}</ol>
        </> : <p role="status">{page > 1 ? "No results on this page." : manuscripts ? "No matching verse has a manuscript record in Turath yet." : linked ? "No matching verse has a linked study yet." : "No verses matched these words in this edition."}</p>}
        {(pages > 1 || page > 1) && <nav className="study-links" aria-label="Verse pages">
          {page > 1 && <Link href={url("page","")}>First page</Link>}
          {page > 2 && <Link href={url("page",String(page-1))}>Previous</Link>}
          {page <= pages && <span>Page {page} of {pages}</span>}
          {page < pages && <Link href={url("page",String(page+1))}>Next page</Link>}
        </nav>}
      </>}
  </section>;
}
