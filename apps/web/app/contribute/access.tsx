"use client";

import {useEffect, useState} from "react";
import Link from "next/link";
import {api, signIn} from "../../lib/community-client";
import type {Identity, Receipt} from "../../lib/community";

export type Choice={id:string;name:string;verse:string;href:string};

const statuses:Record<string,string>={
  pending:"Awaiting review", approved:"Approved for publication", published:"Published",
  rejected:"Declined", revise:"Changes requested", withdrawn:"Withdrawn",
};

function ReceiptList({receipts,options}:{receipts:Receipt[];options:Choice[]}){
  if(!receipts.length)return <p>No contributions submitted yet.</p>;
  return <ol className="draft-receipts">{receipts.map(r=>{
    const topic=options.find(t=>t.id===r.study);
    return <li key={r.id}>
      <time dateTime={r.created}>{r.created.slice(0,10)}</time>
      <strong>{statuses[r.status]??r.status}</strong>
      {topic&&r.status==="published"?<Link href={topic.href+"#community"}>{topic.name} →</Link>:<span>{topic?.name??r.study}</span>}
      {r.reason&&<p dir="auto">{r.reason}</p>}
      <small>Receipt · {r.id}</small>
    </li>;
  })}</ol>;
}

type Props={
  identity:Identity|null; onIdentity:(next:Identity)=>void;
  options:Choice[]; busy:boolean; setBusy:(value:boolean)=>void;
};

export function Access({identity,onIdentity,options,busy,setBusy}:Props){
  const [message,setMessage]=useState("");
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    let active=true;
    api<Identity>("me").then(result=>{if(active)onIdentity(result);})
      .catch(()=>{if(active)setMessage("Unable to connect. Your draft still works here.");})
      .finally(()=>{if(active)setReady(true);});
    return ()=>{active=false;};
  },[onIdentity]);

  async function account(action:"login"|"register"|"logout"|"refresh"){
    setBusy(true);setMessage("");
    try{
      if(action==="logout"){
        await api("logout");
        onIdentity({enabled:true,signedIn:false,role:null,receipts:[]});
        setMessage("Signed out. Any unsaved writing remains in this tab.");
      }else if(action==="refresh"){
        onIdentity(await api<Identity>("me"));
      }else{
        onIdentity(await signIn(action==="register"));
      }
    }catch(error){
      setMessage(error instanceof Error?error.message:"Could not connect. Please try again.");
    }finally{setBusy(false);}
  }

  return <aside className="draft-privacy" aria-label="Privacy and review" id="contributor-access">
    <h2>Write privately</h2>
    <p>Your draft stays in this tab until you send it for review. Download a copy before leaving. There is no autosave.</p>
    <p>Leave out personal information, private correspondence and restricted material.</p>
    <section className="draft-access">
      {!ready?<p>Checking review access…</p>:!identity?.enabled?<><h2>Private drafts only</h2>
        <p>Submissions are unavailable. You can still prepare and download your work.</p>
        <button className="text-link" type="button" onClick={()=>account("refresh")} disabled={busy}>Try again</button>
      </>:identity.signedIn?<>
        <h2>{identity.role==="contributor"?"Your submissions":"Review access"}</h2>
        <p>Signed in as {identity.role}.</p>
        {identity.role==="contributor"?<>
          <ReceiptList options={options} receipts={identity.receipts}/>
          <button type="button" className="text-link" disabled={busy} onClick={()=>account("refresh")}>Refresh status</button>
        </>:<>
          <p>Staff accounts are for review only. Recuse yourself from any material you helped prepare.</p>
          <Link href="/review/" prefetch={false}>Open the review desk</Link>
        </>}
        <button type="button" className="text-link" disabled={busy} onClick={()=>account("logout")}>Sign out</button>
      </>:<>
        <h2>Send for review</h2>
        <p>Create a passkey to send a contribution. Use that same passkey to check progress on return. No email is required.</p>
        <button type="button" className="button outline" disabled={busy} onClick={()=>account("register")}>Create a passkey</button>
        <button type="button" className="text-link" disabled={busy} onClick={()=>account("login")}>Sign in with a passkey</button>
      </>}
      <p role="status">{message}</p>
    </section>
  </aside>;
}
