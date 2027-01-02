import {test} from "node:test";
import assert from "node:assert/strict";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import {quranStories,storyPath} from "../../apps/web/lib/quran-stories";
import newNotes from "../../apps/web/lib/narrative-context-tafsir.json";
import earlier from "../../apps/web/lib/prophet-context-tafsir.json";
import original from "../../apps/web/lib/tafsir-readings.json";
import imam from "../../apps/web/lib/imam-tafsir-readings.json";
import imamContext from "../../apps/web/lib/imam-context-tafsir.json";
import thematic from "../../apps/web/lib/thematic-tafsir-readings.json";
import book from "../../apps/web/lib/book-context-tafsir.json";

test("All 52 narrative guides now have close readings at their focal verse, without overstating linked passage coverage",()=>{
 assert.equal(quranStories.length,52);
 assert.equal(Object.keys(newNotes).length,17);
 for(const story of quranStories){
  const note=notesByVerse[story.focus];
  assert.ok(note?.context&&note.sunni&&note.shia&&note.test,story.id);
  assert.equal(note.related?.filter(x=>x.href===storyPath(story.id)).length,1,story.id);
 }
 assert.equal(verseIndex().filter(x=>x.note).length,266);
 for(const [ref,n] of Object.entries(newNotes)){
  assert.ok(![earlier,original,imam,imamContext,thematic,book].some(x=>Object.hasOwn(x,ref)),ref);
  assert.equal(n.checked,"2027-01-01");
  assert.ok(n.sources.every(s=>s.name&&s.locator&&s.url.startsWith("https://")));
  assert.equal(n.sources[0].url,"https://quran.com/"+(ref==="68:24"?"68:31":ref)+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(n.sources[1].name.includes("Nūr"));
  assert.ok(quranStories.some(s=>s.focus===ref),ref);
 }
});

test("Specific report comparisons and edition differences do not turn applications into historical claims",()=>{
 assert.match(newNotes["14:24"].test,/displayed English instead calls ʿAlī the root/);
 assert.match(newNotes["14:24"].test,/Behbūdī did not select/);
 assert.match(newNotes["76:8"].test,/two routes sharing Muḥammad ibn Ibrāhīm/);
 assert.match(newNotes["76:8"].test,/No individual grade is shown/);
 assert.match(newNotes["58:1"].test,/ḥasan except the appended statement/);
 assert.match(newNotes["40:28"].test,/not that Abū Bakr is the original believer/);
 assert.match(newNotes["7:164"].test,/exegetical dispute/);
 assert.match(newNotes["85:7"].test,/Karbala, is named/);
 assert.match(newNotes["68:24"].editionNote,/grouped display at 68:31/);
 assert.match(newNotes["27:32"].editionNote,/returned an error/);
 assert.match(newNotes["18:35"].editionNote,/returned an error/);
 assert.ok(newNotes["76:8"].related.some(x=>x.href==="/timeline/household/fatima/"));
});
