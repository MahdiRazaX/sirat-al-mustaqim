"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
interface SourcePreview { configured: true; status: "staged"; source: SourceRecord; surahs: SurahEntry[]; surah: { number: number }; verses: SourceVerse[]; }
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
  return {
    configured: true, status: "staged", source: {
      id: sourceString(source.id), editionId: sourceString(source.editionId), title: sourceString(source.title), version: sourceString(source.version), script: sourceString(source.script),
      sourceUrl: sourceURL(source.sourceUrl), updatesUrl: sourceURL(source.updatesUrl), licenseUrl: sourceURL(source.licenseUrl), license: sourceString(source.license), attribution: sourceString(source.attribution),
      copyrightNotice: sourceString(source.copyrightNotice), sha256: sourceHash(source.sha256), humanVerification: "pending", canonicalApproved: false,
    }, surahs, surah: { number: chapterNumber }, verses,
  };
}

function parseReference(surahValue: string | null, ayahValue: string | null, reference: string | null): RequestedReference {
  if (reference !== null) {
    const match = reference.match(/^\s*(\d{1,3})\s*:\s*(\d{1,3})\s*$/);
    if (!match) return { surah: 1, ayah: null, error: "Enter a verse reference as surah:ayah, for example 2:255." };
    surahValue = match[1]; ayahValue = match[2];
  }
  if ((surahValue !== null && !/^\d{1,3}$/.test(surahValue)) || (ayahValue !== null && !/^\d{1,3}$/.test(ayahValue))) return { surah: 1, ayah: null, error: "Enter a numbered surah and verse reference." };
  const surah = surahValue === null ? 1 : Number(surahValue);
  const ayah = ayahValue === null ? null : Number(ayahValue);
  if (surah < 1 || surah > 114 || (ayah !== null && ayah < 1)) return { surah, ayah, error: "Choose a surah from 1 to 114 and a verse number beginning at 1." };
  return { surah, ayah, error: null };
}

function readerURL(surah: number, ayah: number | null = null): string {
  return `/quran/?surah=${surah}${ayah === null ? "" : `&ayah=${ayah}`}`;
}

export function QuranSourceReader() {
  const params = useSearchParams();
  const router = useRouter();
  const legacyWordLink = params.has("word");
  const requested: RequestedReference = legacyWordLink
    ? { surah: 1, ayah: null, error: "This link refers to an earlier synthetic language-interface demonstration. It has no verified Quranic word occurrence or source text." }
    : parseReference(params.get("surah"), params.get("ayah"), params.get("ref") ?? params.get("reference"));
  const [retry, setRetry] = useState(0);
  const [load, setLoad] = useState<{ key: string; data: SourcePreview | null; error: string | null } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const reader = useRef<HTMLElement>(null);
  const errorNotice = useRef<HTMLDivElement>(null);
  const focusRequested = useRef(false);
  const { surah, ayah, error: referenceError } = requested;
  const requestKey = `${surah}:${ayah ?? "all"}:${referenceError ?? "valid"}:${retry}`;
  const current = load?.key === requestKey ? load : null;
  const data = current?.data ?? null;
  const catalogue = load?.data?.surahs ?? [];
  const loading = !referenceError && !current;

  useEffect(() => {
    if (referenceError) return;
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
  }, [surah, ayah, referenceError, requestKey]);

  useEffect(() => {
    if (!focusRequested.current || (!data && !current?.error)) return;
    focusRequested.current = false;
    if (data) { reader.current?.focus({ preventScroll: true }); reader.current?.scrollIntoView({ block: "start", behavior: "auto" }); }
    else errorNotice.current?.focus();
  }, [data, current?.error]);

  function navigate(nextSurah: number, nextAyah: number | null = null) {
    focusRequested.current = true;
    setCopyStatus("");
    router.push(readerURL(nextSurah, nextAyah), { scroll: false });
  }

  async function copyVerse(verse: SourceVerse) {
    try { await navigator.clipboard.writeText(verse.text); setCopyStatus(`Verse ${verse.surah}:${verse.ayah} copied verbatim from this source preview.`); }
    catch { setCopyStatus("Clipboard access is unavailable. Select the Arabic text to copy it directly."); }
  }

  const selectedCatalogue = catalogue.find(item => item.number === surah);
  const sourceSurah = data?.surahs.find(item => item.number === surah);
  const previousSurah = catalogue.find(item => item.number === surah - 1);
  const nextSurah = catalogue.find(item => item.number === surah + 1);

  return <div className="page-container quran-source-page">
    <header className="page-heading"><p className="eyebrow">Quran · source text preview</p><h1>Read the source text.</h1><p className="arabic-text quran-reader-title" lang="ar" dir="rtl">القرآن الكريم</p><p className="page-lead">Arabic text with a precise verse reference, named source, and visible verification status.</p></header>
    <div className="notice quran-verification-notice"><strong>Source preview · human canonical verification pending.</strong><p>This source text is separate from the approved scholarly collection. Translations, tafsir, and linguistic annotations are not included.</p></div>
    <ReaderNavigation key={`${surah}:${ayah ?? "all"}:${referenceError ?? "valid"}`} surah={surah} ayah={ayah} catalogue={catalogue} navigate={navigate}/>
    {referenceError ? <div className="notice" role="alert">{legacyWordLink ? <><h2>This synthetic word link has no source text.</h2><p>Synthetic fixture — not historical evidence.</p></> : null}<p>{referenceError}</p><Link className="text-link" href={readerURL(1)}>Open Surah 1</Link></div> : null}
    {loading ? <div className="quran-reader-loading" role="status"><p className="eyebrow">Loading the named source</p><p>Preparing Surah {surah}{ayah === null ? "" : `, verse ${ayah}`}…</p></div> : null}
    {current?.error ? <div className="empty-state" ref={errorNotice} tabIndex={-1} role="alert"><h2>The source text is unavailable.</h2><p>{current.error}</p><p>No demonstration verse or generated text is substituted.</p><div className="form-actions"><button className="button outline" type="button" onClick={() => { focusRequested.current = true; setRetry(value => value + 1); }}>Retry source reader</button><Link className="text-link" href={readerURL(1)}>Open Surah 1</Link></div></div> : null}

    {data ? <>
      <div className="quran-reader-navigation"><div><p className="eyebrow">{data.source.title} · {data.source.script}</p><h2>Surah {surah}{ayah === null ? "" : ` · verse ${ayah}`}</h2><p className="muted">{ayah === null ? `${data.verses.length} verses in this source` : `Showing verse ${ayah} of ${sourceSurah?.ayahCount ?? "—"}`}</p></div><div className="form-actions"><button className="button small outline" type="button" disabled={!previousSurah} onClick={() => previousSurah && navigate(previousSurah.number)}>Previous surah</button><button className="button small outline" type="button" disabled={!nextSurah} onClick={() => nextSurah && navigate(nextSurah.number)}>Next surah</button></div></div>
      {ayah !== null ? <div className="quran-verse-navigation"><div className="form-actions"><button className="text-link" type="button" disabled={ayah <= 1} onClick={() => navigate(surah, ayah - 1)}>Previous verse</button><button className="text-link" type="button" disabled={!selectedCatalogue || ayah >= selectedCatalogue.ayahCount} onClick={() => navigate(surah, ayah + 1)}>Next verse</button></div><Link className="text-link" href={readerURL(surah)} onClick={() => { focusRequested.current = true; }}>Read the full surah</Link></div> : null}
      <div className="quran-reader-layout"><section className="quran-source-reading" ref={reader} tabIndex={-1} aria-label={`Surah ${surah}${ayah === null ? "" : ` verse ${ayah}`} source text`}>
        <ol className="quran-source-verses" aria-label="Verses from the named source">{data.verses.map(verse => <li className="quran-source-verse" id={`verse-${verse.surah}-${verse.ayah}`} key={`${data.source.id}-${verse.surah}-${verse.ayah}`}>
          <div className="quran-verse-apparatus"><Link className="quran-verse-reference" href={readerURL(verse.surah, verse.ayah)} aria-label={`Open verse ${verse.surah}:${verse.ayah}`} onClick={() => { focusRequested.current = true; }}><bdi>{verse.surah}:{verse.ayah}</bdi></Link><button className="text-link quran-copy-verse" type="button" onClick={() => void copyVerse(verse)} aria-label={`Copy verse ${verse.surah}:${verse.ayah}`}>Copy verse</button></div>
          <p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{verse.text}</p>
          {ayah !== null ? <details className="quran-verse-provenance"><summary>Verse source locator and checksum</summary><dl className="definition-list"><div><dt>Locator</dt><dd>{verse.locator}</dd></div><div><dt>Text SHA-256</dt><dd className="quran-checksum">{verse.textSha256}</dd></div></dl></details> : null}
        </li>)}</ol>
      </section><aside className="quran-source-record" aria-labelledby="quran-source-title"><p className="eyebrow">The text’s provenance</p><h3 id="quran-source-title">{data.source.title}</h3><p>{data.source.attribution}</p><dl className="definition-list"><div><dt>Edition</dt><dd>{data.source.editionId}</dd></div><div><dt>Version</dt><dd>{data.source.version}</dd></div><div><dt>Script</dt><dd>{data.source.script}</dd></div><div><dt>Verification</dt><dd>Named-human canonical verification pending</dd></div><div><dt>License</dt><dd><a href={data.source.licenseUrl}>{data.source.license}</a></dd></div></dl><p><a className="text-link" href={data.source.sourceUrl}>Read at the original source</a></p><p><a className="text-link" href={data.source.updatesUrl}>Check source updates</a></p><p><a className="text-link" href={data.source.licenseUrl}>Read the source license</a></p><p className="muted">Verse boundaries and displayed Arabic follow the imported export. No spelling, diacritics, or wording are generated or corrected here.</p></aside></div>
      <p className="quran-copy-status" role="status" aria-live="polite">{copyStatus}</p>
      <section className="quran-source-notice" aria-labelledby="source-rights-title"><p className="eyebrow">Source attribution and copyright</p><h2 id="source-rights-title">Keep the text with its source.</h2><p>{data.source.attribution}</p><pre className="quran-copyright-notice">{data.source.copyrightNotice}</pre><details className="quran-import-details"><summary>Import record and source file checksum</summary><dl className="definition-list"><div><dt>Source ID</dt><dd>{data.source.id}</dd></div><div><dt>Source SHA-256</dt><dd className="quran-checksum">{data.source.sha256}</dd></div><div><dt>Review state</dt><dd>Staged source text; canonical approval has not been granted.</dd></div></dl></details></section>
    </> : null}
  </div>;
}

function ReaderNavigation({ surah, ayah, catalogue, navigate }: { surah: number; ayah: number | null; catalogue: SurahEntry[]; navigate: (surah: number, ayah?: number | null) => void }) {
  const [reference, setReference] = useState(ayah === null ? "" : `${surah}:${ayah}`);
  const [error, setError] = useState("");
  const errorNotice = useRef<HTMLParagraphElement>(null);
  function go(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const match = reference.match(/^\s*(\d{1,3})\s*:\s*(\d{1,3})\s*$/);
    if (!match) { setError("Enter an exact surah:ayah reference, for example 2:255."); errorNotice.current?.focus(); return; }
    const chapter = Number(match[1]); const verse = Number(match[2]);
    if (chapter < 1 || chapter > 114 || verse < 1) { setError("Choose a surah from 1 to 114 and a verse number beginning at 1."); errorNotice.current?.focus(); return; }
    const chapterRecord = catalogue.find(item => item.number === chapter);
    if (chapterRecord && verse > chapterRecord.ayahCount) { setError(`Surah ${chapter} has ${chapterRecord.ayahCount} verses in this source. Choose a verse within that range.`); errorNotice.current?.focus(); return; }
    setError(""); navigate(chapter, verse);
  }
  return <div className="quran-reader-controls"><div className="quran-surah-select"><label className="form-field">Choose a surah<select aria-label="Choose a surah" value={catalogue.length ? surah : ""} disabled={!catalogue.length} onChange={event => navigate(Number(event.target.value))}>{catalogue.length ? catalogue.map(item => <option value={item.number} key={item.number}>Surah {item.number} · {item.ayahCount} verses</option>) : <option value="">Source index unavailable</option>}</select></label></div><form className="quran-reference-form" onSubmit={go}><label className="form-field" htmlFor="quran-reference">Go to a verse<input id="quran-reference" name="reference" type="text" inputMode="text" autoComplete="off" value={reference} onChange={event => { setReference(event.target.value); setError(""); }} placeholder="Surah:ayah, e.g. 2:255" maxLength={15} required aria-describedby="quran-reference-help" aria-invalid={error ? true : undefined}/></label><button className="button primary" type="submit">Open verse</button><p id="quran-reference-help" className="muted">Use the source’s numbered verse reference.</p><p className="quran-reference-error" ref={errorNotice} tabIndex={-1} role="alert">{error}</p></form></div>;
}
