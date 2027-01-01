import Link from "next/link";
import {notFound} from "next/navigation";
import {passagePath,quranStories,storyForId,storyGroups,storyPath} from "../../../../lib/quran-stories";
import {notesByVerse} from "../../../../lib/verse-evidence";
import {surveyAudits} from "../../../../lib/book-survey-audits";
import {chapters} from "../../../../lib/chapters";
import {observances} from "../../../../lib/observances";
import {occasionLink} from "../../../../lib/calendar";
import {occasionReading} from "../../../../lib/calendar-context";
import "../stories.css";

type Props={params:Promise<{id:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>quranStories.map(({id})=>({id}));
async function read({params}:Props){
  return storyForId((await params).id)??notFound();
}
export async function generateMetadata(props:Props){
  const s=await read(props);
  return {title:s.title+" · "+s.subtitle,description:s.question,alternates:{canonical:storyPath(s.id)}};
}

export default async function Story(props:Props){
  const s=await read(props);
  const focus=passagePath(s.focus);
  const audit=Object.values(surveyAudits).find(a=>a.guide===s.id);
  const commemorations=observances.filter(o=>occasionReading(o.id).links.some(l=>l.href===storyPath(s.id)));
  const group=storyGroups.find(([key])=>key===s.categories[0])!;
  return <article className="qs">
    <div className="qs-inner">
      <nav className="qs-nav" aria-label="Story navigation">
        <Link href="/quran/stories/">← Quran story index</Link>
        <Link href={"/quran/stories/?category="+group[0]}>{group[1]}</Link>
        <Link href="/timeline/">Timeline</Link>
        <Link href="/calendar/">Calendar</Link>
      </nav>
      <header className="qs-heading">
        <p>{s.subtitle}</p>
        <h1>{s.title} <bdi lang="ar" dir="rtl">{s.arabic}</bdi></h1>
        <p className="qs-question">{s.question}</p>
        <nav aria-label="Study the central verse">
          <Link prefetch={false} className="qs-cta" href={focus}>Read Quran {s.focus} →</Link>
          <Link prefetch={false} href={focus+"#tafsir"}>{notesByVerse[s.focus]?"Compare the focal verse":"Open verse evidence and source leads"}</Link>
          <Link prefetch={false} href={focus+"#words"}>Study the words</Link>
        </nav>
      </header>
      <div className="qs-reading">
        <section aria-labelledby="qs-passages">
          <h2 id="qs-passages">Follow the passages</h2>
          <p className="qs-credit">AI reading guide · Summaries with links to the Arabic and English editions.</p>
          <ol className="qs-sequence">
            {s.passages.map((part,i)=>{
              const [chapter,verse]=part.ref.split(":").map(Number);
              const start=chapter+"-"+verse;
              return <li key={part.ref} id={"passage-"+start}>
                <span className="qs-step" aria-hidden="true">{i+1}</span>
                <h3>{part.heading}</h3>
                <p>{part.text}</p>
                <div className="qs-passagelinks">
                  <Link prefetch={false} href={"/quran/"+chapter+"/#verse-"+start}>
                    {chapters[chapter-1].name} {part.label} →
                  </Link>
                  <Link prefetch={false} href={passagePath(part.ref)+"#tafsir"}>Tafsir on {part.ref}</Link>
                </div>
              </li>;
            })}
          </ol>
        </section>
        <aside className="qs-aside" aria-label="Connected readings">
          {s.links.length>0&&<section><h2>Sources and studies</h2>
            {s.links.map(([title,href])=>href.startsWith("https://")?<a key={href} href={href}>{title} ↗</a>:
              <Link prefetch={false} href={href} key={href}>{title} →</Link>)}
          </section>}
          <section><h2>Related stories</h2>
            {s.related.map(id=>{
              const related=storyForId(id)!;
              return <Link prefetch={false} href={storyPath(id)} key={id}>{related.title} · {related.subtitle} →</Link>;
            })}
          </section>
          <section><h2>History and memory</h2>
            {commemorations.length>0&&<details className="qs-dates">
              <summary>Related occasions ({commemorations.length})</summary>
              <p>These are reading suggestions. A link does not date the passage.</p>
              {commemorations.map(o=><Link prefetch={false} href={occasionLink(o.id)} key={o.id}>{o.rule} · {o.title} →</Link>)}
            </details>}
            <Link href="/timeline/">Historical timeline →</Link>
            <Link href="/timeline/household/">The Prophet and his household →</Link>
            <Link href="/turath/stories/">Living history →</Link>
          </section>
        </aside>
      </div>
      <footer className="qs-foot">
        <h2>About this reading</h2>
        <p>The verse links open the Tanzil Uthmani text v1.1 with Talal Itani’s ClearQuran, Allah Edition. Reports and interpretations require separate assessment. A date of commemoration does not establish when an event occurred.</p>
        <p>Twelver Shia perspective · AI reading guide v1 · {audit?.checked??"28 December 2026"} · <Link href="/methodology/">Methodology</Link> · <Link href="/licenses/">Edition credits</Link></p>
      </footer>
    </div>
  </article>;
}
