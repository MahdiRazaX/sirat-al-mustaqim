import assert from "node:assert/strict";
import {test} from "node:test";
import {observances} from "../../apps/web/lib/prophet-observances";
import {notesByVerse,verseIndex} from "../../apps/web/lib/verse-evidence";
import newNotes from "../../apps/web/lib/calendar-context-tafsir.json";
test("All 76 distinct calendar verse links resolve to one standalone reading, with reverse reading links and 29 newly reviewed passages",()=>{
 const refs=new Set(observances.flatMap(o=>o.verses??[]));
 assert.equal(refs.size,76);
 assert.equal(Object.keys(newNotes).length,29);
 assert.equal(Object.keys(notesByVerse).length,427);
 const index=verseIndex();
 for(const o of observances)for(const ref of o.verses??[]){
   assert.equal(index.filter(x=>x.ref===ref&&x.note).length,1,ref);
   assert.ok(notesByVerse[ref].related?.some(x=>x.href==="/calendar/readings/?event="+encodeURIComponent(o.id)),o.id+" "+ref);
 }
 for(const [ref,n] of Object.entries(newNotes)){
   assert.ok(refs.has(ref),ref);
   assert.equal(notesByVerse[ref].title,n.title);
   assert.ok(n.context.length>60&&n.sunni.length>60&&n.shia.length>60&&n.test.length>90,ref);
   assert.equal(n.checked,"2027-01-02");
   assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/"+(ref==="22:28"?"ar-tafsir-ibn-kathir":"en-tafisr-ibn-kathir"));
   assert.ok(new URL(n.sources[1].url).hostname==="al-islam.org"||n.sources[1].url==="https://thaqalayn.com/quran/"+ref.replace(":","/"),ref);
   assert.ok(n.sources.every(s=>s.name&&s.locator&&s.url.startsWith("https://")),ref);
 }
 assert.match(newNotes["97:3"].test,/does not divide/);
 assert.match(newNotes["6:160"].test,/forms and routes differ/);
 assert.match(newNotes["22:28"].test,/related but differently worded/);
 assert.match(newNotes["30:21"].test,/Neither names a wedding date/);
 assert.match(newNotes["9:108"].test,/direct alternative/);
 assert.match(newNotes["37:102"].test,/edition/);
 assert.equal(index.flatMap(r=>r.questions).length,100);
});
