import Link from "next/link";
import {people,events,timelineSubjects} from "../../lib/history";
import {discover,moments,compare,url,type Query,type Entry} from "../../lib/research";
import {getReadings} from "../../lib/reading-index";
import {BookmarkButton} from "../../components/bookmarks";
import {westernDigits} from "../../lib/quran-reference";

export function Timeline({p,rows}:{p:Query;rows:Entry[]}){
  const person=people.find(t=>t.id===p.person);
  const options=events.filter(e=>!person||e[3].some(k=>k===person.id));
  const current=options.find(e=>e[5]===p.event)??options[0];
  const [year,title,body,ids,,anchor,account]=current;
  const subjects=timelineSubjects[anchor]??ids.map(id=>({id,label:people.find(t=>t.id===id)?.short??id,personId:id}));
  const related=rows.filter(r=>moments(r).some(e=>e[5]===anchor));
  const link=(event:string,who=person?.id??"")=>url({view:"explore",event,person:who})+"#chronology";
  return <section id="chronology">
    <div className="rp-overline">Early Islamic history · 622–680 CE</div>
    <h1>People &amp; events</h1>
    <form className="rp-person" action="/research/#chronology" method="get">
      <input type="hidden" name="view" value="explore"/>
      <div className="rp-person-field"><label htmlFor="rp-person">Follow a person</label><select id="rp-person" key={person?.id} name="person" defaultValue={person?.id??""}>
        <option value="">Everyone</option>{people.map(t=><option value={t.id} key={t.id}>{t.short}</option>)}
      </select></div>
      <button className="rp-action">Show events</button>
      {person&&<Link href={link(anchor,"")}>Clear filter</Link>}
    </form>
    <div className="rp-layout rp-timeline">
      <nav aria-label="Select an event">{options.map(e=><Link prefetch={false} key={e[5]} href={link(e[5])} aria-current={e===current?"step":undefined}>
        <b>{e[0]}</b><span>{e[1]}</span></Link>)}</nav>
      <article>
        <div className="rp-year">{year} <small>CE</small></div><h2>{title}</h2><p>{body}</p>
        <nav className="rp-links" aria-label="Historical references">
          <Link href={"/timeline/#"+anchor}>Check the date and sources ↗</Link>
          {account&&<Link href={"/turath/history/#"+account}>Compare accounts →</Link>}
          {account==="karbala"&&<Link href="/turath/stories/karbala/">Read the story →</Link>}
        </nav>
        <h3>Named subjects in this event</h3>
        <p className="rp-muted">These people are named by the event record. Their biographies and the timeline filter are separate links so a search result is not mistaken for a Quran occurrence.</p>
        {subjects.map(subject=><div className="rp-line" key={subject.id}>
          {subject.personId
            ? <><Link href={"/people/"+subject.personId+"/"}>{subject.label} · Biography</Link><Link href={link(anchor,subject.personId)} aria-label={"Follow "+subject.label+" on the timeline"}>Follow on timeline →</Link></>
            : <span>{subject.label} · named in event</span>}
        </div>)}
        {!!related.length&&<><h3>Related questions</h3>{related.map(r=>
          <Link key={r.id} prefetch={false} className="rp-row" href={compare(r.id)}>{r.question} →</Link>)}</>}
      </article>
    </div>
  </section>;
}

export function Results({p,q,rows}:{p:Query;q:string;rows:Entry[]}){
  const found=discover(q,rows,getReadings()?.index??null);
  const selected=found.find(s=>s.name===p.in);
  const total=found.reduce((n,s)=>n+s.hits.length,0);
  const count=selected?.hits.length??total;
  const pageSize=12;
  const last=Math.max(1,Math.ceil(count/pageSize));
  const page=Math.min(last,typeof p.page==="string"&&/^[1-9]\d{0,3}$/.test(p.page)?Number(p.page):1);
  const link=(name="",page=1)=>url({view:"explore",q,in:name,page:page>1?String(page):""})+"#results";
  const digits=westernDigits(q);
  return <section id="results">
    <div className="rp-overline">Search the collection</div>
    <h1>{count.toLocaleString("en-US")} {count===1?"result":"results"} for <bdi>“{q}”</bdi></h1>
    <nav className="rp-tabs" aria-label="Search categories">
      <Link href={link()} aria-current={!selected?"page":undefined}>All {total}</Link>
      {found.map(s=><Link key={s.name} prefetch={false} href={link(s.name)} aria-current={s===selected?"page":undefined}>{s.name} {s.hits.length}</Link>)}
    </nav>
    {!total&&<p>Try a shorter name, a verse such as 3:61 or a report number such as 2404d.</p>}
    {(selected?[selected]:found).map(s=>{
      const hits=selected?s.hits.slice((page-1)*pageSize,page*pageSize):s.hits.slice(0,3);
      return <section className="rp-results" key={s.name}><h2>{s.name}</h2>
        {hits.map((h,i)=><div className="rp-hit" key={i}>
          {h.href.startsWith("https://")?<a href={h.href}><strong>{h.title} ↗</strong><small>{h.detail}</small></a>:
            <Link prefetch={false} href={h.href}><strong>{h.title} →</strong><small>{h.detail}</small></Link>}
          {(/^(\/quran\/\?surah=\d+&ayah=|\/turath\/reports\/|\/research\/\?view=compare)/.test(h.href))&&<BookmarkButton href={h.href} label={h.title}/>}
        </div>)}
        {!selected&&s.hits.length>3&&<Link className="rp-row" href={link(s.name)}>See all {s.hits.length} in {s.name} →</Link>}
      </section>;
    })}
    {selected&&last>1&&<nav className="rp-links" aria-label="Search pages">{page>1&&<Link href={link(selected.name,page-1)}>← Previous</Link>}
      <span>Page {page} of {last}</span>{page<last&&<Link href={link(selected.name,page+1)}>Next →</Link>}</nav>}
    <p className="rp-muted">Search covers Quran text, studies, report references, books, duas, ziyarat, biographies and events. For a wider search, open the specialist collections.</p>
    <nav className="rp-links" aria-label="Specialist searches">
      <Link prefetch={false} href={"/turath/hadith/?q="+encodeURIComponent(q)}>Search hadith collections →</Link>
      <Link prefetch={false} href={"/turath/library/?q="+encodeURIComponent(digits)}>Twelver library →</Link>
      <Link prefetch={false} href={"/search/?q="+encodeURIComponent(q)}>Advanced verse search →</Link>
    </nav>
  </section>;
}
