"use client";

import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { OpeningVerse } from "./bookmarks";
import { Landscape } from "./landscape";
import { VerseJump } from "./verse-jump";
import { readerURL } from "../lib/quran-reference";

type OpeningData = {
  arabic: string[];
  english: string[];
  notice: string;
};

function chapterText(rows:unknown): string[] {
  if (!Array.isArray(rows) || rows.length!==7) return [];
  return rows.every((row,index) =>
    row?.surah===1 && row.ayah===index+1 && typeof row.text==="string" && row.text.trim().length
  ) ? rows.map(row=>row.text) : [];
}

function readOpening(payload:unknown): OpeningData | null {
  if (!payload || typeof payload!=="object" || !("configured" in payload) || payload.configured!==true
    || !("status" in payload) || payload.status!=="staged" || !("source" in payload)
    || !("verses" in payload)) return null;
  const source = payload.source;
  if (!source || typeof source!=="object" || !("id" in source) || source.id!=="SRC-TANZIL"
    || !("version" in source) || source.version!=="1.1"
    || !("script" in source) || source.script!=="Uthmani"
    || !("copyrightNotice" in source) || typeof source.copyrightNotice!=="string" || !source.copyrightNotice
    || !("humanVerification" in source) || source.humanVerification!=="pending"
    || !("canonicalApproved" in source) || source.canonicalApproved!==false) return null;
  const arabic = chapterText(payload.verses);
  if (!arabic.length) return null;
  const edition = "english" in payload && payload.english;
  const english = edition && typeof edition==="object" && "status" in edition && edition.status==="staged"
    && "language" in edition && edition.language==="en" && "translator" in edition && edition.translator==="Talal Itani"
    && "verses" in edition ? chapterText(edition.verses) : [];
  return {arabic,english,notice:source.copyrightNotice};
}

export function Opening({initial}:{initial:unknown}) {
  const {ayah,select}=useContext(OpeningVerse);
  const [edition,setEdition]=useState(()=>readOpening(initial));

  // In local source previews the reader endpoint is the only permitted text source.
  useEffect(()=>{
    if(initial)return;
    const controller=new AbortController();
    fetch("/api/quran/source-preview/?surah=1",{cache:"no-store",signal:controller.signal})
      .then(async response=>{
        if (!response.ok) return;
        const received=readOpening(await response.json());
        if (received && !controller.signal.aborted) setEdition(received);
      })
      .catch(()=>{ /* A disconnected reader keeps the institution's wordmark. */ });
    return ()=>controller.abort();
  },[initial]);

  const verse=edition?.arabic[ayah-1];
  const translation=edition?.english[ayah-1];
  const long=(verse?.length??0)>63;
  const previous=<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>;
  const next=<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>;
  return <section className="opening" aria-label="Quran reader">
    <Landscape scene="valley"/>
    {edition && verse ? <>
      <div className="opening-controls">
        <button aria-label="Previous verse" disabled={ayah===1} type="button" onClick={()=>select(ayah-1)}>{previous}</button>
        <Link href={readerURL(1,ayah)}>Al-Fātiḥah · 1:{ayah}</Link>
        {ayah<7 ? <button aria-label="Next verse" type="button" onClick={()=>select(ayah+1)}>{next}</button>
          : <Link aria-label="Continue to Al-Baqarah" href="/quran/2/">{next}</Link>}
      </div>
      <div className="opening-passage" aria-live="polite" aria-atomic="true">
        <h1 className={long?"opening-verse verse-long":"opening-verse"} lang="ar" dir="rtl" translate="no">{verse}</h1>
        {translation && <p className={translation.length>44?"opening-translation translation-long":"opening-translation"} translate="no">{translation}</p>}
      </div>
      <div className="opening-credit">
        <a href="https://tanzil.net/">Tanzil · Uthmani</a>
        {translation && <><span aria-hidden="true">/</span><a href="https://clearquran.com/">English · Talal Itani</a></>}
        <details>
          <summary>Credits</summary>
          <div>
            <p>Arabic · Tanzil Project, Uthmani 1.1 · <a href="https://tanzil.net/docs/Text_License">Terms</a></p>
            {translation && <p>English · Translation by Talal Itani, ClearQuran.com · Allah Edition · <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a></p>}
            <p>Named human verification is pending. <Link href="/licenses/">Sources and licenses</Link></p>
            <pre>{edition.notice}</pre>
          </div>
        </details>
      </div>
    </> : <div className="opening-wordmark">
      <h1>Ṣirāṭ al-Mustaqīm</h1>
      <p lang="ar" dir="rtl">الصراط المستقيم</p>
      <p><i>Guide us to the Straight Path.</i></p>
      <Link href={readerURL(1,6)}>Al-Fātiḥah · 1:6</Link>
    </div>}
    <VerseJump id="home-search" label="Find a surah, verse or topic" topics cover/>
    <span className="opening-caption">Artistic interpretation</span>
  </section>;
}
