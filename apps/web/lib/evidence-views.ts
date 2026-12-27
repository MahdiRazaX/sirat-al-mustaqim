import views from "./evidence-views.json";
import type { VerseStudy } from "./verse-study";
import { debateFor } from "./debates";

export const evidenceOptions = [
  ["all","All evidence"],
  ["quran","Quran only"],
  ["sunni","Sunni sources"],
  ["shia","Twelver Shia sources"],
  ["authenticated","Authenticated reports"]
] as const;
export type EvidenceMode = typeof evidenceOptions[number][0];
type Source = VerseStudy["references"][number];
type Decision = NonNullable<ReturnType<typeof debateFor>>;
type Reading = {outcome:string;reason:string};
const earlier:Record<string,{digest:string;also:string[]} & Record<Exclude<EvidenceMode,"all">,Reading>>=views;

// A positive list of individually reviewed records. No inference from mere presence in a library.
const grades:Record<string,string>={
  "tirmidhi-3713":"Darussalam · ṣaḥīḥ",
  "tirmidhi-3786":"Darussalam · ṣaḥīḥ",
  "tirmidhi-3787":"Darussalam · ṣaḥīḥ",
  "tirmidhi-3788":"Darussalam · ṣaḥīḥ. Al-Tirmidhī calls it ḥasan gharīb.",
  "tirmidhi-2999":"Darussalam · ṣaḥīḥ",
  "abudawud-3646":"Al-Albānī · ṣaḥīḥ",
  "abudawud-4284":"Al-Albānī · ṣaḥīḥ",
  "kafi-1-4-64-1":"Al-Majlisī · ṣaḥīḥ on both chains · Mirʾāt 3/213",
  "kafi-126-1":"Al-Majlisī · ṣaḥīḥ · Mirʾāt 6/203",
  "kafi-1-4-126-1":"Al-Majlisī · ṣaḥīḥ · Mirʾāt 6/203",
  "kafi-1-4-82-1":"Al-Majlisī · ṣaḥīḥ · Mirʾāt 4/170",
  "kafi-3-1-19-8":"Al-Behbūdī · ṣaḥīḥ · 1:187. Al-Majlisī gives a ḥasan grade.",
  "kafi-3-1-40-1":"Al-Behbūdī · ṣaḥīḥ · 1:205. Al-Majlisī gives ḥasan or muwaththaq."
};

export function authentication(source:Source){
  const url=new URL(source.url);
  if(url.hostname==="sunnah.com"){
    const match=/^\/(bukhari|muslim)(?:[:/])/.exec(url.pathname);
    if(match && source.id.startsWith(match[1]+"-"))return match[1]==="bukhari"
      ? "Al-Bukhārī · included in his Ṣaḥīḥ" : "Muslim · included in his Ṣaḥīḥ";
  }
  return grades[source.id];
}

export function evidenceFor(study:VerseStudy,mode:EvidenceMode,decision:Decision|null=debateFor(study)){
  if(!decision || decision.digest!==study.edition?.digest || study.id!==study.edition.id)return null;
  const previous=earlier[study.id];
  const row=decision.expansion;
  if(!row && previous?.digest!==decision.digest)return null;
  const verses=[study.surah+":"+study.ayah,...(row?.also??previous.also)];
  const additions=decision.further.map(s=>({...s,question:s.note}));
  if(mode==="all")return {outcome:decision.reassessment.outcome,reason:decision.reassessment.reason,records:[...decision.records,...additions],verses};
  const scoped=study.id.startsWith("context-") ? decision.records.filter(ref=>
    ref.id==="ibn-"+study.id || ref.id==="nur-"+study.id) : decision.records;
  const records:Source[]=[...scoped,...additions].filter(source=>mode==="authenticated" ? Boolean(authentication(source)) :
    mode==="sunni" ? source.tradition==="Sunni" : mode==="shia" && source.tradition==="Twelver Shia");
  const view=(row?.readings??previous)[mode];
  if(!view || !["same","open","reversed"].includes(view.outcome))return null;
  if(mode!=="quran"&&!records.length && view.outcome!=="open")return null;
  // Only directly relevant evidence can change a single-tradition reading.
  const direct=additions.filter(s=>records.some(r=>r.id===s.id) && !s.note.startsWith("Verse locator"));
  const extra=direct.map(s=>s.note).join(" ");
  return {...view,reason:extra?view.reason+" "+extra:view.reason,records,verses:mode==="quran"?verses:[]};
}
