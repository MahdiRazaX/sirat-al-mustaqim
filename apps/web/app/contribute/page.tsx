import type {Metadata} from "next";
import {communityStudies} from "../../lib/community";
import {Draft} from "./draft";
import "./draft.css";

export const metadata:Metadata={
  title:"Prepare a contribution",
  description:"Write a source note or historical account. Keep a private copy or send your work for review.",
  robots:{index:false,follow:false},
};

type Props={searchParams:Promise<{study?:string|string[]}>};

export default async function Page({searchParams}:Props){
  const {study}=await searchParams;
  const initial=communityStudies.find(entry=>entry.id===study)?.id??"";
  return <div className="page-container draft-page">
    <header>
      <p className="eyebrow">Community · Research desk</p>
      <h1>Prepare a contribution</h1>
      <p>Share a source or tell a short history in your own words. Trace it to an exact passage and give the strongest reason to read it differently.</p>
    </header>
    <noscript>This editor needs JavaScript. No submission is sent.</noscript>
    <Draft key={initial} initial={initial} options={communityStudies}/>
  </div>;
}
