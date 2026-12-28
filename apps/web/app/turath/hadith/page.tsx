import Link from "next/link";
import {hadithQuery,lookup,type Report} from "../../../lib/hadith";
import {searchShia,type ShiaPage} from "../../../lib/thaqalayn";
import {reportPairs} from "../../../lib/report-pairs";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
const route="/turath/hadith/";
export async function generateMetadata({searchParams}:Props){
  const p=await searchParams;
  return {title:"Sunni and Shia hadith library · Turath",description:"Search hadith in Arabic and English. Compare Sunni and Twelver Shia references by topic, with source credits and links to Mizan.",
    ...(Object.keys(p).length?{robots:{index:false,follow:true}}:{alternates:{canonical:route}})};
}

const filters=[["all","Both traditions"],["sunni","Sunni"],["shia","Twelver Shia"]] as const;
function pageNumber(value:unknown){
  return typeof value==="string" && /^[1-9]\d{0,3}$/.test(value)?Number(value):1;
}

export default async function Page({searchParams}:Props){
  const p=await searchParams;
  const id=typeof p.id==="string" && /^\d{1,9}$/.test(p.id)?p.id:undefined;
  const input=hadithQuery(p.q);
  const q=input?.query??"";
  const source=filters.find(([key])=>key===p.source)?.[0]??"all";
  const page=pageNumber(p.page),shiaPage=pageNumber(p.shiaPage);
  const language=id?"en":input?.language??"en";
  const url=(a=page,b=shiaPage)=>route+"?"+new URLSearchParams({q,source,page:String(a),shiaPage:String(b)});
  const sunni=Boolean(id || (input && source!=="shia"));
  const shia=Boolean(!id && input && source!=="sunni");
  const pairs=reportPairs(q);
  const [results,other]:[Report[]|null,ShiaPage|null]=await Promise.all([
    sunni?lookup(q,language,id).catch(()=>null):null,
    shia?searchShia(q,language,shiaPage).catch(()=>null):null
  ]);
  return <article className="page-container library-page">
    <nav className="study-links"><Link href="/turath/">← Turath</Link><Link href="/turath/reports/">Hadith records and chains</Link><Link href="/turath/library/">Twelver Shia report index</Link><Link href="/turath/readings/">Books and reports</Link><Link href="/turath/stories/">Living history</Link><Link href="/turath/#archive">Source index</Link><Link href="/timeline/">History and people</Link></nav>
    <p className="section-kicker">Turath · التراث</p><h1>Hadith library</h1>
    <form action={route} role="search" key={source+":"+q}>
      <label htmlFor="hadith-query">Search in English or Arabic</label>
      <div className="search-box"><input dir="auto" type="search" id="hadith-query" name="q" defaultValue={q} placeholder="intention, mercy, الصلاة" required minLength={3} maxLength={120}/><button>Search</button></div>
      <fieldset className="collection-choice"><legend>Search collections</legend>
        {filters.map(([key,name])=><label key={key}><input type="radio" name="source" value={key} defaultChecked={source===key}/> {name}</label>)}
      </fieldset>
    </form>
    <nav className="study-links" aria-label="Try a search">{["intention","mercy","knowledge","Ghadir","الصلاة"].map(t=><Link prefetch={false} key={t} href={route+"?source="+source+"&q="+encodeURIComponent(t)}>{t}</Link>)}</nav>
    <p className="muted">Search terms go to the selected providers, HadeethEnc.com and Thaqalayn. Each collection uses its own wording and numbering. A match carries no Mizan judgement of authenticity.</p>
    {!input && !id && (p.q||p.id) && <p role="alert">Enter 3–120 characters, including a letter, or choose an example.</p>}
    {id&&<Link prefetch={false} href={input?url()+"#sunni":route}>← Return to results</Link>}
    {input&&!id&&<nav className="study-links" aria-label="Jump to results">
      {sunni&&<a href="#sunni">Sunni reports</a>}{shia&&<a href="#shia">Shia reports</a>}
      {pairs.length>0&&<a href="#pairs">Related topics ({pairs.length})</a>}
    </nav>}
    <div className={shia&&sunni?"report-columns":undefined}>
      {sunni&&<section id="sunni" className="report-set">
        <p className="eyebrow">Sunni · <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com</a></p>
        <h2>{id?"Report "+id:"Sunni reports"}</h2>
        {!results?<p role="alert">HadeethEnc is unavailable. <a href="https://hadeethenc.com/en/home">Open the collection</a>.</p>
        :<>
          {!id&&<p>{results.length===0?"No results in this collection.":(page-1)*5>=results.length?"No more results.":results.length+" matches · Page "+page}</p>}
          {(id?results:results.slice((page-1)*5,page*5)).map(r=><section className="library-report" key={r.id}>
            <h3><a href={"https://hadeethenc.com/"+language+"/browse/hadith/"+r.id}>HadeethEnc.com · {r.id}</a></h3>
            {r.arabic&&<p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{r.arabic}</p>}
            <p lang={language} dir="auto" translate="no">{r.text}</p>
            {id?<p className="muted">{r.attribution} · {r.grade} · HadeethEnc.com</p>:<Link prefetch={false} href={url()+"&id="+r.id}>Arabic, English and attribution →</Link>}
          </section>)}
          {!id&&<nav className="study-links" aria-label="Sunni pages">{page>1&&<Link prefetch={false} href={url(page-1)+"#sunni"}>Previous</Link>}{page*5<results.length&&<Link prefetch={false} href={url(page+1)+"#sunni"}>Next Sunni results</Link>}</nav>}
        </>}
      </section>}
      {shia&&<section id="shia" className="report-set">
        <p className="eyebrow">Twelver Shia · <a href="https://thaqalayn.com/">Thaqalayn</a></p>
        <h2>Shia reports</h2>
        <p className="muted">Thaqalayn (Stichting Thaqalayn) · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Search extracts may be shortened at an ellipsis. Open each record for the full text and available gradings.</p>
        {!other?<p role="alert">Thaqalayn search is unavailable or at its daily limit. <a href="https://thaqalayn.com/">Search at Thaqalayn</a>.</p>
        :<>
          <p>{other.reports.length?"Page "+shiaPage:shiaPage===1?"No results in this collection.":"No more results."}</p>
          {other.reports.map(r=><section className="library-report" key={r.url}>
            <h3 dir="auto"><a href={r.url}>{r.title}</a></h3>
            <p lang={language} dir="auto" translate="no">{r.text.length>450?r.text.slice(0,450).replace(/\s+\S*$/u,"")+"…":r.text}</p>
            <p className="muted">{r.author}{language==="en"&&r.translator?" · Translation by "+r.translator:""}</p>
            <a href={r.url}>Full record at Thaqalayn →</a>
          </section>)}
          <nav className="study-links" aria-label="Shia pages">{shiaPage>1&&<Link prefetch={false} href={url(page,shiaPage-1)+"#shia"}>Previous</Link>}{other.more&&<Link prefetch={false} href={url(page,shiaPage+1)+"#shia"}>Next Shia results</Link>}</nav>
        </>}
      </section>}
    </div>
    {!id&&pairs.length>0&&<section id="pairs" className="report-set">
      <p className="eyebrow">Selected references · AI research</p>
      <h2>Compare by topic</h2>
      <p>Each pair shares a subject. The reports may describe different events or make different claims. These links are separate from live search results.</p>
      {pairs.map((pair,i)=><section key={pair.title} className="topic-pair" id={pairs.findIndex(x=>x.topic.id===pair.topic.id)===i?"pair-"+pair.topic.id:undefined}>
        <h3>{pair.title}</h3>
        <div className="pair-links"><div><span>Sunni</span><a href={pair.sunniURL}>{pair.sunni}</a></div>
          <div><span>Twelver Shia</span><a href={pair.shiaURL}>{pair.shia}</a></div></div>
        <nav className="study-links"><Link href={"/turath/reports/?study="+pair.topic.id}>Compare records</Link><Link href={"/quran/?ref="+pair.topic.verse}>Quran {pair.topic.verse}</Link>
          <Link prefetch={false} href={"/mizan/"+pair.topic.id+"/"}>Mizan · {pair.topic.name}</Link>
          <Link href={"/turath/#"+pair.topic.id+"-sources"}>Related sources</Link></nav>
      </section>)}
    </section>}
  </article>;
}
