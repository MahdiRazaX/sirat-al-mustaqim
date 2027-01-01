import assert from "node:assert/strict";
import {test} from "node:test";
import {imamReadings} from "../../apps/web/lib/imam-readings";
import {imamVerseProvenance} from "../../apps/web/lib/imam-verse-provenance";
import {verseKeys} from "../../apps/web/lib/book";
import {verseLinks} from "../../apps/web/lib/collection-index";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";
import notes from "../../apps/web/lib/imam-context-tafsir.json";
import original from "../../apps/web/lib/tafsir-readings.json";
import focal from "../../apps/web/lib/imam-tafsir-readings.json";
import themes from "../../apps/web/lib/thematic-tafsir-readings.json";

test("all 42 Imam-verse associations explicitly distinguish their source relationship and link both ways",()=>{
 assert.equal(Object.keys(imamVerseProvenance).length,12);
 const rows=imamReadings.flatMap(r=>{
  const rows=imamVerseProvenance[r.id];
  assert.deepEqual(rows.map(x=>x.ref).sort(),verseKeys(r.verses).sort(),r.id);
  for(const row of rows){
   assert.ok(r.sources[row.source]?.[0]&&r.sources[row.source]?.[1],r.id+row.ref);
   assert.ok(row.detail.length>60,row.ref);
   assert.ok(notesByVerse[row.ref],row.ref);
   const href="/book/imams/#"+r.id;
   assert.equal(notesByVerse[row.ref].related?.filter(x=>x.href===href&&x.label.includes(row.relation)).length,1);
   assert.ok(verseLinks.get(row.ref)?.some(x=>x.href===href&&x.label.endsWith(row.relation)));
  }
  return rows;
 });
 assert.equal(rows.length,42);
 const totals=Object.fromEntries([...new Set(rows.map(r=>r.relation))].map(k=>[k,rows.filter(r=>r.relation===k).length]));
 assert.deepEqual(totals,{"Reported citation":13,"Attributed exegesis":7,"Editorial context":8,"Editorial comparison":2,"Reported analogy":12});
 assert.ok(imamVerseProvenance.mahdi.every(x=>x.relation==="Reported analogy"));
 assert.ok(imamVerseProvenance.askari.every(x=>x.relation==="Editorial comparison"));
});

test("24 distinct context readings do not overwrite any earlier close reading",()=>{
 assert.equal(Object.keys(notes).length,24);
 for(const [ref,n] of Object.entries(notes)){
  assert.ok(!Object.hasOwn(original,ref)&&!Object.hasOwn(focal,ref)&&!Object.hasOwn(themes,ref));
  assert.equal(n.checked,"2027-01-01");
  assert.equal(n.sources[0].url,"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir");
  assert.ok(n.sources[1].locator.includes(ref)||ref==="19:14");
  assert.match(n.sources[1].name,/Nūr/);
  assert.ok(n.context&&n.sunni&&n.shia&&n.test&&n.editionNote);
  assert.ok(n.related.some(x=>x.href.startsWith("/timeline/household/")));
 }
 assert.equal(Object.keys(notesByVerse).length,178);
 assert.match(notes["19:14"].editionNote,/grouped passage/);
 assert.match(notes["58:13"].editionNote,/returned an error/);
 assert.match(notes["18:20"].test,/does not cite either cave verse/);
 assert.match(notes["12:92"].test,/does not quote this ending/);
});
