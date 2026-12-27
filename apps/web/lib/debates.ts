import {supplement} from "./reassessment";
import crossReadings from "./cross-readings.json";
import {additionalAssessments,extended} from "./expanded";
import assessments from "./assessments.json";
import comparisons from "./comparisons.json";
import type { VerseStudy } from "./verse-study";

const assessmentsByStudy = new Map([...assessments,...additionalAssessments].map(row=>[row.id,row]));
export type Comparison = typeof comparisons[number];
export const originals = new Map(comparisons.map(c=>[c.id,c]));

interface Debate {
  digest: string;
  question: string;
  winner: string;
  loser: string;
  why: string;
  references: string[];
  review?: Comparison;
  objection?: string;
  test?: string;
}

// A revision is public only against the specific reviewed research edition.
// Context pages retain their separate comparisons and objections.
export const debates: Record<string, Debate> = {
  ...Object.fromEntries([...extended.values()].map(row=>[row.id,{
    digest:row.digest,question:row.question,winner:row.winner,loser:row.loser,why:row.logic,
    objection:row.challenge,test:row.test,references:row.citations.map(ref=>ref.id)
  }])),
  ...Object.fromEntries(crossReadings.map(d=>[d.id,{
    digest:d.digest,question:d.question,winner:d.winner,loser:d.loser,why:d.why,
    objection:d.objection,test:d.test,references:d.refs
  }])),
  ...Object.fromEntries(comparisons.map(c=>[c.id,{
    digest:c.digest,question:c.question,winner:c.winner,loser:c.loser,
    why:c.why,references:c.refs,review:c
  }])),
};

export function debateFor(study: VerseStudy) {
  const debate = debates[study.id];
  const edition = study.edition;
  if (!debate || !edition || edition.id !== study.id || edition.verse !== study.surah+":"+study.ayah ||
      edition.digest !== debate.digest) return null;
  const assessment = assessmentsByStudy.get(study.id);
  if (!assessment || assessment.digest !== edition.digest) return null;
  const records = study.references.filter(ref => debate.references.includes(ref.id) && ref.url && ref.locator);
  if (!debate.references.every(id => records.some(r => r.id === id))
      || !["Sunni", "Twelver Shia"].every(tradition => records.some(r => r.tradition === tradition))) return null;
  const expansion=extended.get(study.id);
  if(expansion && !expansion.citations.every(c=>records.some(r=>r.id===c.id&&r.url===new URL(c.url).href&&
      r.locator===c.locator&&r.tradition===c.tradition&&r.work===c.work&&r.edition===c.edition)))return null;
  const update=supplement(study.id,edition.digest);
  if(!update || !update.further.every(source=>study.references.some(r=>
    r.id===source.id && r.work===source.work && r.edition===source.edition && r.tradition===source.tradition &&
    r.url===source.url && r.locator===source.locator && r.checked===source.checked)))return null;
  const reassessment=update.review;
  const open=reassessment.outcome==="open";
  const revised={...assessment,confidence:open?"Limited":assessment.confidence,logic:reassessment.reason};
  return { ...debate, assessment:revised, reassessment, further:update.further,open,records, expansion, objection:debate.objection ?? edition.challenge,
    test:debate.test ?? edition.test, finding:edition.answer };
}
