import assert from "node:assert/strict";
import {test} from "node:test";
import {chapters} from "../../apps/web/lib/chapters";
import {topics} from "../../apps/web/lib/topics";
import {household} from "../../apps/web/lib/household";
import {studies} from "../../apps/web/lib/theme-studies";
import {stories} from "../../apps/web/lib/stories";
import {researchGuides} from "../../apps/web/lib/turath-paths";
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
  ...household.map(s=>s.href),...studies.map(s=>"/explore/"+s.id+"/"),
  ...researchGuides.map(s=>"/turath/reading/"+s.id+"/"),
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
