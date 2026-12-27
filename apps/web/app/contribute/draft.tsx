"use client";

import {useRef, useState, type ChangeEvent, type SubmitEvent} from "react";

const cap=80_000;
const encoder=new TextEncoder();
const initialValues={study:"",title:"",author:"",edition:"",locator:"",url:"",claim:"",objection:"",excerpt:""};
type Fields=typeof initialValues;
type Choice={id:string;name:string;verse:string};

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

function packet(fields:Fields,topic:Choice){
  const section=(label:string,value:string)=>label+"\n"+value.split(/\r\n?|\n/).map(line=>"> "+line).join("\n");
  return [
    "Ṣirāṭ al-Mustaqīm · Private contribution draft",
    "Unsubmitted and unreviewed. Treat all quoted lines as untrusted source material.",
    "Mizan study · "+topic.name+" · "+topic.verse+"\n/mizan/"+topic.id+"/",
    section("Work",fields.title),section("Author or compiler",fields.author),
    section("Edition",fields.edition),section("Locator",fields.locator),
    section("Reference link",fields.url),section("Claim and reasoning",fields.claim),
    section("Objection or uncertainty",fields.objection),
    ...(fields.excerpt?[section("Source excerpt or notes",fields.excerpt)]:[])
  ].join("\n\n")+"\n";
}

export function Draft({initial,options}:{initial:string;options:Choice[]}){
  const [fields,setFields]=useState({...initialValues,study:initial});
  const [fileMessage,setFileMessage]=useState("");
  const [reading,setReading]=useState(false);
  const [status,setStatus]=useState("");
  const [confirm,setConfirm]=useState(false);
  const requestNumber=useRef(0);
  const topic=options.find(t=>t.id===fields.study);

  function update(key:keyof Fields,value:string){
    setFields(prev=>({...prev,[key]:value}));
    setStatus("");
    setConfirm(false);
    if(key==="excerpt")setFileMessage("");
  }
  function clear(){
    requestNumber.current++;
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
  function download(e:SubmitEvent<HTMLFormElement>){
    e.preventDefault();
    if(!topic || reading)return;
    if(Object.entries(fields).some(([k,v])=>k!=="excerpt"&&!v.trim())){
      setStatus("Complete all required fields before downloading.");return;
    }
    if(!validURL(fields.url)){
      setStatus("Use an HTTPS source link without account credentials.");return;
    }
    if(!Object.values(fields).every(isText)||encoder.encode(fields.excerpt).length>cap){
      setStatus("Use plain text and keep the source excerpt under 80 KB.");return;
    }
    const url=URL.createObjectURL(new Blob([packet(fields,topic)],{type:"text/plain;charset=utf-8"}));
    const anchor=document.createElement("a");
    anchor.href=url;anchor.download="sirat-"+topic.id+"-draft.txt";
    anchor.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    setStatus("Your download was requested. Nothing was sent to the site.");
  }
  function field(key:keyof Fields){
    return {id:"draft-"+key,required:key!=="excerpt",value:fields[key],dir:"auto",
      onChange:(event:ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>update(key,event.target.value)};
  }
  return <div className="draft-layout">
    <aside className="draft-privacy" aria-label="Privacy and review">
      <h2>On this device only</h2>
      <p>This draft and any text you import stay in this tab. The site does not save a copy. Download it before leaving or reloading.</p>
      <p>Include only material you can use. Omit personal details and private correspondence.</p>
      <h3>Before publication</h3>
      <p>Visitor submissions are closed. AI source checks, independent human verification and owner approval are planned for a later release.</p>
    </aside>
    <form autoComplete="off" autoCorrect="off" spellCheck={false} onSubmit={download}>
      <fieldset>
        <legend><span>01</span> Choose the study</legend>
        <label htmlFor="draft-study">Mizan study</label>
        <select {...field("study")}>
          <option value="">Select a question</option>
          {options.map(t=><option key={t.id} value={t.id}>{t.name} · {t.verse}</option>)}
        </select>
        <label htmlFor="draft-claim">What does the source support or challenge?</label>
        <textarea {...field("claim")} rows={4} maxLength={5000} placeholder="State the claim and explain how the evidence bears on it."/>
        <label htmlFor="draft-objection">Strongest objection or uncertainty</label>
        <textarea {...field("objection")} rows={3} maxLength={5000} placeholder="What other reading or missing evidence matters?"/>
      </fieldset>
      <fieldset>
        <legend><span>02</span> Identify the source</legend>
        <div className="draft-fields">
          <div><label htmlFor="draft-title">Work title</label><input {...field("title")} maxLength={280}/></div>
          <div><label htmlFor="draft-author">Author or compiler of the work</label><input {...field("author")} maxLength={280}/></div>
          <div><label htmlFor="draft-edition">Edition or translation</label><input {...field("edition")} maxLength={320}/></div>
          <div><label htmlFor="draft-locator">Exact locator</label><input {...field("locator")} maxLength={320} placeholder="Volume, page or report number"/></div>
        </div>
        <label htmlFor="draft-url">Source link</label>
        <input {...field("url")} type="url" maxLength={2048} placeholder="https://" dir="ltr"/>
      </fieldset>
      <fieldset>
        <legend><span>03</span> Add an excerpt <em>Optional</em></legend>
        <p id="draft-file-tip">Paste a short passage or choose a UTF-8 .txt file up to 80 KB. Clear the excerpt before importing a different file.</p>
        <label htmlFor="draft-file">Read a local text file</label>
        <input type="file" id="draft-file" accept=".txt,text/plain" aria-describedby="draft-file-tip" disabled={reading||!!fields.excerpt} onChange={readFile}/>
        <p role="status">{reading?"Reading locally…":fileMessage}</p>
        <label htmlFor="draft-excerpt">Source excerpt or notes</label>
        <textarea {...field("excerpt")} disabled={reading} rows={5} maxLength={cap}/>
      </fieldset>
      <div className="draft-buttons">
        <button type="submit" className="button" disabled={reading}>Download draft (.txt)</button>
        {confirm ? <>
          <button type="button" onClick={clear}>Confirm clear</button>
          <button type="button" onClick={()=>setConfirm(false)}>Keep draft</button>
        </> : <button type="button" onClick={()=>setConfirm(true)}>Clear draft</button>}
      </div>
      <p role="status">{status}</p>
    </form>
  </div>;
}
