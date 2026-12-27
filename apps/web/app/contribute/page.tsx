import type {Metadata} from "next";
import {topics} from "../../lib/topics";
import {Draft} from "./draft";
import "./draft.css";

export const metadata:Metadata={
  title:"Prepare a contribution",
  description:"Prepare a source note in your browser and download a private copy.",
  robots:{index:false,follow:false},
};

type Props={searchParams:Promise<{study?:string|string[]}>};
const options=topics.map(({id,name,verse})=>({id,name,verse}));

export default async function Page({searchParams}:Props){
  const {study}=await searchParams;
  const initial=options.find(entry=>entry.id===study)?.id??"";
  return <div className="page-container draft-page">
    <header>
      <p className="eyebrow">Mizan · Private draft</p>
      <h1>Prepare a contribution</h1>
      <p>Document one claim and its source. You can download a copy to keep on your device.</p>
    </header>
    <noscript>This editor needs JavaScript. No submission is sent.</noscript>
    <Draft key={initial} initial={initial} options={options}/>
  </div>;
}
