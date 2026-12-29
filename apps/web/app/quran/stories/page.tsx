import Link from "next/link";
import {Landscape} from "../../../components/landscape";
import {storyCategory} from "../../../lib/quran-stories";
import {StoryIndex} from "./story-index";
import "./stories.css";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:Props){
  return {
    title:"Quran story index · Prophets, women and parables",
    description:"Find Quran stories by name, topic or verse. Read the passages in Arabic and English, compare commentary and follow the evidence for each account.",
    alternates:{canonical:"/quran/stories/"},
    ...(Object.keys(await searchParams).length?{robots:{index:false,follow:true}}:{})
  };
}

export default async function Stories({searchParams}:Props){
  const {q,category}=await searchParams;
  const term=typeof q==="string"?q.slice(0,100):"";
  const group=storyCategory(category);
  return <div className="qs">
    <header className="qs-cover">
      <Landscape scene="valley"/>
      <div className="qs-inner">
        <nav className="qs-nav" aria-label="Reading collections">
          <Link href="/quran/">← Quran</Link>
          <Link href="/timeline/">Timeline</Link>
          <Link href="/calendar/">Calendar</Link>
          <Link href="/turath/stories/">Living history</Link>
        </nav>
        <h1>Quran story index <bdi lang="ar" dir="rtl">قصص القرآن</bdi></h1>
        <p>Find a person, an episode or a verse. Follow the story through the Quran, then compare how it has been read.</p>
      </div>
      <small>Artistic interpretation</small>
    </header>
    <div className="qs-inner">
      <StoryIndex key={JSON.stringify([term,group])} initial={term} group={group}/>
      <footer className="qs-foot">
        <h2>How to use these readings</h2>
        <p>The index includes stories, brief mentions and images. The order is for reading. Early prophetic narratives are undated here. A link to an observance leads to a commemoration, which may be much later than the event.</p>
        <p>AI reading guides · Twelver Shia perspective · <Link href="/methodology/">Methodology</Link></p>
      </footer>
    </div>
  </div>;
}
