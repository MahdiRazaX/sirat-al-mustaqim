import assert from "node:assert/strict";
import {test} from "node:test";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";
import notes from "../../apps/web/lib/biography-context-tafsir.json";
import {lives,momentsByVerse} from "../../apps/web/lib/life-stories";

test("Every current household life chapter focal reference has a close reading, with exact source and period links for the 20 new comparisons",()=>{
 const all=new Set(Object.values(lives).flatMap(l=>l.periods.flatMap(p=>p.verses)));
 assert.equal(all.size,51);
 assert.equal([...all].filter(ref=>notesByVerse[ref]).length,51);
 assert.equal(Object.keys(notes).length,20);
 for(const [ref,note] of Object.entries(notes)){
  assert.ok(all.has(ref),ref);
  assert.equal(notesByVerse[ref].title,note.title);
  assert.ok(note.sources.some(x=>x.url==="https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"),ref);
  assert.ok(note.sources.some(x=>x.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")),ref);
  assert.ok(note.sources.length>=3 && note.sources.every(s=>s.locator&&s.url.startsWith("https://")),ref);
  assert.ok(note.context.length>60&&note.sunni.length>60&&note.shia.length>60&&note.test.length>90,ref);
  const periods=momentsByVerse.get(ref)?.filter(x=>x.href.startsWith("/timeline/household/"))??[];
  assert.ok(periods.length>0,ref);
  for(const p of periods)assert.ok(notesByVerse[ref].related?.some(x=>x.href===p.href),ref+" "+p.href);
 }
 assert.ok(notes["93:6"].test.includes("ḥasan"));
 assert.ok(notes["48:25"].test.includes("not a prediction explicitly naming him"));
 assert.ok(notes["33:41"].test.includes("distinct") || notes["33:41"].test.includes("not two attestations"));
 assert.ok(notes["2:125"].test.includes("not an independent Jābir account"));
 assert.ok(notes["28:6"].test.includes("not a second witness"));
 assert.ok(notes["5:101"].test.includes("converge on al-Kulaynī"));
});
