"use client";

import {useState} from "react";
import {westernDigits} from "../lib/quran-reference";
type Choice={id:string;label:string;group:string;keys:string};
const fold=(s:string)=>westernDigits(s).normalize("NFD").toLowerCase().replace(/[\p{M}ʿʾ’']/gu,"");
export function PickStudy({rows,id,mode}:{rows:Choice[];id:string;mode:string}){
  const [q,search]=useState("");
  const [expanded,setExpanded]=useState(false);
  const [active,choose]=useState(id);
  const choices=rows.filter(t=>fold(q.trim()).split(/\s+/).every(w=>fold(t.label+" "+t.group+" "+t.keys).includes(w)));
  const selected=choices.some(c=>c.id===active)?active:choices[0]?.id??"";
  const groups=[...new Set(choices.map(t=>t.group))];
  return <div className="change-study" data-open={expanded||!rows.some(r=>r.id===id)}>
    {rows.some(r=>r.id===id)&&<button type="button" aria-expanded={expanded} aria-controls="study-picker" onClick={()=>setExpanded(!expanded)}>{expanded?"Close study selector":"Change study"} <span aria-hidden="true">{expanded?"−":"+"}</span></button>}
    <form id="study-picker" className="rp-picker" action="/research/" method="get">
    <input type="hidden" name="view" value="compare"/>
    {mode!=="all"&&<input type="hidden" name="mode" value={mode}/>}
    <label>Find a study<input type="search" maxLength={90} dir="auto" value={q} onChange={e=>search(e.target.value)} placeholder="3:61, Ghadir, Karbala…"/></label>
    <label><span aria-live="polite">{choices.length} {choices.length===1?"study":"studies"}</span>
      <select name="study" value={selected} onChange={e=>choose(e.target.value)} disabled={!selected}>
        {!selected&&<option value="">No matches</option>}
        {groups.map(g=><optgroup key={g} label={g}>{choices.filter(t=>t.group===g).map(t=>
          <option key={t.id} value={t.id}>{t.label}</option>)}</optgroup>)}
      </select>
    </label>
    <button className="rp-action" disabled={!selected}>Compare</button>
  </form></div>;
}
