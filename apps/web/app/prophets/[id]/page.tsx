import {Passage} from "../passage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProphetConnections } from "../../../components/prophet-connections";
import { prophetRecords } from "../../../lib/prophet-records";
import { publicChapter, released } from "../../../lib/public-reader";
import { versePath } from "../../../lib/quran-reference";
import { passageBounds } from "../references";
import "../prophets.css";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => prophetRecords.map(({ id }) => ({ id }));

async function getLife({ params }: Props) {
  const { id } = await params;
  const record = prophetRecords.find(p => p.id === id);
  if (!record) notFound();
  return record;
}

export async function generateMetadata(props: Props) {
  const record = await getLife(props);
  return {
    title: record.name + " · Lives of the Prophets",
    description: record.intro,
    alternates: { canonical: "/prophets/" + record.id + "/" }
  };
}

// Use the same released display edition as the Quran reader. A missing edition
// leaves the source links usable without supplying any alternative wording.
function FeaturedVerse({ passage }: { passage: string }) {
  if (!released) return null;
  const { surah, first } = passageBounds(passage);
  const data = publicChapter(surah, first);
  if (!data) return null;
  const source = data.source as Record<string, unknown>;
  const english: Record<string, unknown> = data.english;
  const verse = data.verses[0];
  const translation = data.english.verses[0];
  if (source.id !== "SRC-TANZIL" || source.version !== "1.1" || source.script !== "Uthmani"
    || source.humanVerification !== "pending" || source.canonicalApproved !== false
    || typeof source.copyrightNotice !== "string" || !source.copyrightNotice
    || verse?.surah !== surah || verse.ayah !== first || !verse.text) return null;
  const aligned = english.status === "staged" && english.language === "en"
    && english.translator === "Talal Itani" && english.title === "ClearQuran · Allah Edition"
    && translation?.surah === surah && translation.ayah === first && translation.text;
  return <details className="prophet-feature">
    <summary>Read Quran {surah}:{first} here</summary>
    <div>
      <p className="prophet-arabic" lang="ar" dir="rtl" translate="no">{verse.text}</p>
      {aligned && <p className="prophet-english" lang="en" translate="no">{translation.text}</p>}
      <p className="prophet-credit">
        <a href="https://tanzil.net/">Tanzil · Uthmani 1.1</a>
        {aligned && <> · <a href="https://clearquran.com/">Translation by Talal Itani, ClearQuran.com</a> · Allah Edition · <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a></>}
      </p>
      <details className="prophet-credit">
        <summary>Arabic edition and copyright</summary>
        <p>Named human verification is pending. <a href="https://tanzil.net/docs/Text_License">Tanzil terms</a> · <a href="https://tanzil.net/updates/">Updates</a></p>
        <pre>{source.copyrightNotice}</pre>
      </details>
      <Link className="prophet-study" href={versePath(surah, first)} prefetch={false}>Study this verse →</Link>
    </div>
  </details>;
}

export default async function ProphetLife(props: Props) {
  const record = await getLife(props);
  const position = prophetRecords.indexOf(record);
  const previous = prophetRecords[position - 1];
  const next = prophetRecords[position + 1];
  return <article className="prophet-page prophet-life">
    <nav className="prophet-links" aria-label="Timelines">
      <Link href={"/prophets/#life-" + record.id}>← All prophets</Link>
      <Link href="/calendar/">Islamic calendar</Link>
    </nav>
    <header className="prophet-mast">
      <div>
        <p className="prophet-label">{record.era}</p>
        <h1>{record.id !== "dhul-kifl" && "Prophet "}{record.name}</h1>
        <p className="prophet-honor">{record.id === "muhammad" ? "Peace and blessings be upon him and his family" : "Peace be upon him"}</p>
      </div>
      <span className="prophet-calligraphy" lang="ar" dir="rtl">{record.arabic}</span>
      <p className="prophet-lead">{record.intro}</p>
    </header>

    <div className="prophet-reading">
      <nav className="prophet-contents" aria-label="Story chapters">
        <p className="prophet-label">In this life</p>
        <ol>{record.chapters.map((part, i) => <li key={i}>
          <a href={"#chapter-" + (i + 1)}><span>{i + 1}</span>{part.title}</a>
        </li>)}</ol>
      </nav>
      <div className="prophet-chapters">
        {record.chapters.map((part, i) => <section key={i} className="prophet-chapter" tabIndex={-1} id={"chapter-" + (i + 1)} aria-labelledby={"chapter-title-" + i}>
          <p className="prophet-label">Chapter {i + 1} of {record.chapters.length}</p>
          <h2 id={"chapter-title-" + i}>{part.title}</h2>
          <p>{part.summary}</p>
          <FeaturedVerse passage={part.passages[0]}/>
          <ul className="prophet-sources" aria-label={"Quran passages for " + part.title}>
            {part.passages.map(ref => <Passage key={ref} value={ref}/>)}
          </ul>
        </section>)}
      </div>
    </div>
    <ProphetConnections id={record.id}/>
    <nav className="prophet-continue" aria-label="Continue through the lives">
      {previous ? <Link prefetch={false} href={"/prophets/" + previous.id + "/"}>← {previous.name}</Link>
        : <Link href="/prophets/">← All prophets</Link>}
      {next ? <Link prefetch={false} href={"/prophets/" + next.id + "/"}>{next.name} →</Link>
        : <Link href="/timeline/household/">The Prophet’s household →</Link>}
    </nav>
    <footer className="prophet-note">
      <p>Original AI reading guide · 28 December 2026 · <Link href="/methodology/">Methodology</Link></p>
      <p>The chapter titles and summaries are editorial. Follow each surah link for the passage in context. <Link href="/licenses/">Editions and rights</Link> · <Link href="/timeline/">Early Islamic history</Link></p>
    </footer>
  </article>;
}
