"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { chapters, findChapters } from "../lib/chapters";
import { readerURL, verseReference } from "../lib/quran-reference";

export function ChapterIndex() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const verse = verseReference(query);
  const results = verse ? [] : findChapters(query);
  const direct = verse && verse.ayah <= chapters[verse.surah-1].ayahCount
    ? readerURL(verse.surah, verse.ayah) : results.length === 1 ? "/quran/" + results[0].number + "/" : null;

  return <div className="page-container chapter-index">
    <header className="reader-title">
      <p className="section-kicker">114 surahs · 6,236 verses</p>
      <h1>Quran <span lang="ar" dir="rtl">القرآن الكريم</span></h1>
      <p>Read in Arabic with an optional English translation by Talal Itani.</p>
    </header>
    <nav className="study-links" aria-label="Start reading">
      <Link className="start-link" href="/quran/1/">Start with Al-Fātiḥah →</Link>
      <Link href="/quran/stories/">Quran story index</Link>
      <Link href="/quran/3/61/">Mubāhalah · 3:61</Link>
      <Link href="/quran/24/35/">Light · 24:35</Link>
      <Link href="/search/">Search the translation</Link>
      <Link href="/book/">Imam Ḥusayn in the Quran · Illustrated book</Link>
    </nav>
    <form className="surah-filter" onSubmit={event => {
      event.preventDefault();
      if (direct) router.push(direct);
      else if (results.length) document.querySelector<HTMLAnchorElement>(".surah-list a")?.focus();
    }}>
      <label htmlFor="surah-query">Find a surah or verse</label>
      <div><input id="surah-query" type="search" value={query} dir="auto" autoComplete="off" placeholder="Yasin, البقرة, 36 or 2:255" onChange={e=>setQuery(e.target.value)}/>
      {query && <button type="button" onClick={()=>setQuery("")}>Clear</button>}</div>
    </form>
    <div role="status" className="filter-info">
      {verse && direct ? <Link href={direct}>Read {chapters[verse.surah - 1].name} · {verse.surah}:{verse.ayah} →</Link>
        : verse ? "Surah "+verse.surah+" has "+chapters[verse.surah-1].ayahCount+" verses."
        : !results.length ? <>No surah found. Try a chapter number from 1 to 114 or <Link href={"/search/?q="+encodeURIComponent(query)}>search the collection</Link>.</>
        : query && results.length + (results.length===1 ? " surah" : " surahs")}
    </div>
    <ol className="surah-list">{results.map(c=><li key={c.number}>
      <Link href={"/quran/"+c.number+"/"} prefetch={false}>
        <span className="surah-number">{c.number}</span><span>{c.name}<small>{c.ayahCount} verses</small></span>
        <span lang="ar" dir="rtl">{c.arabic}</span>
      </Link>
    </li>)}</ol>
    <p className="muted">Arabic text and chapter data from <a href="https://tanzil.net/docs/Quran_Metadata">Tanzil</a>. Human verification is pending. <Link href="/licenses/">Editions and credits</Link></p>
  </div>;
}

