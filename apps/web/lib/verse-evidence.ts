import {finalRegisterReportAudits} from "./final-register-report-audits";
import {successionVerseReportAudits} from "./succession-verse-report-audits";
import {earlyHistoryReportAudits} from "./early-history-report-audits";
import {successionPrayerAudits} from "./succession-prayer-audits";
import {contextReportAudits} from "./context-report-audits";
import {trustsInheritanceAudits} from "./trusts-inheritance-report-audits";
import {ablutionAudits} from "./ablution-report-audits";
import {thematicAudits} from "./thematic-report-audits";
import {publishedStudies,grade} from "./archive-records";
import {authentication} from "./evidence-views";
import {debateFor} from "./debates";
import type {VerseStudy} from "./verse-study";
import {reportPairs} from "./report-pairs";
import {topics} from "./topics";
import {studies as themes} from "./theme-studies";
import {chapters} from "./chapters";
import reportContextNotes from "./report-context-tafsir.json";
import biographyContextNotes from "./biography-context-tafsir.json";
import calendarContextNotes from "./calendar-context-tafsir.json";
import prophetEvidenceNotes from "./prophet-evidence-tafsir.json";
import dalalahContextNotes from "./dalalah-context-tafsir.json";
import {guides} from "./word-guides";
import {termPath} from "./words";
import {evidenceItems} from "./prophet-evidence";
import {readingPaths} from "./prophet-paths";
import {observances} from "./prophet-observances";
import notes from "./tafsir-readings.json";
import imamNotes from "./imam-tafsir-readings.json";
import imamContextNotes from "./imam-context-tafsir.json";
import bookContextNotes from "./book-context-tafsir.json";
import prophetContextNotes from "./prophet-context-tafsir.json";
import narrativeContextNotes from "./narrative-context-tafsir.json";
import {quranStories,storyPath,biographyIdForStory} from "./quran-stories";
import {prophetRecords} from "./prophet-records";
import originalBooks from "./turath-books.json";
import {imamVerseProvenance} from "./imam-verse-provenance";
import thematicNotes from "./thematic-tafsir-readings.json";
import {devotionAudits} from "./devotion-report-audits";
import {trustAudits} from "./trust-report-audits";

export interface CloseReading {
 checked?:string;editionNote?:string;title:string;context:string;sunni:string;shia:string;test:string;
 sources:{name:string;url:string;locator:string}[];
 related?:{label:string;href:string}[];
 supplementalContext?:{id:string;checked:string;note:string}[];
}
export const notesByVerse:Record<string,CloseReading>={...notes,...imamNotes,...thematicNotes,...imamContextNotes,...bookContextNotes,...prophetContextNotes,...narrativeContextNotes,...reportContextNotes,...biographyContextNotes,...calendarContextNotes,...prophetEvidenceNotes,...dalalahContextNotes};
// These are editorial lexical comparisons, not reported occasions of revelation.
export const dalalahContextRefs=new Set(Object.values(guides).flatMap(guide=>guide.context.map(([ref])=>ref)));
for(const [id,guide] of Object.entries(guides))for(const [ref] of guide.context){
 const note=notesByVerse[ref];
 const href=termPath(id)+"#uses";
 if(note&&!note.related?.some(link=>link.href===href))notesByVerse[ref]={...note,related:[...(note.related??[]),{label:"Dalālah · "+guide.heading,href}]};
}
// A connection leads to the particular evidence question, never to a claim that
// a prophet's narrative refers to a later historical event or proves a report.
for(const evidence of evidenceItems)for(const ref of evidence.verses){
 const note=notesByVerse[ref];
 const path=readingPaths.find(p=>p.evidence.includes(evidence.id));
 const href="/prophets/husayn/?"+(path?"path="+path.id+"&":"")+"evidence="+evidence.id+"#"+evidence.id;
 if(note&&!note.related?.some(x=>x.href===href))notesByVerse[ref]={...note,related:[...(note.related??[]),{label:evidence.kind+" · "+evidence.title,href}]};
}
// Calendar associations give context, not an identification of an occasion of revelation or proof of a date.
for(const occasion of observances)for(const ref of occasion.verses??[]){
 const note=notesByVerse[ref];
 const href="/calendar/readings/?event="+encodeURIComponent(occasion.id);
 if(note&&!note.related?.some(x=>x.href===href))notesByVerse[ref]={...note,related:[...(note.related??[]),{label:"Calendar context · "+occasion.title,href}]};
}
// Focal story links are editorial navigation, not reports on the occasion of revelation.
// Explicitly map both pre-existing biography slugs rather than returning a broken link.
for(const story of quranStories){
 const note=notesByVerse[story.focus];
 if(!note)continue;
 const related=(note.related??[]).filter((link,i,all)=>all.findIndex(l=>l.href===link.href)===i);
 const href=storyPath(story.id);
 if(!related.some(l=>l.href===href))related.push({label:"Quran narrative · "+story.title,href});
 const biography=prophetRecords.find(p=>p.id===biographyIdForStory(story.id));
 if(biography){
  const life="/prophets/"+biography.id+"/";
  if(!related.some(l=>l.href===life))related.push({label:"Life of the prophet · "+biography.name,href:life});
 }
 notesByVerse[story.focus]={...note,related};
}
// The original book guide's selected passages are editorial reading links, not transmission claims.
for(const guide of originalBooks)for(const ref of guide.verses){
 const note=notesByVerse[ref];
 const href="/turath/reading/"+guide.id+"/";
 if(note&&!note.related?.some(x=>x.href===href))notesByVerse[ref]={...note,related:[...(note.related??[]),{label:"Original book guide · "+guide.title,href}]};
}
// Preserve a single reverse link per Imam, with the specific source relationship.
for(const [id,rows] of Object.entries(imamVerseProvenance)){
 for(const row of rows){
  const note=notesByVerse[row.ref];
  const href="/book/imams/#"+id;
  if(note)notesByVerse[row.ref]={...note,related:[...(note.related??[]).filter(x=>x.href!==href),{label:"Quran and the Twelve Imams · "+row.relation,href}]};
 }
}
// Link these dated report-specific readings from their associated verse without treating them as approved Mizan evidence.
for(const [id,audit] of [...thematicAudits,...devotionAudits,...ablutionAudits,...trustsInheritanceAudits,...contextReportAudits,...successionPrayerAudits,...earlyHistoryReportAudits,...successionVerseReportAudits,...finalRegisterReportAudits,...trustAudits.filter(([id])=>id==="thaqalayn-1-4-59-1")]){
 for(const ref of [audit.context.verse,...(audit.relatedVerses??[])]){
 const note=notesByVerse[ref];
 const href="/turath/reports/"+id+"/";
 if(note&&!note.related?.some(r=>r.href===href))notesByVerse[ref]={...note,related:[...(note.related??[]),{label:"Transmission audit · "+audit.title,href}]};
 }
}
const ablutionNote=notesByVerse["5:6"];
if(ablutionNote) notesByVerse["5:6"]={...ablutionNote,related:[...(ablutionNote.related??[]),{label:"All 5:6 transmission comparisons",href:"/turath/reports/?q=5%3A6&study=wudu-feet&level=notes#reports-found"}]};
const pairs=reportPairs();
const approvedHost=(url:string)=>["thaqalayn.com","sunnah.com"].includes(new URL(url).hostname);

export function atVerse(study:VerseStudy,ref:string){
 if(ref!==study.surah+":"+study.ayah)return null;
 const decision=debateFor(study);
 if(!decision)return null;
 const pair=["ibn-"+study.id,"nur-"+study.id].map(id=>decision.records.find(r=>r.id===id));
 if(study.id.startsWith("context-")&&(!pair[0]||!pair[1]))return null;
 const direct=pair[0]&&pair[1]?[pair[0],pair[1]]:[];
 const extra=decision.further.filter(s=>s.kind==="Tafsir");
 const notes=study.references.filter(s=>!direct.includes(s)&&!extra.some(x=>x.id===s.id)
  &&/Ibn Kathīr|Nūr al-Qurʾān|Light of the Quran|An Enlightening Commentary/.test(s.work));
 const reports=study.references.filter(r=>approvedHost(r.url)).map(r=>({...r,grade:grade(r.id)??authentication(r)}));
 return {id:study.id,question:decision.question,context:decision.assessment.quran,
  reading:decision.reassessment.reason,challenge:decision.objection,test:decision.test,
  reportNote:decision.assessment.reports,overlap:decision.assessment.independence,
  direct,extra,notes,reports,pairs:pairs.filter(p=>p.topic.id===study.id)};
}
export type StudyEvidence=NonNullable<ReturnType<typeof atVerse>>;

export function verseEvidence(data:{studies:unknown;editions?:unknown},ref:string){
 return publishedStudies(data).flatMap(s=>{
  const row=atVerse(s,ref);
  return row?[row]:[];
 });
}

export function verseIndex(){
 const keys=new Set([...Object.keys(notesByVerse),...topics.map(t=>t.verse),...themes.flatMap(s=>s.verses)]);
 return [...keys].map(ref=>{
  const [s,a]=ref.split(":").map(Number);
  const questions=topics.filter(t=>t.verse===ref);
  const readings=themes.filter(t=>t.verses.includes(ref));
  const note=notesByVerse[ref];
  return {ref,s,a,surah:chapters[s-1].name,questions,readings,note,href:"/quran/"+s+"/"+a+"/#tafsir"};
 }).sort((a,b)=>a.s-b.s||a.a-b.a);
}
