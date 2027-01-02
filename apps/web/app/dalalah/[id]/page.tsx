import {verseLinks} from "../../../lib/collection-index";
import {chaptersByVerse,chapterPath} from "../../../lib/book";
import {familyOf,familyPath} from "../../../lib/word-families";
import Link from "next/link";
import {notFound} from "next/navigation";
import {getReadings} from "../../../lib/reading-index";
import {notesById,mainWords,concordance,rootPath,grammarPath,termPath,relatedTo,versePath,primaryFor,extendedFor} from "../../../lib/words";
import {scopeWordGuides} from "../../../lib/scope-word-guides";
import {guides,type Guide} from "../../../lib/word-guides";
import {notesByVerse} from "../../../lib/verse-evidence";
import {topics} from "../../../lib/topics";
import {BookmarkButton} from "../../../components/bookmarks";
import {Commentaries,QuranLink} from "../../../components/explore-entry";
import {SourceCredit,VerseCard} from "../../../components/verse-lens";
import "../../fieldwork.css";

type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return [...notesById.keys()].map(id=>({id}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props){
  const {id}=await params;
  const note=notesById.get(id);
  if(!note)notFound();
  return {title:note.gloss+" · "+note.verse+" · Dalālah",alternates:{canonical:termPath(id)}};
}
function Witness({title,entry}:{title:string;entry:Guide["sunni"]}){
  return <section>
    <h3>{title}</h3><p>{entry.text}</p>
    {entry.sources.map(([label,href])=><a key={href} href={href}>{label} ↗</a>)}
  </section>;
}
export default async function WordPage({params}:Props){
  const {id}=await params;
  const note=notesById.get(id);
  if(!note)notFound();
  const {verse,gloss,root,form}=note;
  const extended=extendedFor(id);
  const guide=guides[id],entry=mainWords.find(w=>w[0]===id);
  const links=relatedTo(id);
  const related=topics.filter(t=>links.includes(t.id)).sort((a,b)=>links.indexOf(a.id)-links.indexOf(b.id));
  const siblings=primaryFor(verse).filter(([key])=>key!==id);
  // When a pinned note receives its own guide, keep the former extended
  // guide reachable in both directions instead of dropping that route.
  const formerTargets:Record<string,string>={"context-20-30":"manzilah","context-20-32":"manzilah","context-4-7":"fadak"};
  const formerGuide=(key:string)=>formerTargets[key]??notesById.get(key)?.deep;
  const former=formerGuide(id);
  const previousGuides=extended===id?[...new Set([
    ...(former&&former!==id&&guides[former]?[former]:[]),
    ...Array.from(notesById.keys()).filter(key=>key!==id&&formerGuide(key)===id&&extendedFor(key)===key&&guides[key])
  ])].filter(key=>!siblings.some(([sibling])=>sibling===key)):[];
  const data=getReadings(),row=data?.index.byRef.get(verse);
  const hits=data&&concordance(data.index,note);
  const title=guide?.heading??topics.find(t=>t.id===id)?.name??gloss;
  const reading=related[0];
  const narrative=id==="mubahilah";
  const family=familyOf(id);
  return <article className="fieldwork dl-page dl-article">
    <nav className="fw-back" aria-label="Word navigation">
      <Link href="/dalalah/">← Dalālah</Link><QuranLink verse={verse}/>
      <BookmarkButton href={termPath(id)} label={"Dalālah · "+gloss+" · "+verse}/>
    </nav>
    <header className="dl-focus">
      <div><p className="fw-label">{guide?"Extended word study":"Language note"} · {verse}</p><h1>{title}</h1></div>
      <div className="dl-inscription"><bdi dir="rtl" lang="ar">{form}</bdi>
        <span>{entry&&<i>{entry[1]} · </i>}{gloss}</span>
      </div>
    </header>
    <nav className="dl-way" aria-label="On this page"><a href="#form">Word</a><a href="#uses">Quran</a>
      <a href="#readings">Readings</a><a href="#weigh">Mizan</a></nav>
    <div className="dl-body">
      <div>
        <section id="form">
          <p className="fw-label">Editorial analysis · Root letters</p>
          <bdi className="dl-root" lang="ar" dir="rtl">{[...root].join("  ")}</bdi>
          <p>{note.grammar}</p>
          {narrative&&<dl className="dl-segments">
            {[["وَ","wa","and"],["أَنْفُسَ","anfusa","selves · object of the call"],["نَا","nā","our"]].map(([ar,en,gloss])=>
              <div key={ar}><dt><bdi lang="ar" dir="rtl">{ar}</bdi> <i>{en}</i></dt><dd>{gloss}</dd></div>)}
          </dl>}
          {guide&&<p>{guide.count}</p>}
          {family&&<div className="dl-links"><Link href={familyPath+"?root="+family}>
            {family==="nafs"?"Compare “ourselves” across the Quran":"Compare the verb and noun of purification"} →
          </Link></div>}
          <nav className="dl-links" aria-label="Language sources">
            <a href={grammarPath(verse)}>Grammar of {verse} ↗</a>
            <a href={rootPath(root)}>Root concordance ↗</a>
            {guide&&<a href={"https://arabiclexicon.hawramani.com/"+encodeURIComponent(root)+"/"}>Classical dictionaries ↗</a>}
          </nav>
        </section>
        <section id="uses">
          <h2>In the Quran</h2>
          {row&&<details className="dl-fold"><summary>Read {verse} in Arabic and English</summary>
            <VerseCard row={row}/></details>}
          {hits?<details className="dl-fold">
            <summary>Same written form · {hits.total} {hits.total===1?"occurrence":"occurrences"} in {hits.matches.length} {hits.matches.length===1?"verse":"verses"}</summary>
            <p>Indexed as <bdi dir="rtl" lang="ar">{hits.form}</bdi> at {verse}, position {hits.pos+1}. Marks and alif variants are normalized for lookup. Attached particles remain. Each link shows the verse and the starting word position.</p>
            <div className="dl-positions">{hits.matches.map(m=><Link key={m.ref} href={versePath(m.ref)} prefetch={false}>{m.ref} · #{m.positions.join(", #")}</Link>)}</div>
          </details>:<p className="fw-muted">A confirmed written-form count is unavailable. <a href={grammarPath(verse)}>Check the passage ↗</a></p>}
          <p className="fw-muted">The Quranic Arabic Corpus groups grammatical forms by root. Our written-form count uses the spelling in the reader. Similar spelling can carry different meanings.</p>
          {guide?<div className="dl-context">{guide.context.map(([v,s,position])=><div key={v}>
            <Link href={versePath(v)} prefetch={false}>{v}</Link><p>{s}{position&&<> <a href={"https://corpus.quran.com/wordmorphology.jsp?location=("+v+":"+position+")"}>Grammar · word {position} ↗</a></>}
            {notesByVerse[v]&&<Link href={"/quran/"+v.replace(":","/")+"/#tafsir"} prefetch={false}>Compare tafsir · {v}</Link>}</p>
          </div>)}</div>:<div className="dl-links"><Link href={versePath(verse)}>Study {verse}</Link><Link href={versePath(note.parallel)}>Compare {note.parallel}</Link></div>}
        </section>
        <section id="readings">
          <h2>{guide?"Reading the evidence":"What the wording adds"}</h2>
          {guide?<div className="dl-witnesses"><Witness title="Twelver Shia" entry={guide.shia}/><Witness title="Sunni" entry={guide.sunni}/></div>:<p>{note.reading}</p>}
          <details className="dl-fold"><summary>Commentaries on {verse}</summary><Commentaries verse={verse}/></details>
          {guide?.further&&<details className="dl-fold"><summary>Further sources and challenges</summary>
            {guide.further.map(([name,url])=><a key={url} href={url}>{name} ↗</a>)}</details>}
        </section>
        <section id="weigh" className="dl-weigh">
          <p className="fw-label">AI analysis · Dalālah</p>
          <h2>{guide?"How much can the word establish?":"Test it in Mizan"}</h2>
          {guide?<><p>{guide.inference}</p><h3>Strongest challenge</h3><p>{guide.challenge}</p>
            <h3>What could change the reading?</h3><p>{guide.test}</p></>:<p>Compare the evidence from both traditions and test the argument against its strongest objection. The language note is separate from the current finding.</p>}
          {reading&&<Link href={"/mizan/"+reading.id+"/"}>Open Mizan · {reading.name} →</Link>}
        </section>
      </div>
      <aside aria-label="Connected studies">
        <h2>Follow the question</h2>
        {related.map(t=><Link key={t.id} prefetch={false} href={"/mizan/"+t.id+"/"}>{t.name} · {t.verse}</Link>)}
        {narrative&&<Link href="/turath/stories/mubahilah/">The encounter at Mubāhalah</Link>}
        {reading&&<Link href={"/turath/#"+reading.id+"-sources"}>Sources in Turath</Link>}
        {extended&&extended!==id&&<Link href={termPath(extended)}>Extended study · {notesById.get(extended)?.gloss}</Link>}
        {siblings.filter(([key])=>key!==extended).map(([key,name])=><Link key={key} href={termPath(key)}>{name} · {verse}</Link>)}
        {previousGuides.map(key=><Link key={key} href={termPath(key)}>Compare extended study · {notesById.get(key)?.gloss}</Link>)}
        {chaptersByVerse.get(verse)?.map(c=><Link key={c.id} href={chapterPath(c)} prefetch={false}>Book · {c.title}</Link>)}
        {verseLinks.get(verse)?.filter(l=>l.href.startsWith("/book/imams/")).map(l=><Link key={l.href} href={l.href} prefetch={false}>{l.label}</Link>)}
        <Link href="/dalalah/">All word studies →</Link>
      </aside>
    </div>
    <p className="fw-muted">OpenAI Codex · Original AI analysis and self-review · {Object.hasOwn(scopeWordGuides,id)?"1 January 2027 · Language notes v6":["context-4-135","context-5-8","context-20-109","context-42-11","ayat-al-kursi","context-5-99"].includes(id)?"31 December 2026 · Language notes v5":["kufa-letters","siffin-responsibility","selective-return","companions-choice"].includes(id)?"31 December 2026 · Language notes v4":["fadak","context-19-6","manzilah","twelve-successors"].includes(id)?"31 December 2026 · Language notes v3":["religion-promise","context-16-44","context-21-73","context-32-24"].includes(id)?"30 December 2026 · Language notes v2":"27 December 2026 · Language notes v1"}. Independent review pending. Glosses are study aids. The Arabic witness and the Mizan edition remain separate.</p>
    <SourceCredit/>
  </article>;
}
