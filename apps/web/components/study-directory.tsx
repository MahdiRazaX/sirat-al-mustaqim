import Link from "next/link";
import { useState } from "react";
import type { VerseStudy } from "../lib/verse-study";
import { topics } from "../lib/topics";
import { readerURL } from "../lib/quran-reference";
import { scaleState } from "../lib/mizan";
import { Scale } from "./dossier";

export function StudyDirectory({studies,mizan}: {studies:VerseStudy[];mizan:boolean}) {
  const [collection, setCollection] = useState("");
  const collections = Array.from(new Set(studies.flatMap(s => s.guide?.dossier?.collections ?? []))).sort();
  const available = topics.flatMap(topic => {
    const study = studies.find(s => s.id === topic.id && s.surah + ":" + s.ayah === topic.verse);
    return study && (!collection || study.guide?.dossier?.collections.includes(collection)) ? [{study,topic}] : [];
  });
  return <section className="study-directory" id="directory" tabIndex={-1}>
    <div className="directory-heading">
      <div><h2>{mizan ? "Questions under review" : "Accounts and collections"}</h2>
        <p>{mizan ? "Read the named positions, inspect each witness and examine objections. The scales stay level until independent reviewers and a human publisher release a finding."
          : "Follow each account through its narrators, variants and sources. These readings are drafts awaiting independent review."}</p>
        <div className="study-links">
          {mizan ? <Link href="/methodology/">How the scale works</Link> : <a href="#archive">Browse all source records</a>}
          <Link href="/search/">Search the collection</Link>
        </div>
      </div>
      {mizan && <Scale state={scaleState("pending","pending_review")}/>}
    </div>
    {!mizan && <div className="collection-filters" role="group" aria-label="Filter accounts">
      {["", ...collections].map(c => <button key={c} aria-pressed={c===collection} onClick={()=>setCollection(c)}>{c || "All accounts"}</button>)}
    </div>}
    <p className="muted" role="status">{available.length} of {studies.length} studies</p>
    <ol>{available.map(({topic,study}) => <li key={study.id}>
      <div>
        <p className="eyebrow">{mizan ? "Pending scholarly review" : study.guide?.dossier?.collections.join(" · ")}</p>
        <h3><a href={"#"+study.id}>{topic.name}</a></h3>
        <p>{mizan ? study.title : study.guide?.dossier?.setting ?? study.scope}</p>
      </div>
      <div className="study-links">
        <Link href={readerURL(study.surah,study.ayah)}>{topic.related ? "Related verse" : "Quran"} {topic.verse}</Link>
        <a href={"#"+study.id+(mizan ? "-matrix" : "-sources")}>{mizan ? "Weigh the evidence" : "Source records"} ({study.references.length})</a>
        <Link href={mizan ? "/turath/#"+study.id : "/mizan/#"+study.id}>{mizan ? "Turath" : "Mizan"}</Link>
      </div>
    </li>)}</ol>
  </section>;
}
