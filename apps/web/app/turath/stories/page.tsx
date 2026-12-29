import Link from "next/link";
import { Landscape } from "../../../components/landscape";
import { stories } from "../../../lib/stories";
import "./stories.css";

export const metadata={
  title:"Living history · The Prophet and the Ahlul Bayt",
  description:"Read illustrated accounts of Mubāhalah, the maqtal of Karbala and episodes from the Prophet’s life with linked Twelver Shia and Sunni sources.",
  alternates:{canonical:"/turath/stories/"}
};

export default function Stories(){
  return <div className="chronicle">
    <header className="chronicle-land oasis">
      <Landscape scene="oasis"/>
      <div className="chronicle-limit">
        <div className="chronicle-copy">
          <nav aria-label="Turath collections" className="chronicle-kicker">
            <Link href="/turath/">Turath</Link><span>/</span><Link href="/timeline/">Timeline</Link><span>/</span><Link href="/quran/stories/">Quran stories</Link>
          </nav>
          <h1>Living history</h1>
          <p>Follow the Prophet and his Household through the accounts of those who remembered them.</p>
          <Link className="chronicle-action" href="/turath/stories/mubahilah/">Begin with Mubāhalah <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <span className="chronicle-caption">Artistic interpretation</span>
    </header>
    <div className="chronicle-limit">
      {stories.map(story=><section key={story.id} className="chronicle-volume">
        <div>
          <div className="chronicle-kicker">{story.place} · {story.chapters.flatMap(c=>c.entries).length} passages</div>
          <h2><Link href={"/turath/stories/"+story.id+"/"}>{story.title} <span dir="rtl" lang="ar">{story.arabic}</span></Link></h2>
          <p>{story.description}</p>
        </div>
        <nav aria-label={story.title+" chapters"}>
          {story.chapters.map(c=>
            <Link key={c.title} href={"/turath/stories/"+story.id+"/#"+c.entries[0].id}>{c.title} <span aria-hidden="true">↗</span></Link>
          )}
        </nav>
      </section>)}
      <footer className="chronicle-note">
        <p>Original AI analysis · OpenAI Codex · Twelver Shia perspective. Each passage links to the accounts it discusses.</p>
        <nav aria-label="More from Turath">
          <Link href="/turath/history/">Compare historical accounts</Link>
          <Link href="/turath/readings/">Books and passages</Link>
          <Link href="/turath/hadith/">Hadith library</Link>
        </nav>
      </footer>
    </div>
  </div>;
}
