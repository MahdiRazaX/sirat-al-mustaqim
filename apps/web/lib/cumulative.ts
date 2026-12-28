import {createHash} from "node:crypto";
import type {collectionDossier} from "./dossier-collection";
import {passageReading} from "./passage-readings";
import reviews from "./cumulative.json";

type Dossier=NonNullable<ReturnType<typeof collectionDossier>>;
const notes=new Map(reviews.map(note=>[note.id,note]));
export const statuses=["Open","Narrowed","Upheld"];
export const reviewPath="/mizan/review/";

// Server only. Omit display labels derived differently by the catalogue and reader.
export function evidenceDigest(d:Dossier){
  const b=d.decision;
  const refs=d.sources.map(({ref:r,report})=>[r.id,r.tradition,r.work,r.edition,r.locator,
    r.url,r.checked,r.note,r.transmission,report?.reading]);
  const parts=[d.study.id,b.digest,b.reassessment,b.question,b.winner,b.loser,b.objection,
    b.test,d.word,d.test,d.review,refs,passageReading(d.study.id,b.reassessment.revision)];
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}

export function cumulative(d:Dossier){
  const note=notes.get(d.study.id);
  if(!note||!statuses.includes(note.status)||note.pin!==evidenceDigest(d))return null;
  const evidence=note.refs.flatMap(id=>d.sources.filter(s=>s.ref.id===id).map(s=>s.ref));
  if(evidence.length!==note.refs.length||!["Sunni","Twelver Shia"].every(t=>evidence.some(r=>r.tradition===t)))return null;
  return {...note,evidence};
}
