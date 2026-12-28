import Link from "next/link";
import {getReadings} from "../../../lib/reading-index";
import {familyPath,findInFamily,inView,pageOf,scanFamily,validFamily,views,type Family} from "../../../lib/word-families";
import {families} from "../../../lib/family-notes";
import {rootPath,termPath} from "../../../lib/words";
import {SourceCredit,VerseCard} from "../../../components/verse-lens";
import "../../fieldwork.css";
import "./compare.css";

export const metadata={title:"Compare Quranic words · Dalālah",robots:{index:false}};
type Params=Record<string,string|string[]|undefined>;

export default async function Compare({searchParams}:{searchParams:Promise<Params>}){
  const params=await searchParams;
  const root:Family=params.root==="purity"?"purity":"nafs";
  const note=families[root];
  const options=views[root];
  const view=options.find(([key])=>key===params.view)?.[0]??options[0][0];
  const q=typeof params.q==="string"?params.q.trim().slice(0,64):"";
  const data=getReadings();
  const all=data?scanFamily(data.index,root):[];
  const available=!!data&&data.index.rows.length===6236&&validFamily(all,root);
  const set=available?findInFamily(all,q):[];
  const hits=set.filter(h=>inView(h,view));
  const {current,pages,items,start}=pageOf(hits,typeof params.page==="string"?params.page:"1");
  const url=(filter:string,page=1,query=q)=>familyPath+"?"+new URLSearchParams({root,view:filter,...(query?{q:query}:{}),...(page>1?{page:String(page)}:{})})+"#matches";
  return <article className="fieldwork families">
    <nav className="fw-back" aria-label="Word navigation">
      <Link href="/dalalah/">← Dalālah</Link>
      <Link href={termPath(note.guide)}>Word study · {note.verse}</Link>
      <a href="#argument">Test the argument ↓</a>
    </nav>
    <nav className="cf-switch" aria-label="Word family">
      {(["nafs","purity"] as const).map(k=><Link href={familyPath+"?root="+k} key={k} aria-current={root===k?"page":undefined}>
        <bdi dir="rtl" lang="ar">{families[k].letters.split("").join(" ")}</bdi>
        <span>{families[k].name}<small>{families[k].verse}</small></span>
      </Link>)}
    </nav>
    <header>
      <p className="fw-label">Compare Quranic words · {note.verse}</p>
      <h1>{note.question}</h1><p>{note.first}</p>
    </header>
    {!available?<p role="status">This edition could not be matched to the reviewed positions and totals. Word results and the related argument are withheld.</p>:<>
      <section id="matches" aria-label="Occurrences">
        <nav className="cf-views" aria-label="Filter by form">{options.map(([key,label])=>
          <Link key={key} prefetch={false} href={url(key)} aria-current={view===key?"page":undefined}>
            {label} <b>{set.filter(h=>inView(h,key)).length}</b>
          </Link>)}</nav>
        <form className="cf-search" action={familyPath+"#matches"} role="search" key={root+q}>
          <input type="hidden" name="root" value={root}/><input type="hidden" name="view" value="all"/>
          <label htmlFor="cf-q">Search this whole family</label>
          <input dir="auto" id="cf-q" type="search" name="q" defaultValue={q} maxLength={64} placeholder={root==="nafs"?"أنفسنا or 24:61":"تطهير or 33:33"}/>
          <button>Search</button>
        </form>
        <div className="cf-stats">
          <span>{hits.length?<>Showing {start+1}–{start+items.length} of </>:null}{hits.length} {hits.length===1?"occurrence":"occurrences"}{q&&<> for “<bdi>{q}</bdi>”</>}</span>
          {q&&<Link href={url(view,1,"")}>Clear search</Link>}
        </div>
        {!items.length&&<p>Try the whole root, a shorter Arabic spelling or a chapter and verse number.</p>}
        <div className="cf-results">{items.map(h=>{
          const loc=h.row.ref+":"+h.position;
          return <section key={loc} data-location={loc}>
            <header><span>Quran {h.row.ref} · Word {h.position}</span>
              <bdi dir="rtl" lang="ar" translate="no">{h.form}</bdi></header>
            {note.examples[loc]&&<p>{note.examples[loc]}</p>}
            <details><summary>Read the full verse</summary><VerseCard row={h.row}/></details>
            <a href={"https://corpus.quran.com/wordbyword.jsp?chapter="+h.row.surah+"&verse="+h.row.ayah}>Compare grammar ↗</a>
            {note.examples[loc]&&<a href={"https://corpus.quran.com/wordmorphology.jsp?location=("+loc+")"}>Word {h.position} ↗</a>}
          </section>;
        })}</div>
        {pages>1&&<nav className="fw-back cf-pages" aria-label="Pages">
          {current>1&&<Link href={url(view,current-1)}>← Previous</Link>}
          <span>Page {current} of {pages}</span>
          {current<pages&&<Link href={url(view,current+1)}>Next →</Link>}
        </nav>}
        <details className="fw-fold"><summary>How to read the counts</summary>
          <p>Each number counts word positions, so a verse can appear twice. The filters overlap. Search accepts an Arabic fragment or a chapter, verse or word reference such as {note.verse}:{root==="nafs"?"17":"25"}. It ignores vowel marks and normalizes alif for lookup.</p>
          <p>{root==="nafs"?"The 295 nafs nouns include the plural with “our” or “your” attached. Other forms are the verb in 81:18 and two words in 83:26.":"The 33:33 pair includes one of the nine Form II verbs and the single verbal noun. Other forms include the adjective in 25:48 and participles."}</p>
          <p>These are two hand-checked families. The reader scans its own edition using spelling rules and selected positions. Totals and focal words are checked against the Quranic Arabic Corpus. Matching totals do not independently verify the grammar of every occurrence.</p>
          <a href={rootPath(note.letters)}>Quranic Arabic Corpus · root dictionary ↗</a>
        </details>
      </section>
      <section id="argument">
        <p className="fw-label">From grammar to interpretation</p>
        <h2>How far does the evidence go?</h2>
        {note.notes.map(s=><p key={s}>{s}</p>)}
        <div className="cf-cases">
          <section><h3>The Twelver reading</h3><p>{note.support}</p></section>
          <section><h3>The challenge</h3><p>{note.challenge}</p></section>
        </div>
        <h3>What could change the conclusion?</h3><p>{note.test}</p>
        <details className="fw-fold"><summary>Commentaries and reports · {note.sources.length} references</summary>
          {note.sources.map(([label,href])=><a key={href} href={href}>{label} ↗</a>)}
        </details>
        <nav className="fw-back">
          <Link href={"/mizan/"+note.study+"/"}>Mīzān · {note.verse}</Link>
          {root==="purity"?<Link href="/turath/dossiers/purification/#chains">Compare the chains</Link>:<Link href="/turath/stories/mubahilah/">The encounter at Mubāhalah</Link>}
          <a href="#matches">Back to the words ↑</a>
        </nav>
        <p className="fw-muted">Original AI analysis and self-review · OpenAI Codex · 27 December 2026. Independent scholarly review pending. This word comparison leaves the assessment unchanged.</p>
      </section>
    </>}
    <SourceCredit/>
  </article>;
}
