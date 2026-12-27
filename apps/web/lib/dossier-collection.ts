import {passageReading} from "./passage-readings";
import {dossierFor,foundations} from "./foundations";
import {debateFor} from "./debates";
import {notesById} from "./words";
import {topics} from "./topics";
import {extended} from "./expanded";
import {byId} from "./report-directory";
import {reportKey} from "./report-path";
import {dossierReports} from "./dossier-reports";
import {evidenceFor} from "./evidence-views";
import {evidenceKey} from "./evidence-search";
import {verseReference} from "./quran-reference";
import cross from "./cross-readings.json";
import notes from "./dossier-notes.json";
import type {VerseStudy} from "./verse-study";

const contexts=new Map(cross.map(r=>[r.id,r]));
const checks=new Map(Object.entries(notes));
const topicById=new Map(topics.map(t=>[t.id,t]));
export const series=[
  ...foundations.map(({id,topic,question})=>({id,topic,question,group:"Foundations"})),
  ...[...cross,...extended.values()].map(({id,question})=>({
    id,topic:topicById.get(id)!,question,group:extended.get(id)?.group??"Quran in context"
  }))
];
export const subjects=Array.from(new Set(series.map(e=>e.group)));
export function searchDossiers(q:string,group:string){
  const v=verseReference(q);
  const terms=evidenceKey(q).split(" ").filter(Boolean);
  return series.filter(({topic,question,id,group:g})=>{
    if(group&&g!==group)return false;
    if(v)return topic.verse===v.surah+":"+v.ayah;
    const word=notesById.get(id);
    const key=evidenceKey([topic.name,id,...topic.aliases,word?.root,word?.form,word?.gloss,
      question,checks.get(id)?.title,g].join(" "));
    return terms.every(term=>key.includes(term));
  });
}

type Ref=VerseStudy["references"][number];
const water:Ref={
  id:"tabari-water-5-412",work:"Al-Ṭabarī · Tārīkh",edition:"Dār al-Maʿārif · Arabic · Najaf Desert Library",
  url:"https://najafdesertlibrary.com/book/%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D8%A7%D9%84%D8%B7%D8%A8%D8%B1%D9%8A-%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D8%A7%D9%84%D8%A3%D9%85%D9%85-%D9%88%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%83-%D8%AF%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D9%81/v/5/p/412",
  locator:"Vol. 5 · p. 412 · report through Ḥumayd ibn Muslim",tradition:"Sunni",checked:"2026-12-27",
  question:"Who ordered the deployment at the water?",
  note:"Abū Mikhnaf cites Sulaymān ibn Abī Rāshid from Ḥumayd ibn Muslim. The narrative distinguishes the governor’s instruction, ʿUmar ibn Saʿd’s dispatch and ʿAmr ibn al-Ḥajjāj’s deployment. This is another edition of the same work."
};
function validPair(refs:Ref[],id:string,verse:string){
  const ibn=refs.find(r=>r.id==="ibn-"+id), nur=refs.find(r=>r.id==="nur-"+id);
  return ibn?.tradition==="Sunni"&&nur?.tradition==="Twelver Shia"&&
    ibn.url==="https://quran.com/"+verse+"/tafsirs/en-tafisr-ibn-kathir"&&
    nur.url==="https://thaqalayn.com/quran/"+verse.replace(":","/")&&
    ibn.locator==="Quran "+verse&&nur.locator==="Quran "+verse;
}
export function collectionDossier(study:VerseStudy){
  const id=study.id, context=contexts.get(id), extra=extended.get(id);
  if(!context&&!extra){
    const first=dossierFor(study);
    return first?{...first,related:first.review.links[0],parent:"",paired:false}:null;
  }
  const check=checks.get(id), word=notesById.get(id), decision=debateFor(study);
  if(!check||!decision||!word||word.verse!==study.edition?.verse||check.revision!==decision.reassessment.revision)return null;
  const paired=!!context||!!extra?.citations.some(r=>r.id==="ibn-"+id||r.id==="nur-"+id);
  if(paired&&!validPair(decision.records,id,word.verse))return null;
  const quran=evidenceFor(study,"quran",decision);
  if(!quran)return null;
  const selected=new Set(decision.further.map(s=>s.id));
  for(const r of decision.records){
    if(!context||r.id==="ibn-"+id||r.id==="nur-"+id)selected.add(r.id);
  }
  // In a context study, the parent's bibliography is available from its own dossier.
  const refs=study.references.filter(r=>selected.has(r.id));
  for(const rec of dossierReports.filter(r=>r.study===id)){
    const key=reportKey(rec.url);
    const row=key&&byId.get(key);
    if(!row||!row.reading||!row.links.some(l=>l.topic.id===id&&l.role==="Dossier comparison"))return null;
    refs.push({...rec,id:row.id,checked:"2026-12-27",question:row.reading.title});
  }
  const comparison=passageReading(id,decision.reassessment.revision);
  const inherited=new Set<string>();
  if(comparison)for(const p of comparison.sources){
    if(p.key&&!byId.get(p.key)?.links.some(l=>l.topic.id===id))return null;
    // An alternate host for a history page or sermon is shown in the passage panel.
    if(refs.some(r=>r.url.split("?")[0]===p.url.split("?")[0]||
      (p.key&&reportKey(r.url)===p.key)))continue;
    if(p.id==="thaqalayn-32-1-67-2"&&refs.some(r=>r.locator.startsWith("Sermon 67")))continue;
    // Some reports recur in the parent's all-evidence list. Preserve that role explicitly.
    if(context&&decision.records.some(r=>r.url===p.url||(p.key&&reportKey(r.url)===p.key)))inherited.add(p.id);
    refs.push({...p,checked:"2026-12-27",question:comparison.fit,note:p.summary});
  }
  if(id==="water-order")refs.push(water);
  const seen=new Set<string>();
  const sources=refs.flatMap(ref=>{
    const key=reportKey(ref.url), unique=key??ref.url;
    if(seen.has(unique))return [];
    seen.add(unique);
    const report=key?byId.get(key):undefined;
    const group=report?ref.tradition+" reports":
      /^(tarikh-|irshad-|nahj-|askari-|tabari-|sahifa-)/.test(ref.id)?"History and studies":"Tafsir";
    return [{ref,report,group,inherited:inherited.has(ref.id),selected:selected.has(ref.id)}];
  });
  const focus=comparison?undefined:sources.find(s=>!s.selected&&s.report?.reading)?.report;
  const review={sunni:context?.sunni??extra!.readings.sunni.reason,
    shia:context?.shia??extra!.readings.shia.reason,alignment:""};
  const test={title:check.title,reading:check.reading,challenge:decision.objection,passages:[] as [string,string][]};
  const verses=[...new Set([...quran.verses,word.parallel])];
  return {study,decision,review,word,test,focus,reading:focus?.reading,sources,verses,paired,
    related:check.related,parent:context?.parent??""};
}
