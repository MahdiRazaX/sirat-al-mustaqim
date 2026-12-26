import Link from "next/link";
import {hadithQuery,lookup,type Report} from "../../../lib/hadith";
export async function generateMetadata({searchParams}:Props){
  const p=await searchParams;
  return {title:"Hadith library in Arabic and English · Turath",description:"Search prophetic traditions in Arabic and English and check the source, attribution and reported grade.",
    ...(p.q||p.id?{robots:{index:false,follow:true}}:{alternates:{canonical:"/turath/hadith/"}})};
}
type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
export default async function Page({searchParams}:Props){
  const p=await searchParams;
  const id=typeof p.id==="string" && /^\d{1,9}$/.test(p.id)?p.id:undefined;
  const input=hadithQuery(p.q);
  const language=id?"en":input?.language??"en";
  let results:Report[]=[];
  let failed=false;
  if(id||input)try{results=await lookup(input?.query??"",language,id);}catch{failed=true;}
  const page=typeof p.page==="string"&&/^[1-9]\d{0,4}$/.test(p.page)?Number(p.page):1;
  const q=encodeURIComponent(input?.query??"");
  const back="/turath/hadith/?q="+q+"&page="+page;
  return <article className="page-container library-page">
    <nav className="study-links"><Link href="/turath/">← Turath</Link><Link href="/turath/#archive">Sunni and Twelver source index</Link><Link href="/timeline/">History and people</Link></nav>
    <p className="section-kicker">Turath · التراث</p><h1>Hadith library</h1>
    <form action="/turath/hadith/" role="search"><label htmlFor="hadith-query">Search in English or Arabic</label>
      <div className="search-box"><input dir="auto" type="search" id="hadith-query" name="q" defaultValue={input?.query} placeholder="intention, mercy, الصلاة" required minLength={3} maxLength={120}/><button>Search</button></div></form>
    <nav className="study-links">{["intention","mercy","knowledge","الصلاة"].map(t=><Link prefetch={false} key={t} href={"/turath/hadith/?q="+encodeURIComponent(t)}>{t}</Link>)}</nav>
    <p className="muted">Search terms go to <a href="https://hadeethenc.com/en/api-docs">HadeethEnc.com</a>. Its collection, translations and grades are separate from Mizan’s assessments.</p>
    {id&&input&&<Link href={back}>← Return to results</Link>}
    {failed?<p role="alert">The external collection is unavailable. <a href="https://hadeethenc.com/en/home">Open HadeethEnc.com</a> or try again later.</p>
    :!input&&!id?<p>{p.q||p.id?"Enter 3–120 characters or choose an example.":"Choose a term to read reports. Open a result to compare Arabic and English."}</p>
    :<>
      <h2>{id?"Report "+id:results.length+" results for “"+input?.query+"”"}</h2>
      {(id?results:results.slice((page-1)*10,page*10)).map(r=><section className="library-report" key={r.id}>
        <h3><a href={"https://hadeethenc.com/"+language+"/browse/hadith/"+r.id}>HadeethEnc.com · {r.id}</a></h3>
        {r.arabic&&<p className="quran-source-arabic" lang="ar" dir="rtl" translate="no">{r.arabic}</p>}
        <p lang={language} dir="auto" translate="no">{r.text}</p>
        {id?<p className="muted">{r.attribution} · {r.grade} · HadeethEnc.com</p>:<Link prefetch={false} href={back+"&id="+r.id}>Arabic, English and attribution →</Link>}
      </section>)}
      {!id&&<nav className="study-links">{page>1&&<Link href={"?q="+q+"&page="+(page-1)}>Previous</Link>}{page*10<results.length&&<Link href={"?q="+q+"&page="+(page+1)}>Next results</Link>}</nav>}
    </>}
  </article>;
}
