import {useState} from "react";
import {SaveButton} from "./reading";
import {Icon} from "./icon";
import Link from "next/link";
import { authentication, evidenceOptions, type EvidenceMode } from "../lib/evidence-views";
import type { VerseStudy } from "../lib/verse-study";
import type { ExtendedStudy } from "../lib/expanded";

export function EvidenceSwitch({mode,select}:{mode:EvidenceMode;select:(mode:EvidenceMode)=>void}){
  return <div className="evidence-switch">
    <div className="scope-select">
      <Icon name="settings"/>
      <select aria-label="Evidence to consider" value={mode} onChange={e=>{
        const option=evidenceOptions.find(([id])=>id===e.target.value);
        if(option)select(option[0]);
      }}>
        {evidenceOptions.map(([id,label])=><option key={id} value={id}>{label}</option>)}
      </select>
    </div>
    <div className="switch-heading"><strong>Test the verdict</strong><Link href="/methodology/#filters">How filters work</Link></div>
    <div className="scope-buttons" role="group" aria-label="Evidence to consider">
      {evidenceOptions.map(([id,label])=><button type="button" key={id} aria-pressed={mode===id}
        onClick={()=>select(id)}>{label}</button>)}
    </div>
  </div>;
}

export function DebateActions({id,mode,summary}:{id:string;mode:EvidenceMode;summary:string}){
  const [status,setStatus]=useState("");
  const [manual,setManual]=useState("");
  async function share(){
    const href=new URL("/mizan/"+id+"/",location.origin);
    if(mode!=="all")href.hash=id+"-view-"+mode;
    const scope=evidenceOptions.find(([value])=>value===mode)?.[1];
    const label=mode==="all"?"Cumulative verdict · All evidence":"Filtered result · "+scope;
    const text=[label,"Ṣirāṭ al-Mustaqīm · AI analysis",summary,href.href].join("\n");
    try{
      if(navigator.share)await navigator.share({text});
      else{await navigator.clipboard.writeText(text);setStatus("Summary and link copied.")}
    }catch(error){
      if(error instanceof Error&&error.name==="AbortError")return;
      setManual(text);
    }
  }
  return <div className="debate-actions">
    <SaveButton id={id}/>
    <button onClick={share}><Icon name="share"/>Share</button>
    <span role="status">{status}</span>
    {manual&&<textarea aria-label="Copy verdict summary" readOnly value={manual} onFocus={e=>e.target.select()}/>}
  </div>;
}

export function FilteredSources({mode,records,verses}:{mode:EvidenceMode;records:VerseStudy["references"];verses:string[]}){
  return <section className="filtered-sources">
    <h3>{mode==="quran"?"Quran passages":"Sources in this view"} ({records.length+verses.length})</h3>
    {mode==="authenticated" && <p className="credit">Only selected reports with an attributed ṣaḥīḥ assessment qualify. The collections and critics use different standards. A grade concerns transmission. It cannot settle meaning on its own.</p>}
    {mode==="quran" ? <nav className="study-links" aria-label="Quran passages">{verses.map(v=>
      <Link key={v} href={"/quran/?ref="+v}>Quran {v}</Link>)}</nav> :
    records.length ? <ul className="proof-list">{records.map(r=><li key={r.id}>
      <span>{r.tradition}</span><div><a href={r.url}>{r.work} · {r.locator}</a>
      {mode==="authenticated" && <p className="credit">{authentication(r)}</p>}</div>
    </li>)}</ul> : <p>No qualifying direct report in this study. Other collections may contain relevant evidence.</p>}
  </section>;
}

const questions=[
  ["imamate","Imamate · 2:124","God grants Abraham leadership. Ibn Kathīr emphasizes Abraham’s example and cites an objection to unjust rulers. Nūr al-Qurʾān reads a divinely conferred office embracing government. Even on that reading, a further source must identify the first holder after Muḥammad."],
  ["wilayah","Wilayah · 5:55","Nūr al-Qurʾān connects giving while bowing with ʿAlī. Ibn Kathīr reads a class of believers. Identifying the donor would still leave the powers and duration of his office to be shown."],
  ["ghadir-khumm","Ghadir Khumm","Al-Tirmidhī 3713 gives the mawlā formula. Report 3712 adds continuing authority in a complaint setting. Al-Amālī 26:2 gives the succession interpretation. The question is which part goes back to the public declaration."],
  ["thaqalayn","Thaqalayn","Al-Tirmidhī 3788 supports learning from the Household alongside the Book. Muslim 2408a emphasizes responsibility toward the family. A collective duty needs a further argument to identify a single immediate ruler."],
  ["manzilah","Manzilah","Bukhārī 4416 places the deputyship at Tabuk. Maʿānī 1:30:1 attributes a posthumous extension to Jābir. A temporary commission can show fitness without fixing a later term."],
  ["mubahilah","Mubahilah · 3:61","Muslim 2404d places ʿAlī in the delegation. The debate in ʿUyūn 1:2:23:1 locates him under selves. That gives exceptional standing in a theological challenge."],
  ["succession","The family summons · 26:214","Nūr al-Qurʾān preserves express language of succession. A family address could inaugurate a wider office. The key questions are the transmission of the title and whom it bound."],
  ["prayer-leadership","Abū Bakr and the final prayers","Bukhārī 678 supports a choice to lead worship. Muslim 418a describes a service where Abū Bakr follows the Prophet. Apply the same test as at Tabuk. Service during a lifetime alone cannot confer office after death."],
  ["last-document","A proposed document","Muslim 2387 suggests a preference for Abū Bakr. An intention to write is weaker than an enacted appointment. A preference could coexist with a choice for the community."],
  ["saqifah","Saqifah · 42:38","Bukhārī 7218 preserves ʿUmar’s understanding that the choice was left open. Bukhārī 6830 and 4240–41 preserve disagreement and exclusion. Sermon 67 contests the kinship argument. Majority action cannot decide whether an earlier obligation existed."]
];

export function ExpandedComparison({entry}:{entry:ExtendedStudy}){
  return <>
    <section className="comparison-panel" aria-label="Two traditions">
      <h3>Read the cases side by side</h3>
      <div className="two-readings">
        <section><h4>Sunni evidence</h4><p>{entry.readings.sunni.reason}</p></section>
        <section><h4>Twelver Shia evidence</h4><p>{entry.readings.shia.reason}</p></section>
      </div>
    </section>
    {entry.id==="prophetic-choice" && <section className="succession-path">
      <h3>How the arguments fit together</h3>
      <p>Apply the same standard to both candidates. Separate an assignment during life, a duty of allegiance and a binding choice for the first vacancy. Each link opens the underlying debate.</p>
      {questions.map(([id,label,detail])=><section key={id}>
        <h4><Link prefetch={false} href={"/mizan/"+id+"/"}>{label} →</Link></h4><p>{detail}</p>
      </section>)}
      <p className="position-note">The most important difference is how much weight to give the Imams’ transmitted explanations of prophetic intent. Neither a count of favourable passages nor later political success decides that question.</p>
    </section>}
    {entry.group==="Karbala and the Umayyads" && <nav className="study-links">
      <Link href="/turath/history/#karbala">Karbala in Turath</Link>
      <Link href="/people/husayn/">Biography of Imam al-Ḥusayn</Link>
      <Link href="/timeline/#event-9">Timeline · 680</Link>
    </nav>}
    <nav className="study-links" aria-label="Quranic context">
      {[entry.verse,...entry.also].map(v=><Link key={v} href={"/quran/?ref="+v}>Quran {v}</Link>)}
    </nav>
  </>;
}
