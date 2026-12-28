import {createHash} from "node:crypto";
import {chainReading} from "./chain-reading";
import {collection,type Entry,type Query} from "./research";
import {series} from "./dossier-collection";

export const reviewHome="/scholarship/";
export const briefPath=(id:string)=>reviewHome+id+"/";
export function briefFor(row:Entry){
  const {note,id,topic,dossier:d}=row;
  const chain=chainReading(note)?.card;
  const data={
    id,title:topic.name,verse:topic.verse,related:!!topic.related,question:d.decision.question,
    edition:d.study.edition?.digest,issued:d.study.edition?.issued,method:d.study.method,
    evidencePin:note.pin,status:note.status,reason:note.reason,
    sunni:d.review.sunni,shia:d.review.shia,objection:d.test.challenge,test:d.decision.test,
    chain:chain&&{title:chain.title,result:chain.result,overlap:chain.overlap,test:chain.test},
    references:note.evidence.map(({id,work,edition,locator,tradition,url,checked})=>
      ({id,work,edition,locator,tradition,url,checked}))
  };
  const revision=createHash("sha256").update(JSON.stringify(data)).digest("hex");
  return {...data,revision};
}
export type Brief=ReturnType<typeof briefFor>;
export async function currentBrief(id:string){
  if(!series.some(e=>e.id===id))return null;
  const [row]=await collection(id);
  return row?briefFor(row):null;
}
export function correction(b:Brief,q:Query){
  if(q.study!==b.id||q.review!==b.revision||q.source!==undefined)return null;
  const refs=b.references.filter(r=>r.id===q.cite);
  if(refs.length!==1)return null;
  const r=refs[0];
  return {citation:{title:r.work,author:"",edition:r.edition,locator:r.locator,url:r.url},
    context:"Review of "+b.id+" · source "+r.id+" · revision "+b.revision};
}
export const pinned=(b:Brief)=>briefPath(b.id)+"?rev="+b.revision;
export const correctionPath=(b:Brief,cite:string)=>"/contribute/?"+new URLSearchParams({study:b.id,review:b.revision,cite});

export function worksheet(b:Brief){
  return [
    "Ṣirāṭ al-Mustaqīm · Independent review worksheet",
    "Public AI analysis from a Twelver Shia perspective. Independent review pending.",
    "This private worksheet records no endorsement. No response is sent.",
    b.title+" · "+(b.related?"Related Quran passage ":"Quran ")+b.verse,b.question,
    "Study "+b.id+"\nRevision "+b.revision+"\n"+pinned(b),
    "Sunni reading\n"+b.sunni,"Twelver Shia reading\n"+b.shia,
    "Cumulative AI finding · "+b.status+"\n"+b.reason,
    "Objection\n"+b.objection,"Evidence that could change the reading\n"+b.test,
    ...(b.chain?[b.chain.title+"\n"+b.chain.result+"\n"+b.chain.overlap+"\n"+b.chain.test]:[]),
    "Key references cited in this finding",
    ...b.references.map((r,i)=>[i+1+". "+r.work+" · "+r.id,r.tradition+" · "+r.edition,r.locator,r.url].join("\n")),
    "Your assessment",
    "Name, relevant expertise, tradition or method, conflicts and date\n__________",
    "Which claim did you check? Record the reference number, exact wording and edition.\n__________",
    "Which witnesses depend on the same account? What remains uncertain?\n__________",
    "Give the strongest competing reading and its sources.\n__________",
    "What should be kept, narrowed, corrected or left open? Give reasons and proposed wording.\n__________",
    "Keep your notes private unless you choose to share them. Declare conflicts before any formal review."
  ].join("\n\n")+"\n";
}
