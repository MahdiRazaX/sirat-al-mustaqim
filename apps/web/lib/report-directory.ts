import {reportKey} from "./report-path";
import {routeGapReviews} from "./report-route-gaps";
import {gradeKind,gradeKinds,gradeChecks} from "./report-grading-evidence";
import {arabicReportChecks} from "./arabic-report-checks";
import {ablutionReportLocations} from "./ablution-report-audits";
import {thematicReportLocations} from "./thematic-report-audits";
import {allegianceReportLocations} from "./allegiance-report-audits";
import {accountabilityReportLocations} from "./accountability-report-audits";
import {practiceReportLocations} from "./practice-report-audits";
import {justiceReportLocations} from "./justice-report-audits";
import {passages} from "./passage-readings";
import baseLocations from "./report-register.json";
import {intercessionReportLocations} from "./intercession-report-audits";
import {mawaddahReportLocations} from "./mawaddah-report-audits";
import {trustReportLocations} from "./trust-report-audits";
import {manzilahReportLocations} from "./manzilah-report-audits";
import {mubahalahReportLocations} from "./mubahalah-report-audits";
import {mahdiReportLocations} from "./mahdi-report-audits";
import { readings } from "./report-notes";
import {transmissionAudits} from "./report-transmission-audits";
import { evidenceKey } from "./evidence-search";
import { topics } from "./topics";
import { verseReference, westernDigits } from "./quran-reference";

const locations=[...baseLocations,...[...trustReportLocations,...mawaddahReportLocations,...manzilahReportLocations,...mahdiReportLocations,...mubahalahReportLocations,...intercessionReportLocations,...justiceReportLocations,...practiceReportLocations,...accountabilityReportLocations,...allegianceReportLocations,...thematicReportLocations,...ablutionReportLocations].filter(r=>!baseLocations.some(b=>b.id===r.id))];
const byStudy=new Map(topics.map(topic=>[topic.id,topic]));
export const reports=locations.map(record=>{
  const passage=passages.get(record.id);
  const reading=readings.get(record.id);
  const audit=transmissionAudits.get(record.id);
  const arabicCheck=arabicReportChecks.get(record.id);
  const routeGapReview=routeGapReviews[record.id];
  const links=record.links.map(({study,role})=>({topic:byStudy.get(study)!,role}));
  const routes=audit?.routes??reading?.routes??record.routes;
  const grade=gradeChecks[record.id]?.grade||(audit??reading)?.grade||record.assessment||passage?.grade;
  const grading=gradeKind(record.id);
  const gradeCheck=gradeChecks[record.id];
  const label=record.work+" · "+record.locator;
  const key=evidenceKey([record.id,record.url,label,passage?.term,passage?.kind,passage?.summary,passage?.route.join(" "),reading?.terms,reading?.title,reading?.focus,audit?.terms,audit?.arabicLocator,arabicCheck?.locator,audit?.title,audit?.focus,
    routes.flat().join(" "),...links.map(l=>l.topic.name+" "+l.topic.id)].join(" "));
  return {...record,passage,links,routes,label,key,reading,audit,arabicCheck,grade,grading,gradeCheck,routeGapReview};
}).sort((a,b)=>Number(!!(b.reading||b.audit))-Number(!!(a.reading||a.audit))||a.work.localeCompare(b.work,"en"));
export type ReportPage=typeof reports[number];
export const byId=new Map(reports.map(r=>[r.id,r]));
export function findReports(text:string,tradition:string,study:string,level:string){
  const exact=reportKey(text.trim());
  const ref=verseReference(text);
  const pointer=/^([0-9]+\/[0-9]+\/[0-9]+\/[0-9]+)\/?$/.exec(westernDigits(text.trim()));
  const number=/^\d+[a-z]?$/.test(westernDigits(text.trim()).toLowerCase());
  const terms=evidenceKey(text).split(" ").filter(Boolean);
  return reports.filter(r=>(!tradition||tradition===r.tradition) &&
    (!study||r.links.some(l=>l.topic.id===study)) &&
    (level!=="passages"||hasArabicPassage(r)) && (level!=="notes"||r.reading||r.audit) && (level!=="chains"||r.routes.length) &&
    (level!=="missing-chains"||!r.routes.length) && (level!=="missing-passages"||!hasArabicPassage(r)) && (level!=="missing-grades"||!hasGradingAttribution(r)) &&
    (level!=="without-individual-grade"||r.grading!=="named-grade") &&
    (!Object.hasOwn(gradeKinds,level)||level===r.grading) &&
    (exact?r.id===exact:pointer?r.id==="thaqalayn-"+pointer[1].replaceAll("/","-"):
      number?r.id.endsWith("-"+terms[0]):
      ref?r.audit?.context.verse===ref.surah+":"+ref.ayah||r.audit?.relatedVerses?.includes(ref.surah+":"+ref.ayah)||r.links.some(l=>l.topic.verse===ref.surah+":"+ref.ayah):terms.every(t=>r.key.includes(t))));
}

// A documented grading gap is not itself a grading or collection attribution.
export function hasGradingAttribution(r:ReportPage){
 return r.grading==="named-grade"||r.grading==="collection"||r.grading==="chain-status";
}

export function hasArabicPassage(r:ReportPage){
 return Boolean(r.passage||r.audit?.arabicLocator||r.arabicCheck);
}
