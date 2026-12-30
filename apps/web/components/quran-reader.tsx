"use client";

import { ManuscriptLinks, ContextLinks } from "./study-guide";

import Link from "next/link";
import {StudyEntry} from "./explore-entry";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {Landscape} from "./landscape";
import {BookmarkButton} from "./bookmarks";
import {VerseConnections} from "./verse-connections";
import {adjacentVerse} from "../lib/verse-connections";
import "./verse-reader.css";
import { useVersePosition } from "./my-path";
import { ChapterIndex } from "./chapter-index";
import { chapters } from "../lib/chapters";
import { topics } from "../lib/topics";
import { VerseJump } from "./verse-jump";
import { readerURL, versePath, verseReference, westernDigits } from "../lib/quran-reference";
import { readStudies, type VerseStudy } from "../lib/verse-study";

interface SourceRecord {
  id: string;
  editionId: string;
  title: string;
  version: string;
  script: string;
  sourceUrl: string;
  updatesUrl: string;
  licenseUrl: string;
  license: string;
  attribution: string;
  copyrightNotice: string;
  sha256: string;
  humanVerification: "pending";
  canonicalApproved: false;
}
interface SurahEntry { number: number; ayahCount: number; }
interface SourceVerse { surah: number; ayah: number; text: string; locator: string; textSha256: string; }
interface EnglishEdition {
  title: string; credit: string; sourceUrl: string; license: string; licenseUrl: string; termsUrl: string; sha256: string;
  verses: string[];
}
interface SourcePreview { witnesses:unknown; contexts: unknown; english: EnglishEdition | null; studies: VerseStudy[]; configured: true; status: "staged"; source: SourceRecord; surahs: SurahEntry[]; surah: { number: number }; verses: SourceVerse[]; }
interface RequestedReference { surah: number; ayah: number | null; error: string | null; }
const SHA256 = /^[a-f0-9]{64}$/i;

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("The source record could not be read. Please retry.");
  return value as Record<string, unknown>;
}
function sourceString(value: unknown): string {
  if (typeof value !== "string" || value.length === 0) throw new Error("The source’s provenance record is incomplete. No text has been substituted.");
  return value;
}
function sourceNumber(value: unknown): number {
  if (!Number.isInteger(value) || Number(value) < 1) throw new Error("The source’s verse inventory is not readable. Please retry.");
  return Number(value);
}
function sourceURL(value: unknown): string {
  const candidate = sourceString(value);
  try { if (new URL(candidate).protocol === "https:") return candidate; } catch { /* Reject malformed source links. */ }
  throw new Error("The source attribution link is unavailable. No text has been substituted.");
}
function sourceHash(value: unknown): string {
  const candidate = sourceString(value);
  if (!SHA256.test(candidate)) throw new Error("The source checksum is unavailable. Please retry.");
  return candidate;
}

function readEnglish(value: unknown, verses: SourceVerse[]): EnglishEdition | null {
  if (!value) return null;
  const edition = record(value);
  if (edition.language !== "en" || edition.status !== "staged" || !Array.isArray(edition.verses) || edition.verses.length !== verses.length) return null;
  const texts: string[] = [];
  for (const [index, raw] of edition.verses.entries()) {
    const item = record(raw);
    if (item.surah !== verses[index].surah || item.ayah !== verses[index].ayah) return null;
    texts.push(sourceString(item.text));
  }
  return { title: sourceString(edition.title), credit: sourceString(edition.credit), sourceUrl: sourceURL(edition.sourceUrl),
    license: sourceString(edition.license), licenseUrl: sourceURL(edition.licenseUrl), termsUrl: sourceURL(edition.termsUrl),
    sha256: sourceHash(edition.sha256), verses: texts };
}

function readPreview(payload: unknown, requestedSurah: number, requestedAyah: number | null): SourcePreview {
  const data = record(payload);
  const source = record(data.source);
  if (data.configured !== true || data.status !== "staged" || source.humanVerification !== "pending" || source.canonicalApproved !== false) {
    throw new Error("The source preview’s verification state could not be confirmed. No text has been substituted.");
  }
  if (!Array.isArray(data.surahs) || !Array.isArray(data.verses)) throw new Error("The source inventory is unavailable. Please retry.");
  const surahs = data.surahs.map(value => { const item = record(value); return { number: sourceNumber(item.number), ayahCount: sourceNumber(item.ayahCount) }; });
  if (surahs.length === 0 || new Set(surahs.map(item => item.number)).size !== surahs.length) throw new Error("The source’s surah inventory could not be confirmed.");
  const chapter = record(data.surah);
  const chapterNumber = sourceNumber(chapter.number);
  const inventory = surahs.find(item => item.number === requestedSurah);
  if (chapterNumber !== requestedSurah || !inventory) throw new Error("The returned source does not match the requested surah.");
  const verses = data.verses.map(value => {
    const item = record(value);
    return { surah: sourceNumber(item.surah), ayah: sourceNumber(item.ayah), text: sourceString(item.text), locator: sourceString(item.locator), textSha256: sourceHash(item.textSha256) };
  });
  const expectedCount = requestedAyah === null ? inventory.ayahCount : 1;
  if (verses.length !== expectedCount || verses.some((verse, index) => verse.surah !== requestedSurah || verse.ayah !== (requestedAyah ?? index + 1))) {
    throw new Error("The returned verse inventory does not match the requested reference. No partial or substitute text is displayed.");
  }
  // A withdrawn or incomplete secondary edition must never displace the original Arabic.
  let english: EnglishEdition | null = null;
  try { english = readEnglish(data.english, verses); } catch { /* Present the available Arabic edition. */ }
  let studies: VerseStudy[] = [];
  try { studies = readStudies(data.studies ?? []); } catch { /* The verse can be read without linked research. */ }
  return {
    configured: true, status: "staged", english, studies, witnesses:data.witnesses, contexts: data.contexts, source: {
      id: sourceString(source.id), editionId: sourceString(source.editionId), title: sourceString(source.title), version: sourceString(source.version), script: sourceString(source.script),
      sourceUrl: sourceURL(source.sourceUrl), updatesUrl: sourceURL(source.updatesUrl), licenseUrl: sourceURL(source.licenseUrl), license: sourceString(source.license), attribution: sourceString(source.attribution),
      copyrightNotice: sourceString(source.copyrightNotice), sha256: sourceHash(source.sha256), humanVerification: "pending", canonicalApproved: false,
    }, surahs, surah: { number: chapterNumber }, verses,
  };
}

function parseReference(surahValue: string | null, ayahValue: string | null, reference: string | null): RequestedReference {
  if (reference !== null) {
    const match = verseReference(reference);
    if (!match) return { surah: 1, ayah: null, error: "Enter a verse reference such as 2:255." };
    return { ...match, error: null };
  }
  if (surahValue !== null) surahValue = westernDigits(surahValue);
  if (ayahValue !== null) ayahValue = westernDigits(ayahValue);
  if ((surahValue !== null && !/^\d{1,3}$/.test(surahValue)) || (ayahValue !== null && !/^\d{1,3}$/.test(ayahValue))) return { surah: 1, ayah: null, error: "Enter a numbered surah and verse reference." };
  const surah = surahValue === null ? 1 : Number(surahValue);
  const ayah = ayahValue === null ? null : Number(ayahValue);
  if (surah < 1 || surah > 114 || (ayah !== null && ayah < 1)) return { surah, ayah, error: "Choose a surah from 1 to 114 and a verse number beginning at 1." };
  return { surah, ayah, error: null };
}

export function QuranSourceReader() {
  const params = useSearchParams();
  if (!["word", "surah", "ayah", "ref", "reference"].some(key => params.has(key))) return <ChapterIndex/>;
  const legacyWordLink = params.has("word");
  const requested: RequestedReference = legacyWordLink
    ? { surah: 1, ayah: null, error: "This link refers to an earlier synthetic language-interface demonstration. It has no verified Quranic word occurrence or source text." }
    : parseReference(params.get("surah"), params.get("ayah"), params.get("ref") ?? params.get("reference"));
  return <Reader requested={requested} legacyWordLink={legacyWordLink}/>;
}

export function ChapterReader({chapter, initial, bookRefs}:{chapter:number; initial:unknown; bookRefs?:ChapterLinks}) {
  return <Reader key={chapter} requested={{surah:chapter, ayah:null, error:null}} initial={initial} bookRefs={bookRefs}/>;
}

export type ReaderEvidence={ref:string;tafsir?:React.ReactNode;reports?:React.ReactNode;title?:string;count:number};
export function SingleVerse({chapter,ayah,initial,journeys,evidence}:{evidence?:ReaderEvidence;chapter:number;ayah:number;initial:unknown;journeys?:React.ReactNode}){
 return <Reader key={chapter+":"+ayah} requested={{surah:chapter,ayah,error:null}} initial={initial} journeys={journeys} evidence={evidence} canonical/>;
}

type ChapterLinks=Record<string,{href:string;title:string}[]>;
function Reader({ requested, legacyWordLink = false, initial, canonical=false, journeys,bookRefs,evidence }: { evidence?:ReaderEvidence; bookRefs?:ChapterLinks; journeys?:React.ReactNode; canonical?:boolean; requested: RequestedReference; legacyWordLink?: boolean; initial?: unknown }) {
  const router = useRouter();
  const [showEnglish, setShowEnglish] = useState(true);
  const [size,changeSize]=useState(0);
  const [large,setLarge]=useState(false);
  const [quiet,setQuiet]=useState(false);
  // Keep the verse currently being read in place when lines reflow.
  function reflow(change:()=>void){
    const item=Array.from(reader.current?.querySelectorAll<HTMLElement>(".quran-source-verse")??[])
      .find(el=>el.getBoundingClientRect().bottom>155);
    const top=item?.getBoundingClientRect().top;
    change();
    if(item&&top!==undefined&&top<window.innerHeight-90)requestAnimationFrame(()=>{
      if(item.isConnected)window.scrollBy({top:item.getBoundingClientRect().top-top,behavior:"instant"});
    });
  }
  const [retry, setRetry] = useState(0);
  const [load, setLoad] = useState<{ key: string; data: SourcePreview | null; error: string | null } | null>(() => initial ? {
    key: requested.surah + ":"+(requested.ayah??"all")+":valid:0", data: readPreview(initial, requested.surah, requested.ayah), error: null,
  } : null);
  const [copyStatus, setCopyStatus] = useState<{ locator: string; message: string } | null>(null);
  const reader = useRef<HTMLElement>(null);
  const errorNotice = useRef<HTMLDivElement>(null);
  const focusRequested = useRef(false);
  const { surah, ayah, error: referenceError } = requested;
  const requestKey = `${surah}:${ayah ?? "all"}:${referenceError ?? "valid"}:${retry}`;
  const current = load?.key === requestKey ? load : null;
  const data = current?.data ?? null;
  const catalogue = load?.data?.surahs ?? [];
  const loading = !referenceError && !current;
  useVersePosition(!!data,surah,ayah);

  useEffect(() => {
    if (referenceError || initial) return;
    const controller = new AbortController();
    const query = new URLSearchParams({ surah: String(surah) });
    if (ayah !== null) query.set("ayah", String(ayah));
    fetch(`/api/quran/source-preview/?${query}`, { credentials: "same-origin", cache: "no-store", signal: controller.signal })
      .then(async response => {
        const payload: unknown = await response.json().catch(() => null);
        if (!response.ok) {
          const message = payload && typeof payload === "object" && "message" in payload && typeof payload.message === "string" ? payload.message : "The source text is not available in this preview yet. Please retry later.";
          throw new Error(message);
        }
        return readPreview(payload, surah, ayah);
      })
      .then(value => { if (!controller.signal.aborted) setLoad({ key: requestKey, data: value, error: null }); })
      .catch(cause => { if (!controller.signal.aborted) setLoad({ key: requestKey, data: null, error: cause instanceof Error ? cause.message : "The source reader could not be reached. Please retry." }); });
    return () => controller.abort();
  }, [surah, ayah, referenceError, requestKey, initial]);

  useEffect(() => {
    if (!focusRequested.current || (!data && !current?.error)) return;
    focusRequested.current = false;
    if (data) {
      const reference = reader.current?.querySelector<HTMLAnchorElement>(".quran-verse-reference");
      reference?.focus({ preventScroll: true });
      if(ayah===null)reference?.scrollIntoView({ block: "start", behavior: "instant" });
      else if(!window.location.hash)window.scrollTo(0,0);
    }
    else errorNotice.current?.focus();
  }, [data, current?.error, ayah]);

  // A late font swap or hydration higher up a long chapter can shift a deep link
  // by several verses. Keep the target aligned until the reader takes control.
  useEffect(() => {
    if (!data || ayah !== null) return;
    let clean=()=>{};
    function land(){
      clean();
      const anchor=window.location.hash.slice(1);
      if(!anchor.startsWith("verse-"+surah+"-"))return;
      const target=document.getElementById(anchor);
      const container=reader.current;
      if(!target||!container?.contains(target))return;
      const controller=new AbortController();
      const signal=controller.signal;
      let frame=0;
      function align(){
        if(!signal.aborted && window.location.hash==="#"+anchor && target?.isConnected){
          target.scrollIntoView({block:"start",behavior:"instant"});
        }
      }
      function schedule(){
        cancelAnimationFrame(frame);
        frame=requestAnimationFrame(align);
      }
      const watch=new ResizeObserver(schedule);
      const limit=window.setTimeout(()=>controller.abort(),4500);
      signal.addEventListener("abort",()=>{
        watch.disconnect();
        clearTimeout(limit);
        cancelAnimationFrame(frame);
      },{once:true});
      clean=()=>controller.abort();
      for(const kind of ["wheel","touchstart","pointerdown","keydown"]){
        window.addEventListener(kind,clean,{signal,passive:true});
      }
      watch.observe(container);
      target.querySelector<HTMLAnchorElement>(".quran-verse-reference")?.focus({preventScroll:true});
      align();
      void document.fonts.ready.then(()=>{if(!signal.aborted)schedule()});
      window.addEventListener("load",schedule,{signal,once:true});
    }
    land();
    window.addEventListener("hashchange",land);
    return ()=>{clean();window.removeEventListener("hashchange",land)};
  }, [surah, ayah, data]);

  function navigate(nextSurah: number, nextAyah: number | null = null) {
    focusRequested.current = true;
    setCopyStatus(null);
    if (nextAyah === null) router.push("/quran/" + nextSurah + "/");
    else router.push(canonical?versePath(nextSurah,nextAyah):readerURL(nextSurah, nextAyah), { scroll: true });
  }

  async function copyVerse(verse: SourceVerse) {
    try { await navigator.clipboard.writeText(verse.text); setCopyStatus({ locator: verse.locator, message: `Arabic for ${verse.locator} copied verbatim.` }); }
    catch { setCopyStatus({ locator: verse.locator, message: "Select the Arabic text to copy it. Clipboard access is unavailable." }); }
  }

  const previousSurah = catalogue.find(item => item.number === surah - 1);
  const nextSurah = catalogue.find(item => item.number === surah + 1);

  if(ayah!==null&&data){
    const verse=data.verses[0],chapter=chapters[surah-1],ref=surah+":"+ayah;
    const prev=adjacentVerse(surah,ayah,-1),next=adjacentVerse(surah,ayah,1);
    const link=versePath(surah,ayah);
    async function share(){
      try{
        await navigator.clipboard.writeText(new URL(link,window.location.origin).href);
        setCopyStatus({locator:verse.locator,message:"Verse link copied."});
      }catch{setCopyStatus({locator:verse.locator,message:"Copy the link from the verse number above."})}
    }
    return <div className="vr-page">
     <section className={"vr-hero"+(verse.text.length>420?" vr-long":"")} ref={reader} aria-label={"Quran "+ref} id={"verse-"+surah+"-"+ayah}>
      <Landscape scene="valley"/>
      <a className="vr-quick" href="#research">Study ↓</a>
      <nav className="vr-navigation" aria-label="Read around this verse">
       <button type="button" aria-label="Previous verse" disabled={!prev} onClick={()=>prev&&navigate(prev.s,prev.v)}>←</button>
       <h1><Link prefetch={false} className="quran-verse-reference" href={link} aria-label={"Open verse "+ref}>{chapter.name} · <bdi>{ref}</bdi></Link></h1>
       <button type="button" aria-label="Next verse" disabled={!next} onClick={()=>next&&navigate(next.s,next.v)}>→</button>
      </nav>
      <div className={"vr-reading vr-size-"+(size+1)}>
       <p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{verse.text}</p>
       {showEnglish&&data.english&&<p className="quran-source-english" lang="en" dir="ltr" translate="no">{data.english.verses[0]}</p>}
      </div>
      <div className="vr-credit"><a href={data.source.sourceUrl}>Tanzil · Uthmani</a>
       {data.english&&<> · <a href={data.english.sourceUrl}>{data.english.credit}</a></>}
       {" · "}<a href="#source-rights-title">Edition details</a>
      </div>
      <div className="vr-tools">
       <BookmarkButton href={readerURL(surah,ayah)} label={chapter.name+" · "+ref}/>
       <button className="quran-copy-verse" type="button" onClick={()=>void copyVerse(verse)} aria-label={"Copy Arabic for verse "+ref}>Copy Arabic</button>
       <button type="button" onClick={()=>void share()}>Copy link</button>
       <button type="button" aria-label="Smaller text" disabled={size===-1} onClick={()=>changeSize(size-1)}>A−</button>
       <button type="button" aria-label="Larger text" disabled={size===2} onClick={()=>changeSize(size+1)}>A+</button>
       {data.english&&<label><input type="checkbox" aria-label="Show English translation" checked={showEnglish} onChange={e=>setShowEnglish(e.target.checked)}/> English</label>}
      </div>
      {copyStatus?.locator===verse.locator&&<p className="quran-copy-status" role="status">{copyStatus.message}</p>}
      <span className="vr-art">Artistic interpretation</span>
     </section>
     <div className="vr-inner">
      <div className="vr-find">
       <Link href="/quran/">All surahs</Link>
       <VerseJump key={ref} id="quran-reference" label="Go to a verse" catalogue={catalogue} onOpen={navigate}/>
       <Link prefetch={false} href={"/quran/"+surah+"/#verse-"+surah+"-"+ayah}>Read the full surah →</Link>
      </div>
      <VerseConnections evidence={evidence?.ref===ref?evidence:undefined} journeys={journeys} key={ref} verse={verse} studies={data.studies} witnesses={data.witnesses} contexts={data.contexts}/>
      <nav className="chapter-ends" aria-label="Continue reading">
       {prev&&<Link prefetch={false} href={versePath(prev.s,prev.v)}>← {prev.s}:{prev.v}</Link>}
       <a href={"#verse-"+surah+"-"+ayah}>Back to {ref}</a>
       {next&&<Link prefetch={false} href={versePath(next.s,next.v)}>{next.s}:{next.v} →</Link>}
      </nav>
      <details className="quran-verse-provenance"><summary>Verse source locator and checksum</summary>
       <p>{verse.locator}</p><p className="quran-checksum">{verse.textSha256}</p>
       <a href={data.source.updatesUrl}>Check source updates</a> · <a href={data.source.licenseUrl}>{data.source.license}</a>
      </details>
      <section className="quran-source-notice" aria-labelledby="source-rights-title"><p className="eyebrow">Source attribution and copyright</p><h2 id="source-rights-title">Source editions</h2><p>{data.source.attribution}</p>{data.english && <p>{data.english.title} · <a href={data.english.sourceUrl}>{data.english.credit}</a> · <a href={data.english.termsUrl}>Publisher’s terms</a>.</p>}<pre className="quran-copyright-notice">{data.source.copyrightNotice}</pre><details className="quran-import-details"><summary>Import record and source file checksum</summary><dl className="definition-list"><div><dt>Source ID</dt><dd>{data.source.id}</dd></div><div><dt>Source SHA-256</dt><dd className="quran-checksum">{data.source.sha256}</dd></div><div><dt>Review state</dt><dd>Independent canonical verification is pending.</dd></div></dl></details></section>
     </div>
    </div>;
  }

  return <div className="page-container quran-source-page" data-size={large?"large":"standard"} data-quiet={quiet}>
    <header className="reader-title">
      <Link href="/quran/">← All surahs</Link>
      {referenceError ? <h1>Quran</h1> : <>
        <h1>{surah}. {chapters[surah-1].name} <span lang="ar" dir="rtl">{chapters[surah-1].arabic}</span></h1>
        <p>{ayah === null ? chapters[surah-1].ayahCount+" verses" : "Verse "+ayah+" of "+chapters[surah-1].ayahCount} · <a href="https://tanzil.net/">Tanzil Uthmani</a> · <Link href="/licenses/">Verification pending</Link></p>
      </>}
    </header>
    <details className="reader-tools" open={!!referenceError || !!current?.error || !data}><summary>Change surah or go to a verse</summary><div className="quran-reader-controls">
      <VerseJump key={surah + ":" + ayah} id="quran-reference" label="Go to a verse" initial={ayah === null ? "" : surah + ":" + ayah} catalogue={catalogue} onOpen={navigate}/>
      <label className="quran-surah-select" htmlFor="chapter-select">Choose a surah<select id="chapter-select" value={catalogue.length ? surah : ""} disabled={!catalogue.length} onChange={event => navigate(Number(event.target.value))}>{catalogue.length ? catalogue.map(item => <option value={item.number} key={item.number}>{item.number}. {chapters[item.number-1].name} · {item.ayahCount} verses</option>) : <option value="">Loading source index…</option>}</select></label>
    </div></details>
    {referenceError ? <div className="notice" role="alert">{legacyWordLink ? <><h2>This synthetic word link has no source text.</h2><p>Synthetic fixture — not historical evidence.</p></> : null}<p>{referenceError}</p><Link className="text-link" href={readerURL(1)}>Open Surah 1</Link></div> : null}
    {loading ? <div className="quran-reader-loading" role="status"><p className="eyebrow">Loading the named source</p><p>Preparing Surah {surah}{ayah === null ? "" : `, verse ${ayah}`}…</p></div> : null}
    {current?.error ? <div className="empty-state" ref={errorNotice} tabIndex={-1} role="alert"><h2>The source text is unavailable.</h2><p>{current.error}</p><p>No demonstration verse or generated text is substituted.</p><div className="form-actions"><button className="button outline" type="button" onClick={() => { focusRequested.current = true; setRetry(value => value + 1); }}>Retry source reader</button><Link className="text-link" href={readerURL(1)}>Open Surah 1</Link></div></div> : null}

    {data ? <>
      <div className="reader-settings" role="group" aria-label="Reading options">
        <button type="button" aria-pressed={large} onClick={()=>reflow(()=>setLarge(!large))}>Large text</button>
        <button type="button" aria-pressed={quiet} onClick={()=>reflow(()=>setQuiet(!quiet))}>Reading mode</button>
        {data.english&&<button type="button" aria-pressed={showEnglish} onClick={()=>reflow(()=>setShowEnglish(!showEnglish))}>English</button>}
      </div>
      <div className="english-edition">{data.english ? <>
        {quiet&&<span>Reading mode · Turn off for study links.</span>}
        <span><a href={data.english.sourceUrl}>{data.english.credit}</a> · Allah Edition · <a href={data.english.licenseUrl}>{data.english.license}</a></span>
      </> : <span>English is unavailable for this selection.</span>}</div>
      <div className="quran-reader-layout"><section className="quran-source-reading" ref={reader} tabIndex={-1} aria-label={`Surah ${surah}${ayah === null ? "" : ` verse ${ayah}`} source text`}>
        <ol className="quran-source-verses" aria-label="Verses from the named source">{data.verses.map((verse, index) => <li className="quran-source-verse" id={`verse-${verse.surah}-${verse.ayah}`} key={`${data.source.id}-${verse.surah}-${verse.ayah}`}>
          <div className="quran-verse-apparatus"><Link prefetch={false} className="quran-verse-reference" href={versePath(verse.surah, verse.ayah)} aria-label={`Open verse ${verse.surah}:${verse.ayah}`} onClick={() => { focusRequested.current = true; }}><bdi>{verse.surah}:{verse.ayah}</bdi></Link><button className="text-link quran-copy-verse" type="button" onClick={() => void copyVerse(verse)} aria-label={`Copy Arabic for verse ${verse.surah}:${verse.ayah}`}>Copy Arabic</button><BookmarkButton href={readerURL(verse.surah,verse.ayah)} label={"Quran "+verse.surah+":"+verse.ayah}/></div>
          {copyStatus?.locator === verse.locator && <p className="quran-copy-status" role="status">{copyStatus.message}</p>}
          <p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{verse.text}</p>
          {showEnglish && data.english && <p className="quran-source-english" lang="en" dir="ltr" translate="no">{data.english.verses[index]}</p>}
          {!quiet&&<>
          {bookRefs?.[verse.surah+":"+verse.ayah]?.map(link=>
           <Link className="fb-ayah" prefetch={false} key={link.href} href={link.href}>Illustrated book · {link.title} →</Link>)}
          {data.studies.filter(study => study.ayah === verse.ayah && study.surah === verse.surah).map(study =>
            <div key={study.id}><nav className="study-links verse-links" aria-label={`Related research for ${verse.surah}:${verse.ayah}`}>
              <strong>{topics.find(topic => topic.id === study.id)?.name}</strong>
              <Link href={`/mizan/${study.id}/`}>See debate verdict</Link><Link href={`/turath/#${study.id}`}>View sources in Turath</Link>
            </nav></div>)}
          <StudyEntry refKey={verse.surah+":"+verse.ayah} expand={false}/>
          <ManuscriptLinks witnesses={data.witnesses} surah={verse.surah} ayah={verse.ayah}/>
          <ContextLinks contexts={data.contexts} surah={verse.surah} ayah={verse.ayah}/>
          </>}
        </li>)}</ol>
        <nav className="chapter-ends" aria-label="Change surah">
          {previousSurah && <Link href={"/quran/"+(surah-1)+"/"}>← {chapters[surah-2].name}</Link>}
          <Link href="/quran/">All surahs</Link>
          {nextSurah && <Link href={"/quran/"+(surah+1)+"/"}>{chapters[surah].name} →</Link>}
        </nav>
      </section><details className="source-credit"><summary>Arabic edition and verification</summary><aside className="quran-source-record" aria-labelledby="quran-source-title"><p className="eyebrow">The text’s provenance</p><h3 id="quran-source-title">{data.source.title}</h3><p>{data.source.attribution}</p><dl className="definition-list"><div><dt>Edition</dt><dd>{data.source.editionId}</dd></div><div><dt>Version</dt><dd>{data.source.version}</dd></div><div><dt>Script</dt><dd>{data.source.script}</dd></div><div><dt>Verification</dt><dd>Named-human canonical verification pending</dd></div><div><dt>License</dt><dd><a href={data.source.licenseUrl}>{data.source.license}</a></dd></div></dl><p><a className="text-link" href={data.source.sourceUrl}>Read at the original source</a></p><p><a className="text-link" href={data.source.updatesUrl}>Check source updates</a></p><p><a className="text-link" href={data.source.licenseUrl}>Read the source license</a></p><p className="muted">Verse boundaries and displayed Arabic follow the imported export. No spelling, diacritics, or wording are generated or corrected here.</p></aside></details></div>
      <section className="quran-source-notice" aria-labelledby="source-rights-title"><p className="eyebrow">Source attribution and copyright</p><h2 id="source-rights-title">Source editions</h2><p>{data.source.attribution}</p>{data.english && <p>{data.english.title} · <a href={data.english.sourceUrl}>{data.english.credit}</a> · <a href={data.english.termsUrl}>Publisher’s terms</a>.</p>}<pre className="quran-copyright-notice">{data.source.copyrightNotice}</pre><details className="quran-import-details"><summary>Import record and source file checksum</summary><dl className="definition-list"><div><dt>Source ID</dt><dd>{data.source.id}</dd></div><div><dt>Source SHA-256</dt><dd className="quran-checksum">{data.source.sha256}</dd></div><div><dt>Review state</dt><dd>Independent canonical verification is pending.</dd></div></dl></details></section>
    </> : null}
  </div>;
}

export function StudyVerse({surah, ayah, studyId}: {surah:number; ayah:number; studyId:string}) {
  const [result, setResult] = useState<SourcePreview | "failed" | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    void fetch(`/api/quran/source-preview/?surah=${surah}&ayah=${ayah}`, {cache:"no-store", signal:controller.signal})
      .then(async response => {
        if (!response.ok) throw new Error();
        const preview = readPreview(await response.json(), surah, ayah);
        const cited = Array.isArray(preview.contexts) && preview.contexts.some(c =>
          c?.study === studyId && c.surah === surah && c.ayah === ayah);
        if (!cited && !preview.studies.some(s => s.id === studyId && s.surah === surah && s.ayah === ayah)) throw new Error();
        if (!controller.signal.aborted) setResult(preview);
      }).catch(() => { if (!controller.signal.aborted) setResult("failed"); });
    return () => controller.abort();
  }, [surah, ayah, studyId]);
  if (!result) return <p role="status">Loading Quran {surah}:{ayah}…</p>;
  if (result === "failed") return <p role="status">This study passage is unavailable. Close and reopen to retry.</p>;
  const {source,english} = result;
  return <div className="study-verse">
    <p className="eyebrow">Quran {surah}:{ayah} · Pending verification</p>
    <p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{result.verses[0].text}</p>
    {english ? <><p className="quran-source-english" lang="en" translate="no">{english.verses[0]}</p>
      <p><a href={english.sourceUrl}>{english.credit}</a> · <a href={english.licenseUrl}>{english.license}</a></p></>
      : <p>English translation unavailable.</p>}
    <p><a href={source.sourceUrl}>{source.title} · {source.version}</a> · <a href={source.licenseUrl}>{source.license}</a> · <a href={source.updatesUrl}>Updates</a></p>
    <details><summary>Arabic source and copyright</summary><p>{source.attribution}</p>
      <pre className="quran-copyright-notice">{source.copyrightNotice}</pre></details>
    <Link className="text-link" href={readerURL(surah,ayah)}>Open Quran {surah}:{ayah}</Link>
  </div>;
}

export function StudyPassages({study}: {study:VerseStudy}) {
  const [selected, setSelected] = useState<number | null>(null);
  const passages = [study, ...study.contexts];
  const verse = selected === null ? null : passages[selected];
  return <section className="study-passages" aria-label="Quran passages in this study">
    <p>Read alongside the study</p>
    <div className="collection-filters">{passages.map((v,i) =>
      <button key={v.surah+":"+v.ayah} aria-expanded={selected===i} aria-controls="study-passage"
        onClick={() => setSelected(i===selected ? null : i)}>{i===0 ? "Quran" : "Context"} {v.surah}:{v.ayah}</button>)}</div>
    <div id="study-passage" hidden={!verse}>{verse &&
      <StudyVerse key={selected} surah={verse.surah} ayah={verse.ayah} studyId={study.id}/>}</div>
  </section>;
}
