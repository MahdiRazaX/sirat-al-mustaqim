import {journeys} from "../lib/journeys";
import {editionDate} from "../lib/edition-date";
import {publishedStudies,totals} from "../lib/study-projection";
import {debateFor} from "../lib/debates";
import {CollectionCount} from "../components/collection-count";
import Link from "next/link";
import {connection} from "next/server";
import {Suspense} from "react";
import {VerseJump} from "../components/verse-jump";
import {ContinueReading} from "../components/reading";
import {Icon} from "../components/icon";
import {topics} from "../lib/topics";
import {publicResearch,released} from "../lib/public-reader";

export const metadata={alternates:{canonical:"/"}};

const collections=[
  ["book","Quran","114 surahs in Arabic and English","/quran/","القرآن"],
  ["scale","Debates","100 studies across seven areas","/mizan/","الميزان"],
  ["books","Sources","Sunni and Twelver Shia texts","/turath/#archive","التراث"],
  ["timeline","Timeline","Events and biographies","/timeline/","التاريخ"]
] as const;

async function Recent(){
  if(!released)return null;
  // Read the same validated feed as the debate pages, outside the static page cache.
  await connection();
  const data=await publicResearch();
  const {editions,feedAvailable}=data;
  if(!feedAvailable)return null;
  const studies=publishedStudies(data);
  const active=new Set(studies.filter(s=>debateFor(s)).map(s=>s.id));
  const recent=editions.slice().sort((a,b)=>Date.parse(b.issued)-Date.parse(a.issued)).slice(0,4);
  return <section className="latest">
    <div className="row-title"><h2>Latest research</h2><Link href="/mizan/">All studies →</Link></div>
    <CollectionCount count={totals(studies)}/>
    {recent.map(r=><Link key={r.id} prefetch={false} href={"/mizan/"+r.id+"/"}>
      <span>{topics.find(t=>t.id===r.id)?.name??r.question}{!active.has(r.id)&&<small>Pending reassessment</small>}</span>
      <time dateTime={r.issued}>{editionDate(r.issued)}</time>
    </Link>)}
  </section>;
}

export default function Home(){
  return <>
    <section className="welcome">
      <svg className="home-pattern" width="100%" height="100%" aria-hidden="true">
        <defs><pattern id="geometry" width="100" height="100" patternUnits="userSpaceOnUse">
          <path fill="none" stroke="currentColor" strokeWidth=".85" d="M0 0H29.29L100 70.71V100H70.71L0 29.29Z M100 0H70.71L0 70.71V100H29.29L100 29.29Z M0 50 50 0 100 50 50 100Z M14.64 14.64H85.36V85.36H14.64Z"/>
        </pattern></defs>
        <rect width="100%" height="100%" fill="url(#geometry)"/>
      </svg>
      <div className="page-container welcome-inner">
        <div className="welcome-text"><h1>Ṣirāṭ al-Mustaqīm</h1><p lang="ar" dir="rtl">الصراط المستقيم</p>
          <p>“Guide us to the Straight Path.” <Link href="/quran/?ref=1:6">Al-Fātiḥah · 1:6</Link></p>
        </div>
        <div className="home-find"><VerseJump id="home-search" label="Find a surah, verse or topic" topics/>
          <div><Link href="/quran/?ref=2:255">Ayat al-Kursi</Link><Link href="/mizan/ghadir-khumm/">Ghadir Khumm</Link><Link href="/turath/hadith/">Hadith</Link></div>
        </div>
      </div>
    </section>
    <div className="page-container landing">
      <div className="landing-grid">
        <div className="home-lead">
          <ContinueReading start/>
          <section className="spotlight">
            <div className="gold-label"><Icon name="scale"/> Mizan · Featured debate</div>
            <h2>Who was to lead after the Prophet?</h2>
            <p>Did the Prophet appoint Imam ʿAlī as the next ruler or leave the choice to the community?</p>
            <Link className="main-action" href="/mizan/prophetic-choice/">See the verdict <Icon name="arrow"/></Link>
          </section>
          <Link className="research-bridge" href="/appointment/">Who chooses the caliph? · Quran and hadith →</Link>
          <details className="project-note">
            <summary>AI analysis · Twelver Shia perspective</summary>
            <p>The same five criteria apply to both arguments. AI wrote and checked the assessments. Independent scholarly review is pending. <Link href="/methodology/">How we decide</Link></p>
          </details>
        </div>
        <nav aria-label="Explore the collection" className="home-library">
          {collections.map(([icon,title,subtitle,href,arabic])=>
            <Link key={title} href={href} prefetch={false}><Icon name={icon}/><span>{title}<small>{subtitle}</small></span><span lang="ar" dir="rtl">{arabic}</span></Link>)}
        </nav>
      </div>
      <section className="home-journeys">
        <div className="row-title"><h2>Reading journeys</h2><Link href="/journeys/">View all →</Link></div>
        <div>{journeys.map((j,i)=><Link prefetch={false} key={j.id} href={"/journeys/#"+j.id}>
          <small>0{i+1} · {j.steps.length} readings</small><span>{j.title} <span aria-hidden="true">→</span></span>
        </Link>)}</div>
      </section>
      <div className="discover">
        <Suspense fallback={null}><Recent/></Suspense>
        <section><div className="row-title"><h2>Core debates</h2><Link href="/mizan/verdicts/">All 16 debates →</Link></div>
          {["wilayah","purification","thaqalayn","fadak"].map(id=><Link key={id} href={"/mizan/"+id+"/"} prefetch={false}>{topics.find(t=>t.id===id)?.name}<Icon name="arrow"/></Link>)}
        </section>
      </div>
    </div>
  </>;
}
