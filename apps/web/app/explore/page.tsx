import {PeopleResults} from "../../components/people-results";
import {directCollectionSearch,invalidVerseInput,type SearchGroup} from "../../lib/collection-search";
import {searchQuranStories,storyPath} from "../../lib/quran-stories";
import {observances} from "../../lib/observances";
import {occasionMatches,occasionLink} from "../../lib/calendar";
import {TimeSearch,VerseJourneys} from "../../components/prophet-connections";
import {LinkedGuides} from "../../components/turath-matches";
import Link from "next/link";
import {WordHits} from "../../components/word-finder";
import {chapters} from "../../lib/chapters";
import {topics} from "../../lib/topics";
import {stories} from "../../lib/stories";
import {redirect} from "next/navigation";
import {westernDigits,verseReference,versePath} from "../../lib/quran-reference";
import {studies,readingsFor,type ThemeStudy} from "../../lib/theme-studies";
import {getReadings} from "../../lib/reading-index";
import {boundaries,keyOf,openingChapters,type TextIndex,type VerseRow} from "../../lib/text-study";
import {WordLinks,matchingReadings,Commentaries,RelatedMizan} from "../../components/explore-entry";
import {qlink,plink,wlink,format,VerseCard,PhraseIndex,TextMethod,SourceCredit} from "../../components/verse-lens";
import "../fieldwork.css";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
const route="/explore/";
export async function generateMetadata({searchParams}:Props){
 return {title:"Quran research index · Words, tafsir and reports",description:"Study the parables of light, the bee, the unseen and the opening letters with Sunni and Twelver Shia readings.",...(Object.keys(await searchParams).length?{robots:{index:false,follow:true}}:{alternates:{canonical:route}})};
}

const sections=[
  {key:"images",title:"Parables, belief and letters",items:studies.filter(s=>["Parables","Belief","Letters"].includes(s.category))},
  {key:"household",title:"The Ahlul Bayt",items:studies.filter(s=>s.category==="Ahlul Bayt")},
  {key:"witnesses",title:"Textual comparisons",items:studies.filter(s=>s.category==="Textual comparison")},
];
function Themes({items}:{items:ThemeStudy[]}){
 return <div className="fw-themes">{items.map(s=>
   <Link key={s.id} href={route+s.id+"/"}>
    <div className="fw-label">{s.category} · {s.verses[0]}</div>
    <h3>{s.title} <span aria-hidden="true">→</span></h3>
   </Link>)}</div>;
}
function VerseFile({index,row}:{index:TextIndex;row:VerseRow}){
 const articles=readingsFor(row.ref);
 const debates=topics.filter(t=>t.verse===row.ref).map(t=>t.id);
 const accounts=stories.flatMap(s=>s.chapters.flatMap(c=>c.entries.filter(p=>p.verse===row.ref).map(p=>({name:p.title,href:"/turath/stories/"+s.id+"/#"+p.id}))));
 const pairs=index.parallels(row);
 const letters=Array.from(row.keys.join(""));
 const freq=new Map<string,number>();
 for(const l of letters)freq.set(l,(freq.get(l)??0)+1);
 const prev=index.rows[row.i-1],next=index.rows[row.i+1];
 return <>
  <h2>{chapters[row.surah-1].name} · {row.ref}</h2>
  <VerseCard row={row} study={false}/>
  <div className="dl-links"><WordLinks verse={row.ref}/></div>
  <nav className="fw-back">{prev&&<Link href={qlink(prev.ref)}>← {prev.ref}</Link>}{next&&<Link href={qlink(next.ref)}>{next.ref} →</Link>}</nav>
  {(articles.length>0||debates.length>0||accounts.length>0)&&<section>
   <h2>Linked research</h2>
   {articles.length>0&&<Themes items={articles}/>}
   {debates.length>0&&<RelatedMizan ids={debates}/>}
   {accounts.length>0&&<nav className="fw-back">{accounts.map(a=><Link key={a.href} href={a.href}>{a.name} →</Link>)}</nav>}
  </section>}
  <VerseJourneys verse={row.ref}/>
  <LinkedGuides verse={row.ref}/>
  <section><h2>Read the commentaries</h2><Commentaries verse={row.ref}/></section>
  <section><h2>Words in this verse</h2>
    <p>Choose a word to find the same written form. The number below it counts matching verses.</p>
    <div dir="rtl" className="fw-forms">{row.tokens.map((t,n)=><Link prefetch={false} href={wlink(t.key)} key={n}><bdi lang="ar">{t.form}</bdi><span>{format(index.byWord.get(t.key)!.size)}</span></Link>)}</div>
    <details className="fw-fold"><summary>{row.keys.length} words · {letters.length} letters in the search index</summary>
     <div dir="rtl" className="fw-forms">{[...freq].map(([k,n])=><div key={k}><bdi lang="ar">{k}</bdi><span>{n}</span></div>)}</div>
     <p>Written forms after removing marks and grouping alif variants. The opening invocation is counted separately where appropriate.</p>
    </details>
    {openingChapters.includes(row.surah)&&(row.ayah===1||row.ref==="42:2")&&<Link href={route+"?view=letters"}>Compare the opening letters</Link>}
  </section>
  <section><h2>Parallel wording</h2>{pairs.length?<><p>Two adjacent forms found here and elsewhere, starting with the least frequent matches.</p><PhraseIndex pairs={pairs}/></>:<p>No two consecutive search forms recur together in a second verse. You can still follow an individual word above.</p>}</section>
 </>;
}
function Pages({offset,total,limit,params}:{offset:number;total:number;limit:number;params:URLSearchParams}){
 const nav=(page:number)=>{const next=new URLSearchParams(params);next.set("page",String(page));return route+"?"+next.toString()+"#results"};
 const current=offset/limit+1;
 return total<=limit?null:<nav className="fw-back" aria-label="Result pages">
   {offset>0&&<Link href={nav(current-1)}>← Previous</Link>}
   <span>Page {current} of {Math.ceil(total/limit)}</span>
   {offset+limit<total&&<Link href={nav(current+1)}>Next →</Link>}
 </nav>;
}
function Letters({index}:{index:TextIndex}){
 const groups=new Map<string,VerseRow[]>();
 for(const chapter of openingChapters){
   const row=index.byRef.get(chapter+":1")!;
   const key=row.keys[0]+(chapter===42?" "+index.byRef.get("42:2")!.keys[0]:"");
   groups.set(key,[...(groups.get(key)??[]),row]);
 }
 return <section><h2>The 29 openings</h2>
   <p>Follow an opening into the verses that come after it. Chapter 42 carries its letters across two verses. <Link href="/explore/openings/">Read the competing explanations →</Link></p>
   <div className="fw-opening">{[...groups].map(([key,group])=><div key={key}>
     <bdi dir="rtl" lang="ar">{group[0].tokens[0].form}{group[0].surah===42?" "+index.byRef.get("42:2")!.tokens[0].form:""}</bdi>
     <nav className="fw-back">{group.map(row=><Link prefetch={false} key={row.ref} href={qlink(row.ref)}>{chapters[row.surah-1].name} · {row.ref}</Link>)}{group[0].surah===42&&<Link href={qlink("42:2")}>42:2</Link>}</nav>
   </div>)}</div></section>;
}
function DirectResults({groups}:{groups:SearchGroup[]}){
 if(!groups.length)return null;
 return <section aria-label="Matching collection records" className="fw-direct">
  <h2>Matching research and sources</h2>
  <p className="fw-muted">Matches by title, alias or source locator. These are research links, not literal Quran matches or a judgment about the evidence.</p>
  {groups.map(g=><section key={g.name} aria-label={g.name}>
   <h3>{g.name} · {g.hits.length}</h3>
   <ul>{g.hits.slice(0,5).map(h=><li key={h.href}><Link prefetch={false} href={h.href}>{h.title}</Link><small>{h.detail}</small></li>)}</ul>
   {g.hits.length>5&&<details className="fw-fold"><summary>Show {g.hits.length-5} more</summary><ul>{g.hits.slice(5).map(h=><li key={h.href}><Link prefetch={false} href={h.href}>{h.title}</Link><small>{h.detail}</small></li>)}</ul></details>}
  </section>)}
 </section>;
}
function Results({index,params}:{index:TextIndex;params:URLSearchParams}){
 const get=(k:string)=>params.get(k)||"";
 const q=get("q"),view=get("view"),ref=get("ref"),term=get("word"),phrase=get("pair");
 const step=Math.max(1,Math.min(10000,Number(get("page"))||1));
 const verse=verseReference(ref||q);
 if(verse||ref){
  const row=verse&&index.byRef.get(verse.surah+":"+verse.ayah);
  return row?<VerseFile row={row} index={index}/>:<p role="status">This reference falls outside the selected edition. Try <Link href={qlink("24:35")}>24:35</Link>.</p>;
 }
 if(view==="letters")return <Letters index={index}/>;
 if(view==="pairs"){
   const list=index.pairs.filter(item=>!q||item.key.includes(q.split(/\s+/).map(keyOf).join(" ")));
   const limit=30,start=(Math.min(step,Math.max(1,Math.ceil(list.length/limit)))-1)*limit;
   return <section><h2>{format(list.length)} shared phrases</h2><p>Select a pair to compare its surroundings in the Quran. Pairs are ordered by their first occurrence.</p>
    <PhraseIndex pairs={list.slice(start,start+limit)}/><Pages offset={start} total={list.length} limit={limit} params={params}/></section>;
 }
 const item=phrase?index.pairMap.get(phrase):undefined;
 const rows=phrase?(item?.list??[]).map(n=>index.rows[n]):term?[...(index.byWord.get(keyOf(term))??[])].map(n=>index.rows[n]):index.lookup(q);
 const start=(Math.min(step,Math.max(1,Math.ceil(rows.length/6)))-1)*6;
 const near=matchingReadings(phrase||term||q);
 const label=item?.form??(term?rows[0]?.tokens.find(t=>t.key===keyOf(term))?.form:undefined);
 const context=item?boundaries(item.key,rows):null;
 const titles=new Set(rows.map(v=>v.surah));
 const refs=new Set(rows.map(v=>v.ref));
 const linked=topics.filter(t=>refs.has(t.verse));
 return <section>
   {label&&<h2><bdi lang="ar" dir="rtl">{label}</bdi></h2>}
   <h2>Quran text matches</h2>
   <p>{format(rows.length)} matching verses across {titles.size} {titles.size===1?"surah":"surahs"}{q&&/\p{Script=Arabic}/u.test(q)?" · Arabic fragment search":""}</p>
   {context&&item&&<div className="fw-inference">
    <p className="fw-label">Text comparison · computed from the Arabic</p>
    <p>This pair occurs {context.occurrences} times. It starts a verse {context.left.get("")??0} times and ends one {context.right.get("")??0} times. Compare the words immediately before and after it.</p>
    <div className="fw-context">{[context.left,context.right].map((side,i)=><div key={i}><h3>{i?"Following":"Preceding"} forms</h3><nav>{[...side].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>k?<Link prefetch={false} key={k} href={wlink(k)}><bdi lang="ar" dir="rtl">{rows.flatMap(r=>r.tokens).find(t=>t.key===k)?.form}</bdi> × {n}</Link>:<span key={k}>Verse boundary × {n}</span>)}</nav></div>)}</div>
   </div>}
   {near.length>0&&<section aria-label="Related thematic readings"><h3>Related thematic readings</h3><Themes items={near}/></section>}
   {linked.length>0&&<details className="fw-fold"><summary>{linked.length} linked Mizan studies</summary><RelatedMizan ids={linked.map(t=>t.id)}/></details>}
   {q&&<nav className="fw-back"><Link prefetch={false} href={"/turath/hadith/?q="+encodeURIComponent(q)}>Search hadith for “<bdi>{q}</bdi>” →</Link><Link href={"/search/?q="+encodeURIComponent(q)}>Search the whole collection →</Link></nav>}
   {!rows.length&&<p>No literal verse match in the selected edition. Related research, if found, appears separately; try an Arabic fragment or a reference such as 24:35 to search the text.</p>}
   {rows.length>0&&<><details className="fw-fold"><summary>All matching references</summary><div className="fw-numbers">{rows.map(r=><Link prefetch={false} key={r.ref} href={qlink(r.ref)}>{r.ref}</Link>)}</div></details>
    {rows.slice(start,start+6).map(r=><div key={r.ref}>
      {item&&<p className="fw-muted">Matching word positions · {r.phrases.flatMap((p,j)=>p===item.key?[(j+1)+"–"+(j+2)]:[]).join(", ")}</p>}
      <VerseCard row={r}/>
    </div>)}<Pages offset={start} total={rows.length} limit={6} params={params}/></>}
 </section>;
}
export default async function Index({searchParams}:Props){
 const input=await searchParams,params=new URLSearchParams();
 for(const key of ["view","q","ref","word","pair","page"]){
   const value=input[key];
   if(typeof value!=="string"||!value.trim()||value.length>120||/[\p{Cc}<>]/u.test(value))continue;
   if(key==="page"&&!/^[1-9]\d{0,3}$/.test(value))continue;
   params.set(key,westernDigits(value.trim()));
 }
 const exact=input.from==="home"?verseReference(params.get("q")??""):null;
 if(exact&&exact.ayah<=chapters[exact.surah-1].ayahCount)redirect(versePath(exact.surah,exact.ayah));
 const query=params.get("q")||"";
 const invalid=invalidVerseInput(params.get("ref")||query);
 const direct=query&&!invalid?directCollectionSearch(query):[];
 const guides=query&&!invalid?searchQuranStories(query):[];
 const dates=query&&!invalid?observances.filter(e=>occasionMatches(e,query)):[];
 const data=getReadings(),active=["view","q","ref","word","pair"].some(k=>params.has(k));
 return <div className="fieldwork">
  <nav className="fw-back">{active?<Link href={route}>← Research index</Link>:<Link href="/quran/">← Quran</Link>}<Link href="/mizan/">Mizan</Link><Link href="/turath/library/">Report index</Link><Link href="/turath/stories/">Living history</Link></nav>
  <header className="fw-heading">
   <p className="fw-label">Quran · Mizan · Turath</p>
   <h1>{active?"Explore the text":"Quran research index"}</h1>
   {!active&&<p>Start with a verse, follow a recurring phrase or compare how different readers understand the same image. <Link href="/quran/tafsir/">Browse tafsir by verse →</Link></p>}
  </header>
  <form className="fw-input" role="search" action={route} key={params.toString()}>
   <label htmlFor="verse-query">Verse, Quranic word, topic, person or source locator</label>
   <input type="hidden" name="from" value="home"/>
   <input id="verse-query" type="search" required dir="auto" name="q" placeholder="24:35, نور, Ghadir, 2404d…" defaultValue={params.get("ref")||params.get("q")||params.get("word")||params.get("pair")||""} maxLength={120}/>
   <button>Explore</button>
  </form>
  {!invalid&&<><DirectResults groups={direct}/><PeopleResults query={query}/>
  {!!(guides.length||dates.length)&&<nav className="fw-back" aria-label="Stories and dates">
   {guides.slice(0,3).map(s=><Link key={s.id} prefetch={false} href={storyPath(s.id)}>Quran story · {s.title}</Link>)}
   {guides.length>3&&<Link href={"/quran/stories/?q="+encodeURIComponent(query)}>All {guides.length} stories →</Link>}
   {dates.slice(0,2).map(e=><Link key={e.id} prefetch={false} href={occasionLink(e.id)}>{e.title} · {e.rule}</Link>)}
   {dates.length>2&&<Link href={"/calendar/?q="+encodeURIComponent(query)}>All {dates.length} occasions →</Link>}
  </nav>}
  <TimeSearch peopleListed query={params.get("q")||""}/>
  <WordHits query={params.get("word")||params.get("q")||params.get("pair")||""}/></>}
  <nav className="fw-back fw-quick"><Link href="/dalalah/">Dalālah · Word studies</Link><Link href={qlink("24:35")}>24:35</Link><Link href={route+"?q=نور"} lang="ar" dir="rtl">نور</Link><Link href={route+"?view=letters"}>Opening letters</Link><Link href={route+"?view=pairs"}>Shared phrases</Link><Link href={plink("على نور")}>Compare “upon light”</Link></nav>
  <div id="results">{active?(invalid?<p role="status">Invalid Quran verse reference. Enter a chapter and verse within the Quran, for example <Link href={qlink("24:35")}>24:35</Link>. For reports, use the report number or full four-part locator.</p>:data?<Results index={data.index} params={params}/>:<p role="status">The verified Quran snapshot is unavailable. Collection links above remain available. <Link href={route}>Read the source studies</Link></p>):<>
   <p>These {studies.length} thematic readings are separate from the {topics.length} Mizan studies. They follow Quranic language through Twelver and Sunni sources. Each identifies what the reports add and where the evidence runs out.</p>
   <nav className="fw-back" aria-label="Reading sections">{sections.map(s=>
    <a href={"#"+s.key} key={s.key}>{s.title} · {s.items.length} ↓</a>)}</nav>
   {sections.map(s=><section key={s.key} id={s.key}><h2>{s.title}</h2>
    {s.key==="witnesses"&&<p>Follow each account back to its speaker. Compare the wording, the route of transmission and the reference in each edition.</p>}
    <Themes items={s.items}/>
   </section>)}
   {data&&<section><h2>Compare the wording</h2>
    <p>{format(data.index.rows.length)} verse records · {format(data.index.pairs.length)} recurring two-word forms. These comparisons are computed from the Arabic text. They are separate from the authored readings and Mizan assessments.</p>
    <PhraseIndex pairs={data.index.pairs.slice(0,6)}/><Link className="fw-more" href={route+"?view=pairs"}>All phrase comparisons →</Link></section>}
   </>}
  </div>
  <TextMethod/><SourceCredit/>
 </div>;
}

