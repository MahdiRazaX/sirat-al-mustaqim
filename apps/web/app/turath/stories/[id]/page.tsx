import {PassageComparison} from "../../../../components/passage-comparison";
import {closeReadings} from "../../../../lib/edition-matches";
import Image from "next/image";
import {karbalaArt} from "../../../../lib/collection-index";
import {book,chapterPath} from "../../../../lib/book";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createHash } from "node:crypto";
import { Landscape } from "../../../../components/landscape";
import { people } from "../../../../lib/history";
import { versePath } from "../../../../lib/quran-reference";
import { stories, storyEdition, storySources } from "../../../../lib/stories";
import { topics } from "../../../../lib/topics";
import { Chapters } from "../chapters";
import "../stories.css";

type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>stories.map(({id})=>({id}));
async function lookup({params}:Props){
  const {id}=await params;
  return stories.find(s=>s.id===id)??notFound();
}
export async function generateMetadata(props:Props){
  const story=await lookup(props);
  return {title:story.title+" · Living history",description:story.description,
    alternates:{canonical:"/turath/stories/"+story.id+"/"}};
}
function verseLink(verse:string){
  const [surah,ayah]=verse.split(":").map(Number);
  return versePath(surah,ayah);
}

export default async function Page(props:Props){
  const story=await lookup(props);
  const journey=story.id==="karbala";
  const menu=story.chapters.map(({title,entries})=>({title,entries:entries.map(({id,title})=>({id,title}))}));
  const passages=story.chapters.flatMap(c=>c.entries);
  const citations=[...new Set(passages.flatMap(p=>p.sources))];
  const comparisons=journey?passages.flatMap(p=>closeReadings.karbala[p.id]?[closeReadings.karbala[p.id]]:[]):[];
  const revision=createHash("sha256").update(JSON.stringify([storyEdition,story,citations.map(id=>storySources[id]),...comparisons])).digest("hex");
  return <article className="chronicle">
    <header className={"chronicle-land "+story.scene}>
      <Landscape scene={story.scene}/>
      <div className="chronicle-limit">
        <div className="chronicle-copy">
          <nav aria-label="Story collection" className="chronicle-kicker">
            <Link href="/turath/stories/">Turath</Link><span>/</span>{story.place}<span>/</span>
            <Link href={verseLink(story.verse)}>Quran {story.verse}</Link>
          </nav>
          <h1>{story.title} <span dir="rtl" lang="ar">{story.arabic}</span></h1>
          {journey&&<p className="chronicle-kicker">The Illustrated Journey · {passages.length} episodes</p>}
          <p>{story.description}</p>
          <a className="chronicle-action" href={"#"+passages[0].id}>Read the story <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <span className="chronicle-caption">Artistic interpretation</span>
    </header>
    <section className="chronicle-menu" id="contents" tabIndex={-1} aria-labelledby="story-guide">
      <div className="chronicle-limit">
        <div className="chronicle-heading"><h2 id="story-guide">Explore the story</h2>
          <Link href={"/contribute/?study="+story.study}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
              <path d="M12 16V3m-6 6 6-6 6 6M3 15v5h18v-5"/>
            </svg>Contribute
          </Link>
        </div>
        <Chapters chapters={menu}/>
      </div>
    </section>
    <div className="chronicle-limit">
      <div className="chronicle-note">
        <span>Original AI analysis · Twelver Shia perspective · <a href="#edition">{citations.length} references</a></span>
        <p>{story.caution}</p>
        {journey&&<p aria-label="Karbala comparison coverage">{comparisons.length} of {passages.length} episodes have dedicated passage comparisons. Original AI analysis, not scholarly authentication.</p>}
        {journey&&<p>Symbolic AI illustrations accompany the account. They do not establish the appearance of any person or place. <Link href="/book/">Explore the three collections →</Link></p>}
        <nav aria-label="People in this account">
          {story.people.map(id=><Link key={id} href={"/people/"+id+"/"}>{people.find(p=>p.id===id)?.short}</Link>)}
        </nav>
      </div>
      <div className="chronicle-text">
        {story.chapters.map(({title,entries},chapter)=>
          <section key={title} aria-label={title}>
            {entries.map((passage,index)=>{
              const art=journey?karbalaArt[passage.id]:undefined;
              const study=topics.find(t=>t.id===passage.study);
              return <section key={passage.id} id={passage.id} className="chronicle-passage" tabIndex={-1}>
                <div className="chronicle-stage">
                  <div className="chronicle-kicker">{title} · {chapter+1} / {story.chapters.length}</div>
                  <a href="#contents">Contents ↑</a>
                </div>
                {art&&<figure className="chronicle-plate"><Image src={"/folio/"+art[0]+".webp"} width={756} height={329} alt={art[1]} unoptimized/>
                 <figcaption>Artistic interpretation</figcaption></figure>}
                {index===0?<h2>{passage.title}</h2>:<h3>{passage.title}</h3>}
                <p>{passage.narrative}</p>
                <aside><span className="chronicle-kicker">Reading the evidence</span><p>{passage.reading}</p></aside>
                {journey&&<PassageComparison collection="karbala" id={passage.id}/>}
                <details>
                  <summary>Check the sources ({passage.sources.length})</summary>
                  <ul>{passage.sources.map(key=>{
                    const s=storySources[key];
                    return <li key={key}>
                      <a href={s.url}>{s.title} · {s.locator} <span aria-hidden="true">↗</span></a>
                      <span>{s.tradition} · {s.edition}{s.edition==="Thaqalayn"&&<> · <Link prefetch={false}
                        href={"/turath/library/?q="+encodeURIComponent(s.locator)}>Arabic, English and related studies</Link></>}</span>
                    </li>;
                  })}</ul>
                </details>
                <nav className="chronicle-related" aria-label={"Related reading for "+passage.title}>
                  <Link href={verseLink(passage.verse)}>Quran {passage.verse}</Link>
                  {art&&book.filter(c=>art[2].includes(c.id)).map(c=><Link key={c.id} prefetch={false} href={chapterPath(c)}>Book · {c.title} →</Link>)}
                  {study&&<Link prefetch={false} href={"/mizan/"+study.id+"/"}>Mizan · {study.name}</Link>}
                </nav>
              </section>;
            })}
          </section>)}
      </div>
      <footer className="chronicle-edition" id="edition" tabIndex={-1}>
        <h2>About this reading</h2>
        <p>Original research and self-review by OpenAI Codex · <time dateTime={storyEdition}>27 December 2026</time>. No independent scholarly endorsement is claimed.</p>
        <p>These passages summarise selected accounts. The references identify editions and locations. Similar reports can share a narrator or a written source. Any grades belong to the critics named in the text. The landscape is an original illustration of an imagined setting.</p>
        <details><summary>Edition record · {citations.length} references</summary>
          <p>Revision SHA-256</p><code>{revision}</code>
          <ol>{citations.map(key=>{
            const s=storySources[key];
            return <li key={key}><a href={s.url}>{s.title} · {s.locator}</a></li>;
          })}</ol>
        </details>
        <nav className="chronicle-related" aria-label="Explore other stories">
          <a href="#contents">Contents ↑</a>
          {stories.filter(s=>s.id!==story.id).map(s=><Link key={s.id} href={"/turath/stories/"+s.id+"/"}>{s.title} →</Link>)}
          {story.id==="karbala"&&<Link href="/timeline/#event-9">Timeline · 680 CE</Link>}
          <Link href="/turath/stories/">All stories →</Link>
        </nav>
      </footer>
    </div>
  </article>;
}
