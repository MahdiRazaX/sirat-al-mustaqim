import {test} from "node:test";
import assert from "node:assert/strict";
import {quranStories,prophetStoryId,biographyIdForStory,storyForId,storyPath} from "../../apps/web/lib/quran-stories";
import {prophetRecords} from "../../apps/web/lib/prophet-records";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";
import fresh from "../../apps/web/lib/prophet-context-tafsir.json";

test("All 25 existing prophet narratives have a focal verse comparison and reciprocal biography and story routes",()=>{
 const stories=quranStories.filter(s=>s.categories.includes("prophets"));
 assert.equal(stories.length,25);
 assert.equal(quranStories.length,52);
 for(const life of prophetRecords){
  const story=storyForId(prophetStoryId(life.id));
  assert.ok(story,life.id);
  assert.equal(biographyIdForStory(story.id),life.id);
  const note=notesByVerse[story.focus];
  assert.ok(note?.sunni&&note.shia&&note.test,story.id);
  for(const href of [storyPath(story.id),"/prophets/"+life.id+"/"])assert.equal(note.related?.filter(l=>l.href===href).length,1,href);
 }
 assert.equal(quranStories.filter(s=>notesByVerse[s.focus]).length,35);
 assert.equal(Object.keys(fresh).length,18);
});

test("Focal verse notes maintain direct passage locators, independent witnesses and limits",()=>{
 for(const [ref,note] of Object.entries(fresh)){
  assert.equal(note.checked,"2027-01-01",ref);
  assert.equal(note.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(note.sources[1].url==="https://thaqalayn.com/quran/"+ref.replace(":","/")||note.sources[1].url.startsWith("https://al-islam.org/"),ref);
  assert.ok(note.context&&note.sunni&&note.shia&&note.test,ref);
 }
 assert.match(fresh["2:31"].test,/Majlisī marks it weak/);
 assert.match(fresh["2:31"].test,/spirits, unlike/);
 assert.match(fresh["19:30"].test,/ka-l-ṣaḥīḥ/);
 assert.match(fresh["19:30"].test,/not the wording of 19:30/);
 assert.match(fresh["21:87"].test,/variant omitting the father/);
 assert.match(fresh["33:40"].test,/different office/);
 assert.match(fresh["38:23"].sunni,/Yazīd al-Raqāshī/);
});
