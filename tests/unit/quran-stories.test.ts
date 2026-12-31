import assert from "node:assert/strict";
import {test} from "node:test";
import {chapters} from "../../apps/web/lib/chapters";
import {topics} from "../../apps/web/lib/topics";
import {household} from "../../apps/web/lib/household";
import {studies} from "../../apps/web/lib/theme-studies";
import {stories} from "../../apps/web/lib/stories";
import {researchGuides} from "../../apps/web/lib/turath-paths";
import {surveyAudits} from "../../apps/web/lib/book-survey-audits";
import {chapterFit} from "../../apps/web/lib/book-chapter-fit";
import {narrativeSurvey} from "../../apps/web/lib/book-survey";
import {chaptersByVerse,verseKeys} from "../../apps/web/lib/book";
import {passagePath,quranStories,searchQuranStories,storiesForVerse,storyCategory,storyForId,storyGroups,storyPath} from "../../apps/web/lib/quran-stories";

test("the 25 prophet IDs survive the calendar crosswalk and every story has a sourced focus",()=>{
 const prophets="adam idris nuh hud salih ibrahim lut ismail ishaq yaqub yusuf ayyub shuayb musa harun dhul-kifl dawud sulayman ilyas al-yasa yunus zakariya yahya isa muhammad".split(" ");
 assert.deepEqual(searchQuranStories("","prophets").map(s=>s.id),prophets);
 assert.equal(new Set(quranStories.map(s=>s.id)).size,quranStories.length);
 for(const [category] of storyGroups)assert.ok(searchQuranStories("",category).length>=3);
 for(const s of quranStories){
  assert.match(storyPath(s.id),/^\/quran\/stories\/[a-z-]+\/$/);
  assert.match(s.arabic,/\p{Script=Arabic}/u);
  assert.ok(storiesForVerse(s.focus).includes(s),s.id);
  assert.ok(s.passages.length>=2);
  assert.equal(new Set(s.passages.map(p=>p.ref)).size,s.passages.length);
  for(const part of s.passages){
   const [surah,ayah]=part.ref.split(":").map(Number);
   assert.equal(passagePath(part.ref),"/quran/"+surah+"/"+ayah+"/");
   assert.ok(ayah>=1&&part.end>=ayah&&part.end<=chapters[surah-1]?.ayahCount,part.label);
   assert.ok(part.heading&&part.text);
  }
  for(const id of s.related)assert.ok(id!==s.id&&storyForId(id),s.id+" → "+id);
 }
});

test("each study link points to a registered reading, dossier, biography or report",()=>{
 const permitted=new Set([
  ...topics.flatMap(s=>["/mizan/"+s.id+"/","/turath/dossiers/"+s.id+"/"]),
  ...stories.map(s=>"/turath/stories/"+s.id+"/"),
  "/turath/stories/karbala/#zaynab",
  ...household.map(s=>s.href),...studies.map(s=>"/explore/"+s.id+"/"),
  ...researchGuides.map(s=>"/turath/reading/"+s.id+"/"),
  ...Object.keys(surveyAudits).map(id=>"/book/stories/#"+id),
  "https://sunnah.com/bukhari:3433","https://sunnah.com/muslim:2404d",
  "https://sunnah.com/muslim:2424","https://thaqalayn.com/hadith/1/4/64/1"
 ]);
 for(const s of quranStories)for(const [label,link] of s.links)assert.ok(label&&permitted.has(link),link);
});

test("story lookup supports Arabic, transliteration, groups and verse ranges without filling gaps",()=>{
 const ids=(q:string,g?:string)=>searchQuranStories(q,g).map(s=>s.id);
 assert.deepEqual(ids("ٱبْرَاهِيم"),["ibrahim"]);
 assert.deepEqual(ids("Joseph","prophets").sort(),["yaqub","yusuf"]);
 assert.deepEqual(ids("٣:٦١","household"),["mubahilah"]);
 assert.deepEqual(ids("۲۰:۳۰"),["musa","harun"]);
 assert.deepEqual(ids("12:27–28"),["yusuf"]);
 assert.deepEqual(ids("12:41"),[]);
 assert.deepEqual(ids("12:1-999"),[]);
 assert.deepEqual(ids("سورة ١٢"),ids("surah 12"));
 assert.deepEqual(ids("114:7"),[]);
 assert.equal(storyCategory(["women","nations"]),"");
 assert.equal(storyForId("__proto__"),undefined);
});


test("source-specific survey audits point to a matching narrative guide and back",()=>{
 assert.equal(quranStories.length,52);
 assert.equal(Object.keys(surveyAudits).length,15);
 for(const [id,audit] of Object.entries(surveyAudits)){
  const proposal=narrativeSurvey.find(x=>x.id===id);
  assert.ok(proposal);
  const guide=storyForId(audit.guide)!;
  assert.ok(guide.links.some(([,href])=>href==="/book/stories/#"+id));
  assert.ok(audit.people.every(p=>household.some(h=>h.href===p.href)||p.href==="/turath/stories/karbala/#zaynab"));
  assert.match(audit.checked,/^(30|31) December 2026$/);
  assert.ok(audit.context&&audit.comparison&&audit.challenge&&audit.sources.length>=4);
  for(const source of audit.sources)assert.ok(source.name&&source.locator&&new URL(source.url).protocol==="https:");
  assert.ok(verseKeys(proposal.verses).some(ref=>storiesForVerse(ref).includes(guide)));
 }
 assert.match(surveyAudits["two-gardens"].challenge,/twenty|pilgrimage counts/);
 assert.match(surveyAudits["two-gardens"].challenge,/dividing or sharing/);
 assert.match(surveyAudits.qarun.comparison,/family is adequately provided for/);
 assert.match(surveyAudits.qarun.challenge,/do not fix any universal ratio/);
 assert.match(surveyAudits["pharaoh-believer"].challenge,/No direct quotation of 40:28 by Zaynab/);
 assert.match(surveyAudits["pharaoh-wife"].comparison,/39:42, not 28:9 or 66:11/);
 assert.ok(storiesForVerse("18:35").some(x=>x.id==="two-gardens"));
 assert.ok(storiesForVerse("28:77").some(x=>x.id==="qarun"));
 assert.ok(storiesForVerse("40:28").some(x=>x.id==="pharaoh-believer"));
 assert.ok(storiesForVerse("66:11").some(x=>x.id==="asiya"));
 assert.match(surveyAudits.cave.comparison,/ḥasan.*weak/);
 assert.match(surveyAudits.barrier.challenge,/not independent attestations/);
 assert.match(surveyAudits.petition.challenge,/majhūl/);
 assert.match(surveyAudits.meal.challenge,/Ibn ʿAbbās is shared/);
 assert.deepEqual(searchQuranStories("٥٨:١").map(x=>x.id),["petition"]);
 assert.ok(storiesForVerse("18:98").some(x=>x.id==="barrier"));
 assert.ok(storiesForVerse("76:8").some(x=>x.id==="meal"));
 assert.match(surveyAudits.garden.comparison,/weak.*ṣaḥīḥ/);
 assert.match(surveyAudits.ruins.challenge,/death followed by revival, not continuous survival/);
 assert.match(surveyAudits.luqman.challenge,/not a demonstration/);
 assert.ok(storiesForVerse("68:24").some(x=>x.id==="garden-harvest"));
 assert.ok(storiesForVerse("31:17").some(x=>x.id==="luqman-advice"));
 assert.ok(storiesForVerse("2:259").some(x=>x.id==="ruined-town"));
});

test("all fifteen proposals without illustrated chapter overlap now have a distinct source audit",()=>{
 const open=narrativeSurvey.filter(s=>!verseKeys(s.verses).some(v=>chaptersByVerse.has(v)));
 assert.equal(open.length,15);
 assert.deepEqual(open.map(s=>s.id).sort(),Object.keys(surveyAudits).sort());
 for(const [id,ref] of [["elephant","105:1"],["trench","85:7"],["runner","36:20"],["coastal-town","7:164"]]){
  const audit=surveyAudits[id];
  assert.ok(audit.sources.some(s=>s.name.startsWith("Ibn Kathīr")));
  assert.ok(audit.sources.some(s=>s.name.startsWith("Nūr al-Qurʾān")));
  assert.ok(audit.sources.some(s=>s.name.startsWith("Al-Ṭabarī")));
  assert.ok(storiesForVerse(ref).some(s=>s.id===audit.guide));
 }
 assert.match(surveyAudits.elephant.challenge,/not automatically independent eyewitnesses/);
 assert.match(surveyAudits.trench.challenge,/not a complete allocation of responsibility/);
 assert.match(surveyAudits.runner.challenge,/near-identical dialogue may reflect shared earlier material/);
 assert.match(surveyAudits["coastal-town"].challenge,/report variant, not proof of deletion/);
 assert.deepEqual(searchQuranStories("أصحاب السبت").map(s=>s.id),["coastal-town"]);
 assert.deepEqual(searchQuranStories("٣٦:٢٠").map(s=>s.id),["runner"]);
});

test("every structural chapter overlap has a distinct topical-fit note, separate from source audits",()=>{
 const actual=narrativeSurvey.flatMap(s=>Array.from(new Set(verseKeys(s.verses).flatMap(v=>chaptersByVerse.get(v)??[]))).map(c=>s.id+"/"+c.id));
 const recorded=Object.entries(chapterFit).flatMap(([id,matches])=>Object.keys(matches).map(c=>id+"/"+c));
 assert.equal(Object.keys(chapterFit).length,30);
 assert.equal(actual.length,38);
 assert.deepEqual(recorded.sort(),actual.sort());
 assert.ok(Object.keys(chapterFit).every(id=>!surveyAudits[id]));
 const fits=Object.values(chapterFit).flatMap(Object.values);
 assert.equal(fits.filter(x=>x.kind==="Directly relevant").length,27);
 assert.equal(fits.filter(x=>x.kind==="Partial comparison").length,6);
 assert.equal(fits.filter(x=>x.kind==="Context only").length,5);
 assert.equal(new Set(fits.map(x=>x.note)).size,38);
 assert.match(chapterFit.ismail["ismail-promise"].note,/separate historical question/);
 assert.match(chapterFit.alyasa["three-patient"].note,/not al-Yasaʿ’s deeds/);
 assert.match(chapterFit.wall["hasan-and-the-boat"].note,/minor’s property/);
});
