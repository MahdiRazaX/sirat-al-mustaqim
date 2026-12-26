import studies from "./expanded-studies.json";

export type ExtendedStudy = typeof studies[number];
export const extended = new Map(studies.map(row=>[row.id,row]));
export const groups = Array.from(new Set(studies.map(row=>row.group)));

export function editionFor(row:ExtendedStudy){
  const {id,verse,digest,issued,question,citations,challenge,test,evidence,winner,logic}=row;
  return {id,claim:winner,verse,digest,issued,method:"AI comparison v1",
    analysis:{answer:logic,challenge,test,scope:"original-analysis-links-only",
      model:"OpenAI Codex · GPT-6 · comparative analysis and AI self-review"},
    evidence,question,citations};
}

export const additionalEditions=studies.map(editionFor);

export const additionalAssessments=studies.map(row=>({
  id:row.id,digest:row.digest,confidence:row.confidence,
  quran:row.readings.quran.reason,reports:row.readings.authenticated.reason,
  independence:row.independence,history:row.history,logic:row.logic
}));
