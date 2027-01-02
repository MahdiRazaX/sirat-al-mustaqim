import {EraNavigation} from "./era-navigation";
import {forTimeline} from "../../lib/calendar-context";
import {CalendarLinks} from "../../components/prophet-connections";
import Link from "next/link";
import {events,people,timelineSubjects} from "../../lib/history";
import {topics} from "../../lib/topics";
import {eventCitations} from "../../lib/historical-accounts";
import {HistoricalLinks} from "../../components/historical-links";

export const metadata={
  title:"Early Islamic history · 622–680 CE",
  description:"Follow twelve events from the migration to Medina through Karbala and compare the people and sources connected to them.",
  alternates:{canonical:"/timeline/"}
};

export default function Timeline(){
 return <div className="page-container library-page timeline">
  <EraNavigation current="history"/>
  <p className="section-kicker">Turath · 622–680 CE</p><h1>Early Islamic history</h1>
  <p>Follow twelve events and the lives connected to them. The dates link to historical references. The related debates explore questions of meaning and authority.</p>
  <nav className="cross-time" aria-label="Other timelines"><Link href="/prophets/">Lives of the Prophets →</Link><Link href="/calendar/">Islamic calendar →</Link></nav>
  <Link className="history-entry" href="/research/?view=explore">Follow one person through the timeline →</Link>
  <Link className="history-entry" href="/turath/history/">Compare all twelve events in Sunni and Twelver Shia sources →</Link>
  <Link className="history-entry" href="/timeline/household/">Follow the Prophet and his household · Fourteen lives →</Link>
  <h2>Biographies</h2>
  <Link className="history-entry" href="/people/">Find a person by name in Arabic or English →</Link>
  <nav className="study-links" aria-label="Biographies">{people.map(p=><Link key={p.id} href={"/people/"+p.id+"/"}>{p.short}</Link>)}</nav>
  <p className="credit">One correction concerns 644. The general Iranica chronology names Hormozān as ʿUmar’s attacker. The two specialist biographies linked at <a href="#event-4">the 644 entry</a> distinguish the attacker from the man accused afterwards.</p>
  {events.map(([year,title,text,ids,study,anchor,account])=>{
    const subjects=timelineSubjects[anchor]??ids.map(id=>({id,label:people.find(p=>p.id===id)?.short??id,personId:id}));
    return <article key={anchor} className="library-report" id={anchor} tabIndex={-1}>
    <p className="eyebrow">{year} CE</p>
    <h2>{title}</h2><p>{text}</p>
    <p className="event-subjects"><strong>Named subjects:</strong>{" "}
      {subjects.map((subject,index)=><span key={subject.id}>{index>0?", ":""}{subject.personId?<Link href={"/people/"+subject.personId+"/"}>{subject.label}</Link>:subject.label}</span>)}
    </p>
    {account && <Link className="history-entry" href={"/turath/history/#"+account}>Compare the accounts →</Link>}
    <HistoricalLinks items={eventCitations(anchor,year)}/>
    <CalendarLinks event={anchor}/>
    <nav className="study-links" aria-label={title+" · related pages"}>
      {subjects.map(subject=>subject.personId
        ? <Link key={subject.id} href={"/people/"+subject.personId+"/"}>{subject.label}</Link>
        : <span key={subject.id}>{subject.label}</span>)}
      {forTimeline(anchor).map(e=><Link key={e.id} prefetch={false} href={"/calendar/"+e.id+"/"}>{e.rule} · {e.title}</Link>)}
      <Link href={"/mizan/"+study+"/"}>Debate · {topics.find(t=>t.id===study)?.name}</Link>
    </nav>
  </article>})}
 </div>;
}

