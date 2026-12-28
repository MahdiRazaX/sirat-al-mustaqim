"use client";

import Link from "next/link";
import { chapters, findChapters } from "../lib/chapters";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { readerURL, verseReference, westernDigits, type VerseReference } from "../lib/quran-reference";

import { matchingTopics } from "../lib/topics";

interface Props {
  id: string;
  label: string;
  initial?: string;
  topics?: boolean;
  cover?: boolean;
  catalogue?: { number: number; ayahCount: number }[];
  onOpen?: (surah: number, ayah: number) => void;
}

export function VerseJump({ id, label, initial = "", topics = false, cover = false, catalogue = [], onOpen }: Props) {
  const router = useRouter();
  const active = useRef<AbortController | null>(null);
  const [english, setEnglish] = useState(false);
  const [message, setMessage] = useState("");
  const [matches, setMatches] = useState<VerseReference[]>([]);
  useEffect(() => () => active.current?.abort(), []);

  function reset() {
    active.current?.abort();
    setMessage("");
    setMatches([]);
  }
  function open(ref: VerseReference) {
    if (onOpen) onOpen(ref.surah, ref.ayah);
    else router.push(readerURL(ref.surah, ref.ayah));
  }
  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get(topics ? "q" : "ref") || "").trim();
    reset();
    if (!query) return;
    // Longer slash paths are Thaqalayn references. Two parts remain Quran lookups.
    const pointer=westernDigits(query).replaceAll(" ","");
    if (topics && /^\d{1,4}(\/\d{1,4}){2,3}$/.test(pointer)) {
      router.push("/turath/library/?q="+encodeURIComponent(pointer));
      return;
    }
    const ref = verseReference(query);
    if (ref) {
      const chapter = catalogue.find(item => item.number === ref.surah) ?? chapters[ref.surah - 1];
      if (chapter && ref.ayah > chapter.ayahCount) {
        setMessage(`Surah ${ref.surah} has ${chapter.ayahCount} verses in this source. Choose a verse within that range.`);
      } else open(ref);
      return;
    }
    if (/^\d+\s*[:：/]/u.test(westernDigits(query))) {
      setMessage("Choose a surah from 1 to 114 and a positive verse number, for example 2:255.");
      return;
    }
    if (topics && (id !== "search-query" || /\p{Script=Arabic}/u.test(query))) {
      const results = matchingTopics(query, true);
      if (results.length === 1 && !/^straight path$/iu.test(query)) {
        router.push(`/mizan/${results[0].id}/`);
        return;
      }
    }
    const found = findChapters(query);
    if (found.length === 1 && (id !== "search-query" || /^\d+$/.test(westernDigits(query)) || /\p{Script=Arabic}/u.test(query))) {
      router.push("/quran/" + found[0].number + "/");
      return;
    }
    if (/\p{Script=Arabic}/u.test(westernDigits(query))) {
      const request = new AbortController();
      active.current = request;
      setMessage("Looking up the Arabic text…");
      try {
        const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(query));
        const hash = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
        const response = await fetch(`/api/quran/locate/?sha256=${hash}`, { cache: "no-store", signal: request.signal });
        if (!response.ok) throw new Error();
        const result = await response.json() as { matches: VerseReference[] };
        if (request.signal.aborted) return;
        if (!Array.isArray(result.matches) || result.matches.some(ref => !Number.isInteger(ref.surah) || !Number.isInteger(ref.ayah))) throw new Error();
        if (result.matches.length === 1) { setMessage(""); open(result.matches[0]); return; }
        if (result.matches.length > 1) { setMessage("This wording occurs in several verses. Choose a reference."); setMatches(result.matches); return; }
        if (topics && query.length<=80 && query.split(/\s+/u).length<=6) {
          setMessage("");
          router.push((cover?"/research/?view=explore&q=":"/search/?q=")+encodeURIComponent(query));
          return;
        }
        setMessage("No exact verse matched. Paste one complete verse with its original marks, or enter a reference such as 2:255.");
        return;
      } catch {
        if (!request.signal.aborted) setMessage("Arabic lookup is unavailable. You can still open a numbered reference.");
        return;
      }
    }
    if (!topics && /^[a-z][a-z ’',.-]{0,199}$/iu.test(query)) {
      router.push("/search/?q=" + encodeURIComponent(query));
      return;
    }
    if (topics && query.length <= 200) { router.push((cover?"/research/?view=explore&q=":"/search/?q=")+encodeURIComponent(query)); return; }
    setMessage("Enter an exact surah:ayah reference, for example 2:255, or paste the full Arabic verse.");
  }

  return <form className={topics ? "verse-jump" : "verse-jump reader-jump"} action={cover ? "/research/" : topics ? "/search/" : "/quran/"} method="get" onSubmit={submit}>
    <label className={cover ? "sr-only" : undefined} htmlFor={id}>{label}{onOpen && <span aria-hidden="true" className="reader-hint"> or search in English</span>}</label>
    <div className="search-box">
      {cover && <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>
      </svg>}
      <input id={id} type="text" name={topics ? "q" : "ref"} dir="auto" autoComplete="off" enterKeyHint={topics ? "search" : "go"}
        placeholder={cover ? "Search a verse, topic or hadith" : topics ? "2:255, Al-Baqarah, Fadak…" : "2:255, Arabic or English words"} maxLength={4096}
        defaultValue={initial} required onChange={event => {reset(); setEnglish(/[a-z]/i.test(event.target.value));}} aria-describedby={message ? id + "-status" : undefined}/>
      <button type="submit">{cover ? <><span className="sr-only">Search</span>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>
      </> : topics || english ? "Search" : "Open verse"}</button>
    </div>
    <p className="quran-reference-error" id={id + "-status"} role="status">{message}</p>
    {matches.length > 0 && <ul className="verse-matches" aria-label="Matching verses">{matches.map(ref =>
      <li key={ref.surah + ":" + ref.ayah}><Link href={readerURL(ref.surah, ref.ayah)}>{ref.surah}:{ref.ayah}</Link></li>)}</ul>}
  </form>;
}
