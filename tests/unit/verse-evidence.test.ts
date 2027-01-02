import {createHash} from "node:crypto";
import {validUpdates} from "../../apps/web/lib/research-updates";
import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {publishedStudies} from "../../apps/web/lib/archive-records";
import {studySources} from "../../apps/web/lib/reassessment";
import {atVerse,notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import {debates} from "../../apps/web/lib/debates";
import {reportPairs} from "../../apps/web/lib/report-pairs";
import {chapters} from "../../apps/web/lib/chapters";
import {studies} from "../../apps/web/lib/theme-studies";
import supplemental from "../../apps/web/lib/supplemental-sources.json";
import imamNotes from "../../apps/web/lib/imam-tafsir-readings.json";
import thematicNotes from "../../apps/web/lib/thematic-tafsir-readings.json";
import previousNotes from "../../apps/web/lib/tafsir-readings.json";

test("the tafsir index counts each focal verse once and distinguishes related passages",()=>{
 const rows=verseIndex();
 assert.equal(new Set(rows.map(r=>r.ref)).size,rows.length);
 assert.equal(rows.flatMap(r=>r.questions).length,100);
 assert.equal(rows.filter(r=>r.questions.length).length,82);
 assert.equal(rows.filter(r=>r.note).length,448);
 assert.equal(rows.flatMap(r=>r.readings.filter(t=>t.verses[0]===r.ref)).length,studies.length);
 for(const r of rows){
  assert.ok(r.a>=1&&r.a<=chapters[r.s-1].ayahCount,r.ref);
  assert.equal(r.href,"/quran/"+r.s+"/"+r.a+"/#tafsir");
 }
 for(const [verse,item] of Object.entries(notesByVerse)){
  assert.ok(item.sunni&&item.shia&&item.test&&item.context&&item.title);
  const pairOnly=new Set(["5:90","6:145","22:30","48:28","2:233","16:64","25:35","7:160","18:97","50:36","42:42","6:164","18:47","67:8","33:15","72:14","53:26","112:4","38:34","13:40","58:4","6:153","24:15","11:114","39:54","6:130","7:23","24:61","9:71","47:11","8:40","6:165","2:22","28:41","11:17","2:2","3:1","31:1","42:2","2:4","28:7","7:69","7:73","7:82","11:71","12:86","12:4","21:83","7:85","21:85","38:23","27:19","37:125","6:86","19:25","27:32","2:259","18:95","18:35","28:77","105:1","85:7","36:20","7:164","16:90","11:73","59:7","15:9","4:46","16:125","8:61","3:169","48:18","37:102","37:107","3:123","8:9","2:251","5:27","6:87","7:124","7:125","7:126","11:54","11:55","11:56","11:84","11:85","19:3","21:84","27:18","37:112","37:123","37:130","66:10","73:2","91:12","91:13","91:14","2:283","4:25","6:128","8:1","65:6","7:188","4:158","33:4","4:98","5:2","4:69","50:16","17:24","4:23","4:11","69:45","3:101","8:75","9:100"]);
  assert.ok(item.sources.length>=(pairOnly.has(verse)?2:3),verse); // Do not pad a direct comparison with an unrelated report.
  const arabicKsu=new Set(["5:90","6:145","22:30","48:28","2:233","16:64","25:35","7:160","4:94","42:42","6:164","18:47","67:8","33:15","72:14","53:26","112:4","58:4","6:153","24:15","33:53","11:114","39:54","6:130","7:23","24:61","9:71","47:11","8:40","6:165","2:22","28:41","11:17","2:283", "4:25", "6:128", "8:1", "65:6", "7:188", "4:158", "33:4", "4:98", "5:2", "4:69", "50:16", "17:24", "4:23", "4:11", "69:45", "3:101", "8:75", "9:100", "60:8"]);
  assert.equal(new URL(item.sources[0].url).hostname,verse==="21:86"?"almiras.org":arabicKsu.has(verse)?"quran.ksu.edu.sa":"quran.com");
  assert.ok(new URL(item.sources[1].url).hostname==="al-islam.org" || (verse==="19:14"&&item.sources[1].url==="https://thaqalayn.com/quran/19/15") || (verse==="19:3"&&item.sources[1].url==="https://thaqalayn.com/quran/19/2") || (verse==="38:48"&&item.sources[1].url==="https://thaqalayn.com/quran/38/47") || item.sources[1].url==="https://thaqalayn.com/quran/"+verse.replace(":","/"),verse);
  for(const link of item.sources)assert.ok(link.name&&link.locator&&new URL(link.url).protocol==="https:");
 }
});

test("new guidance readings retain exact direct and supplemental locators and distinguish analogy",()=>{
 for(const ref of ["16:44","21:73","32:24"]){
  const note=notesByVerse[ref];
  assert.ok(note.sources.some(x=>x.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  const extra=supplemental.find(x=>x.id==="almizan-"+ref.replace(":","-"))!;
  assert.match(extra.note,/Verse locator/);
  const annotation=note.supplementalContext?.find(x=>x.id===extra.id);
  assert.ok(annotation?.note.startsWith("In-context Arabic reading"));
  assert.equal(annotation?.checked,"2026-12-30");
  assert.ok(note.sources.some(x=>x.url===extra.url));
 }
 assert.match(notesByVerse["32:24"].test,/not 32:24/);
 assert.match(notesByVerse["21:73"].test,/not two demonstrably independent witnesses/);
 assert.match(notesByVerse["16:44"].test,/does not state equal explanatory authority/);
});

type Edition={id:string;verse:string;question:string;claim:string;method:string;digest:string;citations:{id:string;tradition:string;work:string;locator:string}[];analysis:{answer:string}};
test("only matched study records reach a verse, and missing or stale evidence stays withheld",()=>{
 const baseline:Edition[]=JSON.parse(readFileSync("research/editions/catalogue.json","utf8"));
 const updates=validUpdates(JSON.parse(readFileSync("research/editions/updates.json","utf8")),baseline);
 const editions=baseline.map(e=>{
  const u=updates.find(entry=>entry.id===e.id);
  return u?{...e,digest:createHash("sha256").update(JSON.stringify(u)).digest("hex"),issued:u.issued,analysis:{...e.analysis,...u.analysis}}:e;
 });
 const records=editions.map(e=>{
  const [surah,ayah]=e.verse.split(":").map(Number);
  const citations=e.citations.map(c=>({...c,question:c.work+" · "+c.locator}));
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,comparison:e.analysis.answer,method:e.method,review:"pending",references:[...citations,...studySources(e.id,e.digest)]};
 });
 const all=publishedStudies({studies:records,editions});
 assert.equal(all.length,100);
 let contexts=0,paired=0;
 for(const s of all){
  const ref=s.surah+":"+s.ayah;
  const row=atVerse(s,ref);
  if(s.edition?.digest!==debates[s.id]?.digest){
   assert.equal(row,null,s.id);
   assert.equal(atVerse(s,"0:0"),null);
   continue;
  }
  assert.ok(row,s.id);
  assert.ok(row.context&&row.reading&&row.test&&row.challenge,s.id);
  if(s.id.startsWith("context-")){
   contexts++;
   assert.deepEqual(row.direct.map(x=>x.id),["ibn-"+s.id,"nur-"+s.id]);
   assert.ok(row.direct.every(x=>x.note),s.id);
   assert.equal(atVerse({...s,references:s.references.filter(x=>x.id!=="nur-"+s.id)},ref),null);
  }
  paired+=row.pairs.length;
  assert.equal(atVerse(s,"0:0"),null);
  assert.equal(atVerse({...s,edition:{...s.edition!,digest:"0".repeat(64)}},ref),null);
 }
 const reviewed=new Set(all.filter(s=>s.edition?.digest===debates[s.id]?.digest).map(s=>s.id));
 assert.equal(all.filter(s=>s.id.startsWith("context-")).length,34);
 assert.equal(reportPairs().length,19);
 assert.equal(contexts,[...reviewed].filter(id=>id.startsWith("context-")).length);
 assert.equal(paired,reportPairs().filter(p=>reviewed.has(p.topic.id)).length);
});

test("authority and covenant comparisons preserve distinct claims and named grades",()=>{
 for(const [ref,id] of [["4:59","almizan-4-59"],["4:83","almizan-4-83"],["5:12","almizan-5-12"],["5:67","majma-5-67"]]){
  const n=notesByVerse[ref];
  const extra=supplemental.find(x=>x.id===id)!;
  assert.ok(n.sources.some(x=>x.url===extra.url));
  assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  assert.equal(n.supplementalContext?.find(x=>x.id===id)?.checked,"2026-12-31");
  assert.match(n.supplementalContext?.find(x=>x.id===id)?.note??"",/^In-context Arabic reading/);
 }
 assert.match(notesByVerse["4:59"].test,/both chains ṣaḥīḥ/);
 assert.match(notesByVerse["4:83"].test,/majhūl.*ṣaḥīḥ/);
 assert.match(notesByVerse["5:12"].test,/not two independent Companion witnesses/);
 assert.match(notesByVerse["5:67"].test,/does not cite 5:67/);
 assert.match(notesByVerse["5:67"].shia,/not automatically independent witnesses/);
});

test("unity, trust and Ghadīr readings audit four exact supplemental locators without changing their records",()=>{
 for(const [ref,id] of [["3:103","almizan-3-103"],["4:58","almizan-4-58"],["5:3","majma-5-3"],["33:6","majma-33-6"]]){
  const n=notesByVerse[ref];
  const extra=supplemental.find(x=>x.id===id)!;
  assert.match(extra.note,/Verse locator/);
  assert.ok(n.sources.some(x=>x.url===extra.url));
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  const audit=n.supplementalContext?.find(x=>x.id===id);
  assert.equal(audit?.checked,"2026-12-31");
  assert.match(audit?.note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.every(x=>/^\/(quran|mizan|dalalah|turath\/(reports|reading)|book\/imams|calendar\/readings)\//.test(x.href)));
  assert.ok(n.related?.length);
 }
 assert.match(notesByVerse["3:103"].test,/both converge at al-Aʿmash/);
 assert.match(notesByVerse["4:58"].test,/does not expressly quote 4:58/);
 assert.ok(notesByVerse["4:58"].related?.some(x=>x.href==="/turath/reports/?study=context-4-58&level=notes"));
 assert.match(notesByVerse["5:3"].test,/explicitly excludes Abū al-Jārūd/);
 assert.match(notesByVerse["5:3"].test,/direct contrary evidence/);
 assert.match(notesByVerse["33:6"].test,/Darussalam grades this route ḍaʿīf/);
 assert.match(notesByVerse["33:6"].test,/without the awlā question/);
});



test("42:23 distinguishes explicit four-person exegesis from love and office",()=>{
 const n=notesByVerse["42:23"];
 assert.match(n.test,/15\/221.*3\/384/);
 assert.match(n.test,/substantive contrary evidence/);
 assert.match(n.test,/None of these love reports quotes 42:23/);
 assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/hadith/8/1/66/1"));
 assert.ok(n.sources.some(x=>x.url==="https://sunnah.com/bukhari:4818"));
 assert.ok(n.related?.some(x=>x.href==="/turath/reports/?q=42%3A23&level=notes"));
});

test("Manzilah readings distinguish focal clauses from shared sources and separate temporary authority from succession",()=>{
 const refs=["7:142","20:29","20:30","20:32"];
 const entries=refs.map(ref=>notesByVerse[ref]);
 assert.equal(new Set(entries.map(x=>x.title)).size,4);
 for(const ref of refs){
  const n=notesByVerse[ref];
  const id="almizan-"+ref.replace(":","-");
  const extra=supplemental.find(s=>s.id===id)!;
  assert.match(extra.note,/Verse locator/);
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(n.sources.some(s=>s.url===extra.url));
  assert.equal(n.supplementalContext?.find(s=>s.id===id)?.checked,"2026-12-31");
  assert.match(n.supplementalContext?.find(s=>s.id===id)?.note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.some(s=>s.href==="/mizan/manzilah/"));
 }
 assert.equal(new Set(entries.slice(1).map(n=>n.sources[1].url)).size,1);
 assert.equal(new Set(entries.slice(1).map(n=>n.supplementalContext?.[0].id)).size,3);
 assert.ok(entries.slice(1).every(n=>/same|shared/.test(n.editionNote??"")));
 assert.match(entries[0].test,/not independent Companion witnesses/);
 assert.match(entries[0].test,/no named individual grade/);
 assert.match(entries[0].test,/does not contain the restitution or rank pronouncement/);
 assert.match(entries[1].test,/Neither report quotes this prayer/);
 assert.match(entries[2].test,/not a declaration of literal siblinghood/);
 assert.match(entries[3].test,/substantive contrary evidence/);
 assert.match(entries[3].supplementalContext?.[0].note??"",/explicitly brackets immediate succession/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("inheritance comparisons separate the Quran, the two estate rules and a lifetime transfer",()=>{
 for(const [ref,id] of [["19:6","majma-19-6"],["27:16","majma-27-16"],["4:7","majma-4-7"]]){
  const n=notesByVerse[ref];
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  const lead=supplemental.find(x=>x.id===id)!;
  assert.match(lead.note,/Verse locator/);
  const audit=n.supplementalContext?.find(x=>x.id===id);
  assert.equal(audit?.checked,"2026-12-31");
  assert.match(audit?.note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.some(x=>x.href==="/mizan/fadak/"));
  assert.ok(n.related?.some(x=>x.href==="/timeline/household/fatima/"));
 }
 assert.match(notesByVerse["19:6"].editionNote??"",/did not open.*35:32/s);
 assert.ok(notesByVerse["19:6"].sources.some(x=>x.url==="https://najafdesertlibrary.com/tafsir/majma/19/3"));
 assert.match(notesByVerse["19:6"].test,/ḍaʿīf.*ṣaḥīḥ/);
 assert.match(notesByVerse["27:16"].test,/ḥasan.*did not select/);
 assert.match(notesByVerse["27:16"].test,/different title claim/);
 assert.match(notesByVerse["4:7"].test,/general rule, an exception, and a prior gift/);
 for(const ref of ["27:16","4:7"]){
  assert.ok(notesByVerse[ref].sources.some(x=>x.url===supplemental.find(x=>x.id==="majma-"+ref.replace(":","-"))!.url));
 }
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("new contextual readings preserve distinctions between moral conduct, historical reports and eschatological interpretation",()=>{
 const refs=["49:6","49:9","33:23","27:83","9:33","19:54"];
 const locatorOnly=supplemental.filter(r=>r.kind==="Tafsir"&&/Verse locator|locator-only/i.test(r.note||""));
 const audited=new Set(Object.values(notesByVerse).flatMap(n=>n.supplementalContext??[]).map(r=>r.id));
 assert.equal(locatorOnly.length,77);
 assert.equal(locatorOnly.filter(r=>audited.has(r.id)).length,77);
 for(const ref of refs){
  const n=notesByVerse[ref];
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  const lead=supplemental.find(x=>x.id==="almizan-"+ref.replace(":","-"));
  if(ref==="19:54"){
   assert.equal(n.checked,"2026-12-31");
   assert.equal(n.supplementalContext,undefined);
  }else{
   assert.ok(lead);
   assert.ok(n.sources.some(x=>x.url===lead.url));
   assert.equal(n.supplementalContext?.[0].id,lead.id);
   assert.equal(n.supplementalContext?.[0].checked,"2026-12-31");
  }
  assert.equal(new Set(n.related?.map(x=>x.href)).size,n.related?.length);
 }
 assert.match(notesByVerse["49:6"].test,/shared witness.*does not identify the originator/);
 assert.match(notesByVerse["49:9"].test,/translation discrepancy.*not evidence of an Arabic deletion/);
 assert.match(notesByVerse["19:54"].test,/Samāʿah.*not independent witnesses/);
 assert.match(notesByVerse["33:23"].test,/contrary evidence to an exclusive three-person reading/);
 assert.match(notesByVerse["27:83"].test,/not count the retelling as independent/);
 assert.match(notesByVerse["9:33"].test,/three separate propositions/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("justice, consultation and divine appointment preserve six focal supplemental audits and contrary evidence",()=>{
 for(const ref of ["4:135","5:8","3:159","42:38","2:30","24:55"]){
  const n=notesByVerse[ref];
  const lead=supplemental.find(x=>x.id==="almizan-"+ref.replace(":","-"))!;
  assert.match(lead.note,/Verse locator/);
  assert.ok(n.sources.some(x=>x.url===lead.url));
  assert.equal(n.supplementalContext?.[0].id,lead.id);
  assert.equal(n.supplementalContext?.[0].checked,"2026-12-31");
  assert.match(n.supplementalContext?.[0].note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.length);
  assert.equal(new Set(n.related?.map(x=>x.href)).size,n.related?.length);
 }
 assert.match(notesByVerse["4:135"].test,/ḥasan ka-l-ṣaḥīḥ.*did not select/);
 assert.match(notesByVerse["5:8"].test,/converge before the Companion.*not a new eyewitness/);
 assert.match(notesByVerse["5:8"].supplementalContext?.[0].note??"",/153.*135.*not an alteration/);
 assert.match(notesByVerse["3:159"].test,/ḥasan.*Darussalam display says ḍaʿīf/);
 assert.match(notesByVerse["42:38"].test,/substantive contrary evidence.*letter itself does not explicitly state that limitation/);
 assert.match(notesByVerse["2:30"].test,/singular noun alone.*needs evidence beyond/);
 assert.match(notesByVerse["24:55"].test,/repeated citations do not provide independent routes/);
 assert.ok(notesByVerse["42:38"].sources.some(x=>x.url==="https://sunnah.com/bukhari:7207"));
 assert.ok(notesByVerse["4:135"].related?.some(x=>x.href==="/quran/5/8/#tafsir"));
 assert.ok(notesByVerse["5:8"].related?.some(x=>x.href==="/quran/4/135/#tafsir"));
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("Mahdi contexts distinguish direct report application, conditional decree and original historical referent",()=>{
 const a=notesByVerse["12:90"],b=notesByVerse["13:39"],c=notesByVerse["28:5"];
 for(const n of [a,b,c]){
  assert.equal(n.checked,"2026-12-31");
  assert.ok(n.sources.length>=3&&n.related?.length);
  assert.equal(new Set(n.related?.map(r=>r.href)).size,n.related?.length);
 }
 assert.match(a.test,/eighteen-day.*twenty-eight days.*translation discrepancy/);
 assert.ok(a.related?.some(x=>x.href==="/turath/reports/thaqalayn-1-4-80-4/"));
 assert.match(b.test,/ṣaḥīḥ.*ḍaʿīf.*duration of rule, not a date/);
 assert.ok(b.sources.some(x=>x.url==="https://sunnah.com/abudawud:4285"));
 assert.equal(c.supplementalContext?.[0].id,"almizan-28-5");
 assert.match(c.supplementalContext?.[0].note??"",/past state.*jary and inṭibāq/);
 assert.ok(c.related?.some(x=>x.href==="/turath/reports/?study=occultation&level=notes"));
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("Najrān comparisons distinguish analogy, family identification, diplomatic chronology and unauthorized lawmaking",()=>{
 for(const ref of ["3:59","3:61","3:64"]){
  const n=notesByVerse[ref],id="majma-"+ref.replace(":","-");
  const source=supplemental.find(x=>x.id===id)!;
  assert.match(source.note,/Verse locator/);
  assert.equal(n.checked,"2026-12-31");
  assert.equal(n.supplementalContext?.[0].id,id);
  assert.match(n.supplementalContext?.[0].note??"",/^In-context Arabic reading/);
  assert.ok(n.sources.some(x=>x.url===source.url));
  assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  assert.ok(n.sources.some(x=>x.url==="https://quran.ksu.edu.sa/tafseer/katheer/sura3-aya"+ref.split(":")[1]+".html"));
 }
 assert.match(notesByVerse["3:59"].test,/does not answer every Christian theological argument/);
 assert.match(notesByVerse["3:61"].sunni,/both the Prophet and ʿAlī.*prefers the mursal form/);
 assert.match(notesByVerse["3:61"].test,/not independent Companion witnesses/);
 assert.match(notesByVerse["3:61"].editionNote??"",/9 AH.*10 AH/);
 assert.match(notesByVerse["3:64"].test,/not testimony to the date of the Najrān meeting/);
 assert.match(notesByVerse["9:31"].test,/ḥasan.*majhūl ka-l-ṣaḥīḥ.*ṣaḥīḥ.*gharīb.*ḍaʿīf/);
 assert.match(notesByVerse["9:31"].test,/verse itself names none/);
 assert.ok(notesByVerse["9:31"].related?.some(x=>x.href==="/turath/reports/thaqalayn-1-2-18-3/"));
 assert.ok(notesByVerse["3:64"].related?.some(x=>x.href==="/quran/9/31/#tafsir"));
 const rows=verseIndex();
 assert.equal(rows.flatMap(r=>r.questions).length,100);
 assert.equal(rows.filter(r=>r.ref==="9:31").length,1);
 assert.equal(rows.find(r=>r.ref==="9:31")?.questions.length,0);
});

test("four in-context divine sovereignty and proclamation audits separate propositions and grades",()=>{
 const refs=["2:255","20:109","42:11","5:99"];
 for(const ref of refs){
  const id=(ref==="5:99"?"majma-":"almizan-")+ref.replace(":","-");
  const lead=supplemental.find(s=>s.id===id)!;
  const n=notesByVerse[ref];
  assert.match(lead.note,/Verse locator/);
  assert.equal(n.checked,"2026-12-31");
  assert.ok(n.sources.some(s=>s.url===lead.url));
  assert.equal(n.supplementalContext?.[0].id,id);
  assert.match(n.supplementalContext?.[0].note??"",/^In-context Arabic reading/);
  assert.ok(n.sources.length>=6 && n.related?.length);
  assert.equal(new Set(n.related?.map(r=>r.href)).size,n.related?.length);
 }
 assert.match(notesByVerse["2:255"].test,/original edition collation/);
 assert.match(notesByVerse["20:109"].test,/apparent ṣaḥīḥ grade.*non-selection/);
 assert.match(notesByVerse["42:11"].test,/same al-Kāfī route.*not an independent transmission/);
 assert.match(notesByVerse["5:99"].test,/neither quotes 5:99/);
 assert.match(notesByVerse["5:99"].editionNote??"",/grouped Tafsir.app/);
 assert.ok(notesByVerse["42:11"].related?.some(r=>r.href==="/turath/reports/thaqalayn-1-3-10-10/"));
 assert.ok(notesByVerse["5:99"].related?.some(r=>r.href==="/quran/5/67/#tafsir"));
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("the opening prayer and related ethical readings separate six focal verses from shared passages",()=>{
 const refs=["1:5","1:6","1:7","2:177","2:186","39:53"];
 for(const ref of refs){
  const n=notesByVerse[ref];
  const s=supplemental.find(x=>x.id==="almizan-"+ref.replace(":","-"))!;
  assert.ok(s&&n.sources.some(x=>x.url===s.url));
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.supplementalContext?.[0].id,s.id);
  assert.equal(n.checked,"2026-12-31");
 }
 assert.match(notesByVerse["1:5"].test,/not identical wording/);
 assert.match(notesByVerse["1:6"].shia,/jary/);
 assert.match(notesByVerse["1:7"].editionNote??"",/not a change in Quran wording/);
 assert.match(notesByVerse["2:177"].test,/neither sets a universal one-third rule/);
 assert.match(notesByVerse["2:186"].test,/marfūʿ.*mursal/);
 assert.match(notesByVerse["39:53"].test,/ḍaʿīf.*did not select/);
});

test("purification, prayer and fasting readings retain exact locators, alternative edition and independent-witness limits",()=>{
 const refs=["4:43","17:78","4:101","4:102","73:20","2:187"];
 for(const ref of refs){
  const n=notesByVerse[ref],id=(["4:102","73:20"].includes(ref)?"almizan-":"tebyan-")+ref.replace(":","-");
  const s=supplemental.find(x=>x.id===id)!;
  assert.ok(s&&n.sources.some(x=>x.url===s.url));
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.supplementalContext?.[0].id,id);
  assert.equal(n.checked,"2027-01-01");
  assert.match(n.supplementalContext?.[0].note??"",/^In-context Arabic reading/);
 }
 assert.match(notesByVerse["4:43"].test,/does not provide a continuous separate route/);
 assert.match(notesByVerse["17:78"].test,/not three prayers/);
 assert.match(notesByVerse["4:101"].supplementalContext![0].note,/registered.*inaccessible/);
 assert.ok(notesByVerse["4:101"].sources.some(x=>x.url.includes("najafdesertlibrary.com")&&x.locator.includes("p. 307")));
 assert.match(notesByVerse["4:102"].test,/not two routes to a single event/);
 assert.match(notesByVerse["73:20"].test,/not a second direct testimony/);
 assert.match(notesByVerse["2:187"].test,/not independent transmissions/);
});

test("accountability readings retain six checked passages and distinguish source claims from Quran wording",()=>{
 const refs=["3:155","9:101","59:10","60:1","24:11","5:13"];
 for(const ref of refs){
  const n=notesByVerse[ref],id="almizan-"+ref.replace(":","-");
  const original=supplemental.find(x=>x.id===id)!;
  assert.ok(original&&n.sources.some(s=>s.url===original.url));
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(n.supplementalContext?.[0].id,id);
  assert.equal(n.checked,"2027-01-01");
  assert.match(n.supplementalContext?.[0].note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.some(x=>x.href.startsWith("/turath/reports/")));
  assert.equal(new Set(n.related?.map(x=>x.href)).size,n.related?.length);
 }
 assert.match(notesByVerse["3:155"].test,/forgiveness for one act does not make the act unreal/);
 assert.match(notesByVerse["9:101"].editionNote??"",/access issue, not a textual variant/);
 assert.ok(notesByVerse["9:101"].sources.some(s=>s.locator.includes("p. 376")&&s.url.includes("madrasatalwahy.org")));
 assert.match(notesByVerse["59:10"].test,/not a second eyewitness/);
 assert.match(notesByVerse["60:1"].test,/narrator uncertainty/);
 assert.match(notesByVerse["24:11"].test,/0\/429.*not a usable print volume/);
 assert.match(notesByVerse["5:13"].test,/exact Arabic wording from identified editions/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("speech and household close readings cite the exact supplemental passage and distinguish scope",()=>{
 for(const [ref,book] of [["26:214","almizan"],["26:215","almizan"],["53:3","almizan"],["53:4","almizan"],["69:44","almizan"],["33:32","majma"],["33:34","majma"]]){
  const note=notesByVerse[ref];
  const s=supplemental.find(x=>x.id===book+"-"+ref.replace(":","-"))!;
  assert.ok(s && note.sources.some(x=>x.url===s.url),ref);
  assert.equal(note.supplementalContext?.[0].id,s.id);
  assert.equal(note.supplementalContext?.[0].checked,"2027-01-01");
  assert.ok(note.related?.some(x=>x.href.startsWith("/turath/reports/")),ref);
 }
 assert.match(notesByVerse["26:214"].test,/Absence in this report neither proves nor disproves/);
 assert.match(notesByVerse["53:3"].shia,/context|surrounding subject/);
 assert.match(notesByVerse["69:44"].test,/not the Prophet hypothetically/);
 assert.match(notesByVerse["33:32"].test,/33:33, not a reported occasion of 33:32/);
});

test("eight focal supplemental audits distinguish the historical setting from subsequent applications",()=>{
 const refs=["28:4","5:56","4:40","5:55","4:97","48:10","21:105","33:5"];
 for(const ref of refs){
  const n=notesByVerse[ref];
  const id=(ref.startsWith("5:")?"majma-":"almizan-")+ref.replace(":","-");
  const s=supplemental.find(x=>x.id===id)!;
  assert.ok(s && n.sources.some(x=>x.url===s.url),ref);
  const a=n.supplementalContext?.find(x=>x.id===id);
  assert.equal(a?.checked,"2027-01-01");
  assert.match(a?.note??"",/^In-context Arabic reading/);
  assert.ok(n.related?.some(x=>x.href.startsWith("/turath/reports/")),ref);
  assert.ok(n.sources[0].url.includes("tafsirs/en-tafisr-ibn-kathir"));
  assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
 }
 assert.match(notesByVerse["28:4"].test,/Neither report quotes 28:4/);
 assert.match(notesByVerse["5:56"].test,/nor a ring/);
 assert.match(notesByVerse["4:40"].supplementalContext![0].note,/not a scientific prediction/);
 assert.match(notesByVerse["5:55"].supplementalContext![0].note,/same chain/);
 assert.match(notesByVerse["4:97"].editionNote!,/digital translation discrepancy/);
 assert.match(notesByVerse["48:10"].test,/conditional, not a blanket/);
 assert.match(notesByVerse["21:105"].supplementalContext![0].note,/rejects an exclusive limitation/);
 assert.match(notesByVerse["33:5"].test,/not his genealogy/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("all remaining supplemental source leads have verse-specific readings without pretending complete Quran coverage",()=>{
 const refs=["2:282","4:24","8:41","5:5","65:1","5:89","7:187","4:159","43:61"];
 for(const ref of refs){
  const n=notesByVerse[ref];
  const extra=supplemental.find(r=>r.id==="almizan-"+ref.replace(":","-")||r.id==="tebyan-"+ref.replace(":","-"))!;
  assert.match(extra.note,/Verse locator/);
  assert.ok(n.sources.some(s=>s.url===extra.url));
  assert.ok(n.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  assert.equal(n.supplementalContext?.[0].id,extra.id);
  assert.equal(n.supplementalContext?.[0].checked,"2027-01-01");
  assert.ok(n.related?.some(s=>s.href.startsWith("/mizan/")));
 }
 assert.match(notesByVerse["2:282"].test,/Neither quotes 2:282.*substantive contrary evidence/);
 assert.match(notesByVerse["4:24"].editionNote??"",/Partial digital reading/);
 assert.match(notesByVerse["4:24"].test,/anomalous Mirʾāt locator 0\/227/);
 assert.match(notesByVerse["8:41"].test,/majhūl.*not named/);
 assert.match(notesByVerse["5:5"].test,/recent converts.*not a direct report/);
 assert.match(notesByVerse["65:1"].test,/irrevocable.*not an eyewitness chain/);
 assert.match(notesByVerse["5:89"].test,/Companion’s opinion, not a Prophetic wording/);
 assert.match(notesByVerse["7:187"].test,/absence of a further disclosed time/);
 assert.match(notesByVerse["4:159"].test,/shared witness, not two independent Companions/);
 assert.match(notesByVerse["43:61"].test,/commander is unnamed/);
 const generic=supplemental.filter(r=>r.kind==="Tafsir"&&/Verse locator|locator-only/i.test(r.note||""));
 const audited=new Set(Object.values(notesByVerse).flatMap(n=>n.supplementalContext??[]).map(r=>r.id));
 assert.equal(generic.filter(r=>!audited.has(r.id)).length,0);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("eight Imam focal readings are new, bilateral, exact and preserve previous supplemental audits",()=>{
 const refs=["58:12","3:134","39:18","2:164","19:12","41:17","18:19","11:46"] as const;
 assert.equal(Object.keys(imamNotes).length,8);
 assert.equal(Object.keys(previousNotes).length,88);
 for(const ref of refs){
  assert.ok(!Object.hasOwn(previousNotes,ref),ref);
  const n=notesByVerse[ref];
  assert.equal(n.checked,"2027-01-01");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(n.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  assert.ok(n.related?.some(l=>l.href.startsWith("/book/imams/#")));
  assert.ok(n.related?.some(l=>l.href.startsWith("/timeline/household/")));
  assert.equal(new Set(n.related?.map(l=>l.href)).size,n.related?.length);
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
 }
 assert.match(notesByVerse["58:12"].test,/ḥasan gharīb.*ḍaʿīf.*neither proves the ten-dirham detail/);
 assert.match(notesByVerse["3:134"].test,/not independent corroboration/);
 assert.match(notesByVerse["39:18"].test,/mursal.*did not select/);
 assert.match(notesByVerse["2:164"].test,/same report.*not separate witnesses/);
 assert.match(notesByVerse["19:12"].test,/weak according to the prevailing view.*two independent routes/);
 assert.match(notesByVerse["41:17"].test,/without a named transmission chain/);
 assert.match(notesByVerse["18:19"].test,/letter does not cite 18:19/);
 assert.match(notesByVerse["11:46"].test,/not a literal prediction/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});


test("ten thematic focal readings use direct editions and preserve distinct claims",()=>{
 const routes=[["24:35","light"],["24:36","light"],["57:12","light"],["16:68","bee"],["16:69","bee"],["2:1","openings"],["2:3","unseen"],["6:158","awaited-sign"],["67:30","receding-water"],["61:9","promise-of-guidance"]];
 assert.equal(Object.keys(thematicNotes).length,routes.length+13+14+6+7+8);
 for(const [ref,slug] of routes){
  assert.ok(!Object.hasOwn(previousNotes,ref)&&!Object.hasOwn(imamNotes,ref),ref);
  const n=notesByVerse[ref];
  assert.equal(n.checked,"2027-01-01");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
  assert.ok(n.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")));
  assert.ok(n.related?.some(l=>l.href==="/explore/"+slug+"/"));
  assert.ok(studies.find(s=>s.id===slug)?.verses.includes(ref));
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
 }
 assert.match(notesByVerse["24:35"].test,/different referents.*not two identical readings/);
 assert.match(notesByVerse["24:36"].test,/rather than a fresh chain inspection/);
 assert.match(notesByVerse["57:12"].test,/same long Kāfī entry/);
 assert.match(notesByVerse["16:68"].test,/one transmission reference/);
 assert.match(notesByVerse["16:69"].test,/not independent support for the allegory/);
 assert.match(notesByVerse["2:1"].test,/not a way to derive prophecy dates/);
 assert.match(notesByVerse["2:3"].test,/Do not count it twice/);
 assert.match(notesByVerse["6:158"].test,/different sign/);
 assert.match(notesByVerse["67:30"].test,/Neither names the twelfth Imam/);
 assert.match(notesByVerse["61:9"].test,/counts once/);
});

import {findReports,byId,reports} from "../../apps/web/lib/report-directory";
import {thematicAudits,thematicReportLocations} from "../../apps/web/lib/thematic-report-audits";
test("thematic report audits resolve exact Arabic locators, distinguish repeated routes and connect back to verses",()=>{
 assert.equal(thematicAudits.length,9);
 assert.equal(thematicReportLocations.length,8);
 assert.equal(new Set(reports.map(r=>r.id)).size,reports.length);
 for(const [id,a] of thematicAudits){
  const report=byId.get(id)!;
  assert.ok(report.audit?.arabicLocator);
  const loc=id.replace("thaqalayn-","").replaceAll("-","/");
  assert.equal(report.url,"https://thaqalayn.com/hadith/"+loc);
  assert.ok(a.sources.some(s=>s.url==="https://thaqalayn.com/ar/hadith/"+loc));
  assert.ok(a.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+a.context.verse.replace(":","/")));
  assert.ok(a.routes?.length);
  assert.deepEqual(findReports(loc.replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[Number(d)]),"Twelver Shia","","passages").map(r=>r.id),[id]);
  assert.ok(findReports(a.context.verse,"","","notes").some(r=>r.id===id));
  assert.ok(notesByVerse[a.context.verse].related?.some(r=>r.href==="/turath/reports/"+id+"/"));
  for(const p of a.parallels)assert.ok(byId.has(p),p);
  if(id!=="thaqalayn-1-4-13-5"){assert.match(a.limit,/does not display a named individual grade/);assert.equal(a.grade,undefined);}
 }
 const a=byId.get("thaqalayn-39-1-5-2")!,b=byId.get("thaqalayn-39-2-31-19")!;
 assert.deepEqual(a.routes,b.routes);
 assert.match(a.audit!.limit,/not two independent chains/);
 assert.match(b.audit!.finding,/last speaker/);
 const k=byId.get("thaqalayn-1-4-13-5")!;
 assert.match(k.audit!.grade!,/Non-selection is not a positive individual grade/);
 assert.match(k.audit!.limit,/does not reproduce the individual clauses/);
 assert.ok(findReports("57:12","","","notes").some(r=>r.id===k.id));
 assert.match(byId.get("thaqalayn-39-1-5-4")!.audit!.limit,/different sign/);
 assert.match(byId.get("thaqalayn-39-2-55-16")!.audit!.limit,/not a contemporary instruction/);
});

test("thirteen existing thematic supporting verses have distinct bilateral readings and bounded report claims",()=>{
 const routes=[["64:8","sent-light"],["68:4","sent-light"],["7:157","follow-light"],["7:158","follow-light"],["57:28","walk"],["28:52","walk"],["28:53","walk"],["28:54","walk"],["6:84","descendants"],["6:85","descendants"],["16:72","descendants"],["57:13","resurrection"],["66:8","resurrection"]];
 for(const [ref,slug] of routes){
  assert.ok(!Object.hasOwn(previousNotes,ref)&&!Object.hasOwn(imamNotes,ref),ref);
  const n=notesByVerse[ref];
  assert.equal(n.checked,"2027-01-01");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  if(ref==="16:72"){
   assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
   assert.match(n.editionNote!,/inaccessible/);
  }else assert.equal(n.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(studies.find(s=>s.id===slug)?.verses.includes(ref));
  assert.ok(n.related?.some(l=>l.href==="/explore/"+slug+"/"));
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
 }
 assert.match(notesByVerse["64:8"].test,/converge.*not two independent witnesses/);
 assert.match(notesByVerse["68:4"].test,/not establish alteration/);
 assert.match(notesByVerse["7:157"].test,/mursal.*2408a/);
 assert.match(notesByVerse["7:158"].test,/not the command in 7:158/);
 assert.match(notesByVerse["57:28"].test,/weak.*ṣaḥīḥ.*not independent transmissions/);
 assert.match(notesByVerse["28:53"].test,/not treat an intervening verse as a separate direct quotation/);
 assert.match(notesByVerse["28:54"].test,/distinct propositions/);
 assert.match(notesByVerse["6:85"].test,/not identical reports or proof of exclusive authority/);
 assert.match(notesByVerse["16:72"].test,/not a dispute over different Quran text/);
 assert.match(notesByVerse["57:13"].test,/not a new testimony/);
 assert.match(notesByVerse["66:8"].test,/not another chain/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("fourteen supporting passages distinguish focal verses, shared units and report provenance",()=>{
 const cases=[
  ["openings","2:2","not identical taxonomies"],["openings","3:1","not independent confirmation"],
  ["openings","29:1","not itself proof"],["openings","30:1","initial wager terms differ"],
  ["openings","31:1","not a chronology"],["openings","32:1","not an explanation of the initials"],
  ["openings","42:1","not an independent explanation"],["openings","42:2","not independent witnesses"],
  ["unseen","2:4","not a second attestation"],["unseen","10:20","same composite report"],
  ["unseen","72:26","not another witness"],["unseen","72:27","not wholly independent eyewitnesses"],
  ["bee","16:66","not a definition of the verse"],["bee","28:7","not in every context"]
 ] as const;
 for(const [slug,ref,limit] of cases){
  const note=notesByVerse[ref];
  assert.equal(note.checked,"2027-01-01");
  assert.equal(note.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(note.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(note.test.includes(limit),ref);
  assert.ok(studies.find(t=>t.id===slug)?.verses.includes(ref),ref);
  assert.ok(note.related?.some(r=>r.href==="/explore/"+slug+"/"),ref);
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
 }
 assert.equal(new Set(cases.map(([,ref])=>notesByVerse[ref].title)).size,cases.length);
 assert.match(notesByVerse["30:1"].sunni,/ḥasan ṣaḥīḥ gharīb/);
 assert.match(notesByVerse["72:26"].test,/unknown resembling sound.*not another witness/);
 assert.match(notesByVerse["72:27"].test,/converge at Abū Baṣīr.*weak/);
 assert.ok(notesByVerse["10:20"].sources.some(s=>s.url==="https://thaqalayn.com/ar/hadith/39/1/5/3"));
 assert.ok(notesByVerse["16:66"].sources.some(s=>s.locator.startsWith("Letter 25")));
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("all existing thematic guides have unique close readings for every linked passage",()=>{
 const refs=new Set(studies.flatMap(s=>s.verses));
 assert.equal(studies.length,19);
 for(const ref of refs){
  const row=verseIndex().find(r=>r.ref===ref);
  assert.ok(row?.note,ref);
  assert.equal(verseIndex().filter(r=>r.ref===ref).length,1);
 }
 const cases=[
  ["33:46",["light"],"analogy is not an appointment report"],
  ["33:21",["trusts","follow-light","love"],"not a succession formula"],
  ["33:57",["fatima"],"not independent Companion witnesses"],
  ["17:26",["fatima"],"not the same legal claim"],
  ["3:102",["rope"],"not independent chain verification"],
  ["3:104",["rope"],"not two independent witnesses"]
 ] as const;
 for(const [ref,slugs,limit] of cases){
  const n=notesByVerse[ref];
  assert.ok(n.test.includes(limit),ref);
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  if(ref==="33:46"){
   assert.equal(new URL(n.sources[1].url).hostname,"al-islam.org");
   assert.match(n.editionNote!,/inaccessible/);
  }else assert.equal(n.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  for(const slug of slugs){
   assert.ok(studies.find(s=>s.id===slug)?.verses.includes(ref),ref+slug);
   assert.ok(n.related?.some(x=>x.href==="/explore/"+slug+"/"),ref+slug);
  }
 }
 assert.match(notesByVerse["33:57"].sunni,/sectarian charge/);
 assert.match(notesByVerse["17:26"].test,/majhūl.*did not select/);
 assert.match(notesByVerse["3:102"].editionNote!,/secondary citation/);
 assert.match(notesByVerse["3:104"].test,/Abū Saʿīd.*rather than Abū Hurayrah/);
 assert.match(notesByVerse["3:104"].sunni,/ḥasan/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});

test("5:6 separately locates the two grammar arguments and the shared Zurārah routes",()=>{
 const n=notesByVerse["5:6"];
 assert.ok(n.sources.some(x=>x.url==="https://sunnah.com/bukhari:159"));
 assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/hadith/3/1/19/4"));
 assert.ok(n.sources.some(x=>x.url==="https://thaqalayn.com/hadith/3/1/22/5"));
 assert.match(n.test,/not two independent lower routes/);
 assert.match(n.test,/13\/96.*13\/112/);
 assert.match(n.editionNote??"",/not an allegation of a changed Quran text/);
 assert.ok(n.related?.some(x=>x.href==="/dalalah/wudu-feet/"));
});


test("all 22 original book guides have separately located close readings, including fifteen new contextual notes",()=>{
 const books=JSON.parse(readFileSync("apps/web/lib/turath-books.json","utf8")) as {id:string;verses:string[]}[];
 const added=JSON.parse(readFileSync("apps/web/lib/book-context-tafsir.json","utf8")) as Record<string,typeof notesByVerse[string]>;
 assert.equal(books.length,22);
 assert.equal(Object.keys(added).length,50);
 const originalRefs=Object.keys(added).filter(ref=>added[ref].checked==="2027-01-01");
 assert.equal(originalRefs.length,15);
 for(const book of books)for(const verse of book.verses){
  assert.ok(notesByVerse[verse],book.id+" "+verse);
  assert.ok(notesByVerse[verse].related?.some(r=>r.href==="/turath/reading/"+book.id+"/"),book.id+" "+verse);
 }
 for(const ref of originalRefs){
  const note=added[ref];
  assert.equal(note.checked,"2027-01-01");
  assert.equal(note.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.equal(note.sources[1].url,"https://thaqalayn.com/quran/"+ref.replace(":","/"));
  assert.ok(note.related?.some(r=>books.some(book=>r.href==="/turath/reading/"+book.id+"/")));
  assert.equal(verseIndex().filter(r=>r.ref===ref&&r.note).length,1);
 }
 assert.match(added["2:256"].editionNote!,/cause.*not established/);
 assert.match(added["31:12"].test,/mursal.*not select/);
 assert.match(added["31:13"].test,/not two independent Companion witnesses/);
 assert.match(added["34:18"].editionNote!,/not independent accounts/);
 assert.match(added["35:32"].test,/no named individual grade/);
 assert.equal(verseIndex().flatMap(r=>r.questions).length,100);
});
