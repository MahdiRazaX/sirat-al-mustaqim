import { topics } from "../lib/topics";
import { readingId } from "../lib/evidence-search";
import Link from "next/link";
import type { VerseStudy } from "../lib/verse-study";
import { readerURL } from "../lib/quran-reference";

export function ReadingGuide({ study, mizan }: { study: VerseStudy; mizan: boolean }) {
  const guide = study.guide;
  if (!guide) return null;
  const entries = mizan ? guide.compare : guide.transmission;
  return <section className="reading-guide" tabIndex={-1} id={study.id + (mizan ? "-positions" : "-narrative")}>
    <p className="eyebrow">Draft · Pending scholarly review</p>
    <h3>{mizan ? "Comparing the evidence" : "Tracing the reports"}</h3>
    <nav className="study-links" aria-label="Read the surrounding passage">
      {[study.ayah - 1, study.ayah, study.ayah + 1].map(ayah =>
        <Link key={ayah} href={readerURL(study.surah, ayah)}>{study.surah}:{ayah}{ayah === study.ayah && " · Word by word"}</Link>)}
      <a href={"#" + study.id + "-sources"}>All sources</a>
    </nav>
    <div className={mizan ? "reading-pair" : ""}>{entries.map((entry, i) =>
      <section key={i} id={readingId(study.id, mizan, i)} tabIndex={-1}>
        <h4>{entry.heading}</h4>
        <p>{entry.body}</p>
        {mizan && <PassageLinks study={study} target={"comparison-"+(i+1)}/>}
        <div className="study-links">{entry.sources.map(id =>
          <a href={"#" + study.id + "-" + id} key={id}>{study.references.find(ref => ref.id === id)?.work}</a>)}
          {guide.dossier && (mizan
            ? <a href={"#"+study.id+"-evidence~"+readingId(study.id,true,i)}>View cited evidence</a>
            : <Link href={"/mizan/#"+study.id+"-evidence~"+readingId(study.id,false,i)}>View cited evidence</Link>)}
        </div>
      </section>)}</div>
  </section>;
}

export function WordNotes({ study, verse }: { study: VerseStudy; verse: { text: string; textSha256: string } }) {
  const guide = study.guide;
  if (!guide || guide.digest !== verse.textSha256) return null;
  const words = verse.text.split(/\s+/u).filter(token => /\p{L}/u.test(token));
  if (words.length !== guide.words.length) return null;
  const grammar = study.references.find(ref => ref.id === guide.grammar);
  return <details className="word-notes" open>
    <summary>Word by word · {study.surah}:{study.ayah}</summary>
    <p>Draft glosses and selected roots · Pending scholarly review</p>
    <ol dir="rtl">{guide.words.map(({ meaning, root }, i) => <li key={i}>
      <bdi lang="ar" translate="no">{words[i]}</bdi>
      <span dir="ltr">{meaning}</span>
      {root && <small dir="ltr">Root <bdi lang="ar" dir="rtl">{root}</bdi></small>}
    </li>)}</ol>
    {grammar && <a href={grammar.url}>{grammar.work} · {grammar.locator}</a>}
  </details>;
}

export function ContextLinks({contexts, surah, ayah}: {contexts: unknown; surah: number; ayah: number}) {
  if (!Array.isArray(contexts)) return null;
  return contexts.map(item => {
    if (item?.surah !== surah || item.ayah !== ayah || typeof item.target !== "string"
        || !/^(comparison-[1-9][0-9]*|chronology|related|kafi-[0-9-]+)$/.test(item.target)) return null;
    const topic = topics.find(t => t.id === item.study);
    if (!topic || topic.verse === surah+":"+ayah) return null;
    if(item.target==="related")return <div className="study-links" key={topic.id}>
      <span>Related · {topic.name}</span><Link href={"/mizan/"+topic.id+"/"}>Compare {topic.verse}</Link>
      <Link href={"/turath/#"+topic.id+"-sources"}>Turath records</Link>
    </div>;
    const comparison = item.target.startsWith("comparison-");
    const chronology = item.target === "chronology";
    const mizan = chronology ? "evidence" : item.target;
    const turath = chronology ? "account" : comparison ? "sources" : item.target;
    return <div className="study-links context-links" key={topic.id}>
      <strong>Context for {topic.name} · {topic.verse}</strong>
      <Link href={"/mizan/#"+topic.id+"-"+mizan}>Mizan · {comparison ? "Read argument" : chronology ? "See chronology" : "Read source note"}</Link>
      <Link href={"/turath/#"+topic.id+"-"+turath}>Turath · {comparison ? "Study sources" : chronology ? "Setting and dates" : "Source record"}</Link>
    </div>;
  });
}

export function PassageLinks({study, target}: {study:VerseStudy; target:string}) {
  const citations = study.contexts.filter(c => c.target === target);
  return citations.length ? <div className="study-links passage-links">{citations.map(c =>
    <Link key={c.surah+":"+c.ayah} href={readerURL(c.surah,c.ayah)}>Quran {c.surah}:{c.ayah}</Link>)}</div> : null;
}

export function ManuscriptLinks({witnesses,surah,ayah}: {witnesses:unknown; surah:number; ayah:number}) {
  if (!Array.isArray(witnesses)) return null;
  return witnesses.map(w => {
    if (w?.surah !== surah || w.ayah !== ayah || typeof w.id !== "string" || !/^[a-z0-9-]+$/.test(w.id)
      || typeof w.title !== "string" || !Number.isInteger(w.first_ayah) || !Number.isInteger(w.last_ayah)
      || w.first_ayah < 1 || w.first_ayah > ayah || w.last_ayah < ayah || w.last_ayah > 286) return null;
    return <div className="study-links manuscript-links" key={w.id}>
      <Link href={"/turath/#heritage-"+w.id}>Turath manuscript · {w.title} ({surah}:{w.first_ayah}–{w.last_ayah})</Link>
    </div>;
  });
}
