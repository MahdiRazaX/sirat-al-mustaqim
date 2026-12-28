import Link from "next/link";
import {briefPath,currentBrief,correction,reviewHome} from "../../lib/scholarly-review";
import type {Query} from "../../lib/research";
import type {Metadata} from "next";
import {communityStudies} from "../../lib/community";
import {researchGuides} from "../../lib/turath-paths";
import {Draft} from "./draft";
import "./draft.css";

export const metadata:Metadata={
  title:"Prepare a contribution",
  description:"Write a source note or historical account. Keep a private copy or send your work for review.",
  robots:{index:false,follow:false},
};

type Props={searchParams:Promise<Query>};

export default async function Page({searchParams}:Props){
  const query=await searchParams;
  const {study,source}=query;
  const initial=communityStudies.find(entry=>entry.id===study)?.id??"";
  const isReview=query.review!==undefined||query.cite!==undefined;
  const brief=isReview&&initial?await currentBrief(initial):null;
  const target=brief&&correction(brief,query);
  if(isReview&&!target)return <div className="page-container draft-page">
    <h1>Check the current citation</h1>
    <p>This link does not match the current study, revision and source. Reopen the brief to choose a citation.</p>
    <Link href={brief?briefPath(brief.id):reviewHome}>Return to review →</Link>
  </div>;
  const entry=researchGuides.find(e=>e.id===source&&e.related.includes(initial));
  const citation=target?.citation??(entry?{title:entry.title,author:entry.author,edition:entry.edition,locator:entry.locator,url:entry.url}:undefined);
  return <div className="page-container draft-page">
    <header>
      <p className="eyebrow">Community · Research desk</p>
      <h1>Prepare a contribution</h1>
      <p>Share a source or tell a short history in your own words. Trace it to an exact passage and give the strongest reason to read it differently.</p>
    </header>
    <noscript>This editor needs JavaScript. No submission is sent.</noscript>
    {citation&&<p>We filled in the reference for <strong>{citation.title}</strong>. Check the study, edition and exact passage before sending.</p>}
    {brief&&<Link style={{minHeight:44,display:"inline-flex",alignItems:"center"}} href={briefPath(brief.id)+"#citations"}>← Return to citations</Link>}
    <Draft key={target?.context??initial+"-"+(entry?.id??"")} reviewContext={target?.context} initial={initial} citation={citation} options={communityStudies}/>
  </div>;
}
