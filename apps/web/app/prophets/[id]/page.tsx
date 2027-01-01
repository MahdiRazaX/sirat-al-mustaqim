import {Passage} from "../passage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProphetConnections } from "../../../components/prophet-connections";
import { prophetRecords } from "../../../lib/prophet-records";
import {storyForId,prophetStoryId,passagePath,storyPath} from "../../../lib/quran-stories";
import {notesByVerse} from "../../../lib/verse-evidence";
import {FeaturedVerse} from "../featured-verse";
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

export default async function ProphetLife(props: Props) {
  const record = await getLife(props);
  const narrative=storyForId(prophetStoryId(record.id));
  const position = prophetRecords.indexOf(record);
  const previous = prophetRecords[position - 1];
  const next = prophetRecords[position + 1];
  return <article className="prophet-page prophet-life">
    <nav className="prophet-links" aria-label="Timelines">
      <Link href={"/prophets/#life-" + record.id}>← All prophets</Link>
      <Link href="/people/">All biographies</Link>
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

    {narrative&&<nav className="prophet-links" aria-label="Focal Quran reading">
      <Link href={storyPath(narrative.id)}>Quran narrative →</Link>
      <Link href={passagePath(narrative.focus)+"#tafsir"}>{notesByVerse[narrative.focus]?"Compare focal tafsir · "+narrative.focus:"Open focal verse · "+narrative.focus} →</Link>
    </nav>}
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
