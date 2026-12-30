import Link from "next/link";
import {WordFinder} from "../../components/word-finder";
import {getReadings} from "../../lib/reading-index";
import {mainWords,notesById,focusOf,termPath} from "../../lib/words";
import {topics} from "../../lib/topics";
import "../fieldwork.css";
export const metadata={title:"Dalālah · Quranic words in context",alternates:{canonical:"/dalalah/"}};
export default function Page(){
  const count=topics.filter(t=>notesById.has(t.id)).length;
  const data=getReadings();
  const missing=data?[...notesById].filter(([,note])=>{
    const row=data.index.byRef.get(note.verse);
    return !row||!focusOf(row,note);
  }):[];
  const matched=data?notesById.size-missing.length:null;
  const verseRows=data?.index.rows.length??null;
  return <div className="fieldwork dl-page">
    <nav className="fw-back" aria-label="Research navigation">
      <Link href="/mizan/">← All Mizan studies</Link><Link href="/explore/">Quran research index</Link>
    </nav>
    <header className="dl-title">
      <div><p className="fw-label">Words in context</p><h1>Dalālah <span dir="rtl" lang="ar">دلالة</span></h1></div>
      <p>Follow a word from its letters to the verse, then compare how Sunni and Twelver Shia authors read it.</p>
    </header>
    <nav className="fw-back" aria-label="Compare word families">
      <Link href="/dalalah/compare/?root=nafs">Compare “ourselves” · 3:61 →</Link>
      <Link href="/book/salih-and-the-calf/#compare">One man or a group? · 54:29 and 26:157 →</Link>
      <Link href="/dalalah/compare/?root=purity">Compare purification · 33:33 →</Link>
    </nav>
    <WordFinder/>
    <section className="dl-coverage" aria-labelledby="dl-coverage-title">
      <p className="fw-label">Evidence boundary</p>
      <h2 id="dl-coverage-title">What is checked here?</h2>
      <p className="dl-coverage-lead">Dalālah is a word-study index, not a substitute for a tafsir or a hadith chain. The counts below describe the material currently connected to the verified reader.</p>
      <div className="dl-coverage-grid">
        <div><strong>{mainWords.length}</strong><span>extended word studies</span></div>
        <div><strong>{notesById.size}</strong><span>language notes</span></div>
        <div><strong>{count}</strong><span>Mizan questions with a note</span></div>
        <div><strong>{matched??"—"}{data&&<small>/{notesById.size}</small>}</strong><span>written forms matched to a verse</span></div>
        <div><strong>{verseRows??"—"}</strong><span>Quran verse rows available</span></div>
      </div>
      <p className="dl-coverage-method">A match checks the Arabic form and verse position in the reader. It does not establish that a root has one fixed meaning, that a report is authentic, or that an office follows from a word alone. Grammar, surrounding verses, named witnesses and competing readings remain separate questions.</p>
      <p className="dl-coverage-links"><a href="https://corpus.quran.com/wordbyword.jsp?chapter=3&verse=61" rel="noreferrer">Quranic Arabic Corpus · word-by-word lead</a> <a href="https://corpus.quran.com/qurandictionary.jsp?q=nfs" rel="noreferrer">Corpus dictionary · root lead</a></p>
    </section>
    <details className="fw-fold"><summary>What does Dalālah cover?</summary>
      <p>{mainWords.length} extended word studies and a language note for each of the {count} Mizan questions. Several questions can use the same verse. These notes add no extra votes or verdicts.</p>
      <p>Letters show how a form is built. Its grammar and surroundings guide the meaning. Identifying a historical person or office may also require reports. These AI readings are open to challenge.</p>
      {data?<p>Written forms verified against the reader for {matched} of {notesById.size} entries. This checks spelling and position only.
        {missing.length>0&&<> Still to match {missing.map(([id,note])=><Link href={termPath(id)} prefetch={false} key={id}> {note.verse} · {note.gloss} </Link>)}</>}
      </p>:<p>The verified Quran edition is unavailable here. Written-form counts are withheld.</p>}
    </details>
  </div>;
}
