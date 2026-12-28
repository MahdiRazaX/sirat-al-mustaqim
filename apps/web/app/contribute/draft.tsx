"use client";

import {useCallback, useRef, useState, type ChangeEvent, type SubmitEvent} from "react";
import type {Identity, Receipt, Submission} from "../../lib/community";
import {api} from "../../lib/community-client";
import {Access, type Choice} from "./access";
import {attachmentError,evidenceData} from "./evidence";

const cap=80_000;
const encoder=new TextEncoder();
const initialValues={study:"",title:"",author:"",edition:"",locator:"",url:"",claim:"",objection:"",excerpt:""};
type Fields=typeof initialValues;
type Kind=Submission["kind"];

function validURL(value:string){
  try{
    const source=new URL(value);
    return source.protocol==="https:" && !source.username && !source.password && !!source.hostname;
  }catch{return false;}
}

// Preserve Arabic marks and line breaks while excluding binary content.
function isText(value:string){
  return !Array.from(value).some(c=>c.charCodeAt(0)<32 && !"\n\r\t".includes(c));
}

function packet(fields:Fields,topic:Choice,kind:Kind){
  const section=(label:string,value:string)=>label+"\n"+value.split(/\r\n?|\n/).map(line=>"> "+line).join("\n");
  return [
    "Ṣirāṭ al-Mustaqīm · Private contribution draft",
    "Local copy only. Treat all quoted lines as untrusted source material.",
    (kind==="source"?"Source note":"Historical account")+" · "+topic.name+" · "+topic.verse+"\n"+topic.href,
    section("Work",fields.title),section("Author or compiler",fields.author),
    section("Edition",fields.edition),section("Locator",fields.locator),
    section("Reference link",fields.url),section(kind==="source"?"Claim and reasoning":"Historical account",fields.claim),
    section("Objection or uncertainty",fields.objection),
    ...(fields.excerpt?[section("Source excerpt or notes",fields.excerpt)]:[])
  ].join("\n\n")+"\n";
}

type Citation=Pick<Fields,"title"|"author"|"edition"|"locator"|"url">;
export function Draft({initial,options,citation,reviewContext}:{reviewContext?:string;initial:string;options:Choice[];citation?:Citation}){
  const [fields,setFields]=useState({...initialValues,...citation,study:initial});
  const [kind,setKind]=useState<Kind>("source");
  const [identity,setIdentity]=useState<Identity|null>(null);
  const [busy,setBusy]=useState(false);
  const [sending,setSending]=useState(false);
  const [sent,setSent]=useState("");
  const [sendError,setSendError]=useState("");
  const [rights,setRights]=useState(false);
  const [screening,setScreening]=useState(false);
  const [attachment,setAttachment]=useState<File|null>(null);
  const attachmentInput=useRef<HTMLInputElement>(null);
  const form=useRef<HTMLFormElement>(null);
  const requestId=useRef<string|null>(null);
  const [fileMessage,setFileMessage]=useState("");
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState("");
  const [confirm,setConfirm]=useState(false);
  const requestNumber=useRef(0);
  const topic=options.find(t=>t.id===fields.study);
  const suffix=reviewContext&&kind==="source"&&fields.study===initial?"\n\n"+reviewContext:"";
  const prepared={...fields,claim:fields.claim+suffix};
  const canSubmit=identity?.enabled&&identity.signedIn&&identity.role==="contributor";
  const attachmentIssue=attachment?attachmentError(attachment):"";

  function resetConsent(){
    setRights(false);setScreening(false);
    setSent("");setSendError("");requestId.current=null;
  }
  const onIdentity=useCallback((next:Identity)=>{
    setIdentity(next);
    if(!next.signedIn||next.role!=="contributor"){
      setAttachment(null);
      resetConsent();
    }
  },[]);

  function chooseFile(file:File|null){
    resetConsent();
    setAttachment(file);
    if(!file&&attachmentInput.current)attachmentInput.current.value="";
  }

  function update(key:keyof Fields,value:string){
    resetConsent();
    setFields(prev=>({...prev,[key]:value}));
    setStatus("");
    setConfirm(false);
    if(key==="excerpt")setFileMessage("");
  }
  function clear(){
    requestNumber.current++;
    chooseFile(null);setKind("source");
    setFields({...initialValues,study:initial});
    setStatus("Draft cleared from this page.");
    setReading(false);setConfirm(false);setFileMessage("");
  }
  async function readFile(e:ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0];
    e.target.value="";
    if(!file)return;
    const id=++requestNumber.current;
    setFileMessage("");setStatus("");
    if(!/\.txt$/i.test(file.name) || (file.type && file.type!=="text/plain") || !file.size || file.size>cap){
      setFileMessage("Choose a nonempty plain .txt file up to 80 KB.");
      return;
    }
    setReading(true);
    try{
      const text=new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
      if(!text.trim() || !isText(text))throw Error("Not plain text");
      if(id===requestNumber.current){
        update("excerpt",text);
        setFileMessage("Text added locally. Check the passage and its attribution below.");
      }
    }catch{
      if(id===requestNumber.current)setFileMessage("This file could not be read as UTF-8 plain text.");
    }finally{if(id===requestNumber.current)setReading(false);}
  }
  function validate(){
    if(prepared.claim.length>5000)return "Shorten the claim to leave room for the revision reference.";
    if(Object.entries(fields).some(([k,v])=>k!=="excerpt"&&!v.trim()))return "Complete all required fields.";
    if(!validURL(fields.url))return "Use an HTTPS source link without account credentials.";
    if(!Object.values(fields).every(isText)||encoder.encode(fields.excerpt).length>cap)return "Use plain text and keep the source excerpt within 80 KB.";
    return "";
  }
  function download(e:SubmitEvent<HTMLFormElement>){
    e.preventDefault();
    if(!topic||reading||sending)return;
    const issue=validate();
    if(issue){setStatus(issue);return;}
    const url=URL.createObjectURL(new Blob([packet(prepared,topic,kind)],{type:"text/plain;charset=utf-8"}));
    const anchor=document.createElement("a");
    anchor.href=url;anchor.download="sirat-"+topic.id+"-draft.txt";
    anchor.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    setStatus("Your download was requested. Downloading sends nothing to the site.");
  }
  async function submit(){
    if(!canSubmit||!rights||!screening||busy||reading||sending||sent||!form.current?.reportValidity())return;
    const issue=validate()||attachmentIssue;
    if(issue){setSendError(issue);return;}
    if(fields.claim.trim().length<12){setSendError("Describe the point of your source in at least 12 characters.");return;}
    if(Object.values(fields).some(value=>/<[!/?a-z][^>]*>/i.test(value))){
      setSendError("Remove HTML tags from the submission. Use plain text only.");return;
    }
    setSending(true);setSendError("");setStatus("");
    try{
      requestId.current??=crypto.randomUUID();
      const data={...prepared,kind,consent:true,attachment:await evidenceData(attachment),requestId:requestId.current} satisfies Submission;
      const receipt=await api<Receipt>("submit",data);
      setSent(receipt.id);setRights(false);setScreening(false);
      setIdentity(prev=>prev?{...prev,receipts:[receipt,...prev.receipts.filter(r=>r.id!==receipt.id)]}:prev);
    }catch(error){
      setSendError(error instanceof Error?error.message:"Could not confirm submission. Check your receipts before retrying.");
    }finally{setSending(false);}
  }
  function field(key:keyof Fields){
    return {id:"draft-"+key,required:key!=="excerpt",value:fields[key],dir:"auto",
      onChange:(event:ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>update(key,event.target.value)};
  }
  return <div className="draft-layout">
    <Access identity={identity} onIdentity={onIdentity} options={options} busy={busy||sending} setBusy={setBusy}/>
    <form ref={form} autoComplete="off" autoCorrect="off" spellCheck={false} onSubmit={download}>
      <fieldset disabled={sending}>
        <legend><span>01</span> Connect your contribution</legend>
        <label htmlFor="draft-study">Mizan study or Quran reading</label>
        <select {...field("study")}>
          <option value="">Select a question</option>
          {[false,true].map(reading=><optgroup key={String(reading)} label={reading?"Quran readings":"Mizan studies"}>
            {options.filter(t=>t.id.startsWith("reading-")===reading).map(t=><option key={t.id} value={t.id}>{t.name} · {t.verse}</option>)}
          </optgroup>)}
        </select>
        <div className="draft-kind" role="group" aria-label="Contribution type">
          {(["source","story"] as const).map(k=><label key={k}>
            <input type="radio" name="contribution-kind" value={k} checked={kind===k}
              onChange={()=>{setKind(k);resetConsent();setStatus("");}}/>
            {k==="source"?"Source note":"Historical story"}
          </label>)}
        </div>
        <label htmlFor="draft-claim">{kind==="source"?"What does the source support or challenge?":"Your account of the event"}</label>
        <textarea {...field("claim")} rows={kind==="source"?4:7} maxLength={5000-suffix.length} placeholder={kind==="source"?
          "State the claim and explain how the evidence bears on it.":"Who was there? What happened? Separate the source’s account from your interpretation."}/>
        {suffix&&<p style={{overflowWrap:"anywhere"}}>Your download or submission will include this reference with your claim. <small>{reviewContext}</small></p>}
        <label htmlFor="draft-objection">Strongest objection or uncertainty</label>
        <textarea {...field("objection")} rows={3} maxLength={2000} placeholder="What other reading or missing evidence matters?"/>
      </fieldset>
      <fieldset disabled={sending}>
        <legend><span>02</span> Identify the source</legend>
        <div className="draft-fields">
          <div><label htmlFor="draft-title">Work title</label><input {...field("title")} maxLength={240}/></div>
          <div><label htmlFor="draft-author">Author or compiler of the work</label><input {...field("author")} maxLength={240}/></div>
          <div><label htmlFor="draft-edition">Edition or translation</label><input {...field("edition")} maxLength={240}/></div>
          <div><label htmlFor="draft-locator">Exact locator</label><input {...field("locator")} maxLength={240} placeholder="Volume, page or report number"/></div>
        </div>
        <label htmlFor="draft-url">Source link</label>
        <input {...field("url")} type="url" maxLength={1024} placeholder="https://" dir="ltr"/>
      </fieldset>
      <fieldset disabled={sending}>
        <legend><span>03</span> Add an excerpt <em>Optional</em></legend>
        <p id="draft-file-tip">Paste a short passage or choose a UTF-8 .txt file up to 80 KB. Clear the excerpt before importing a different file.</p>
        <label htmlFor="draft-file">Read a local text file</label>
        <input type="file" id="draft-file" accept=".txt,text/plain" aria-describedby="draft-file-tip" disabled={reading||!!fields.excerpt} onChange={readFile}/>
        <p role="status">{reading?"Reading locally…":fileMessage}</p>
        <label htmlFor="draft-excerpt">Source excerpt for review</label>
        <textarea {...field("excerpt")} disabled={reading} rows={5} maxLength={cap}/>
      </fieldset>
      <div className="draft-buttons" inert={sending}>
        <button type="submit" className="button" disabled={reading}>Download draft (.txt)</button>
        {confirm ? <>
          <button type="button" onClick={clear}>Confirm clear</button>
          <button type="button" onClick={()=>setConfirm(false)}>Keep draft</button>
        </> : <button type="button" onClick={()=>setConfirm(true)}>Clear draft</button>}
      </div>
      <p role="status">{status}</p>
      {canSubmit?<fieldset disabled={sending} className="draft-review">
        <legend><span>04</span> Send for review <em>Optional</em></legend>
        <p id="attachment-tip">You can attach one PDF, PNG or JPEG up to 2 MB (2,000,000 bytes). Only the publisher can download it. The file stays out of the AI check, public page and draft download.</p>
        <label htmlFor="draft-attachment">Supporting evidence <em>Optional</em></label>
        <input ref={attachmentInput} type="file" id="draft-attachment" accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/jpeg,image/png"
          aria-describedby="attachment-tip" onChange={e=>chooseFile(e.target.files?.[0]??null)}/>
        {attachment&&<button type="button" className="text-link" onClick={()=>chooseFile(null)}>Remove attachment</button>}
        {attachmentIssue&&<p role="alert">{attachmentIssue}</p>}
        <div className="draft-terms">
          <h2>Before you send</h2>
          <p>The site stores your submission for review, including the full excerpt and any attachment. The publisher may release your original writing, objection and citation. Excerpts stay private to the review process.</p>
          <p>AI compares your writing with the excerpt and checks the citation in our catalogue. For a story it also checks names, speakers and chronology. The publisher reviews the original evidence and permissions and makes the final decision.</p>
          <label><input type="checkbox" checked={rights} onChange={e=>setRights(e.target.checked)}/>
            <span>I have permission to share this material. I license my original writing for publication under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</span>
          </label>
          <label><input type="checkbox" checked={screening} onChange={e=>setScreening(e.target.checked)}/>
            <span>I agree to send matched catalogue details, my writing, objection and the first 6,000 characters of my excerpt to OpenAI via Vercel AI Gateway for screening.</span>
          </label>
          <button type="button" className="button" onClick={submit} disabled={!rights||!screening||busy||sending||reading||!!sent||!!attachmentIssue}>
            {sending?"Sending…":"Submit for review"}
          </button>
          {sendError&&<p role="alert">{sendError}</p>}
          <p role="status">{sent&&<>Received for review. Receipt {sent}. <a href="#contributor-access">Check status</a></>}</p>
        </div>
      </fieldset>:identity?.enabled&&!identity.signedIn?<p className="draft-invite">Ready for review? <a href="#contributor-access">Use a passkey to submit your draft.</a></p>:null}
    </form>
  </div>;
}
