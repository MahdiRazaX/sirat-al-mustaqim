import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {book,chapterPath,chaptersByVerse,parts,evidenceFor,plate,themes,verseKeys} from "../../apps/web/lib/book";
import {evidenceItems} from "../../apps/web/lib/prophet-evidence";
import {narrativeSurvey} from "../../apps/web/lib/book-survey";
import {topics} from "../../apps/web/lib/topics";
import {household} from "../../apps/web/lib/household";
import {prophetRecords} from "../../apps/web/lib/prophet-records";
import {validPlace} from "../../apps/web/lib/reading-trail";

test("illustrated chapters have distinct plates, sources and an exact route back from each verse",()=>{
 assert.deepEqual(parts.map(p=>p.chapters.length),[13,6]);
 assert.equal(new Set(book.map(c=>c.id)).size,19);
 assert.equal(new Set(book.map(c=>plate(c).url)).size,book.length);
 assert.equal(chaptersByVerse.size,144);
 assert.deepEqual(new Set(book.flatMap(c=>c.related??[])),new Set(evidenceItems.map(e=>e.id)));
 for(const c of book){
  assert.ok(validPlace(chapterPath(c)));
  assert.ok(plate(c).url!=="/folio/front.webp"&&existsSync(new URL("../../apps/web/public"+plate(c).url,import.meta.url)),c.id);
  assert.ok(c.opening&&c.connection&&c.reflection&&c.limit&&c.verses.length);
  const {sources,notes}=evidenceFor(c);
  assert.equal(notes.length,c.related?.length??0);
  assert.ok(sources.some(([href])=>href.startsWith("https://")),c.title);
  for(const [href,name] of sources)assert.ok(name&&(/^https:\/\//.test(href)||/^\/[a-z]/.test(href)));
  for(const ref of verseKeys(c.verses))assert.ok(chaptersByVerse.get(ref)?.includes(c));
  for(const id of c.lives)assert.ok(prophetRecords.some(p=>p.id===id),id);
  for(const id of c.people)assert.ok(household.some(p=>p.id===id),id);
  for(const id of c.studies)assert.ok(topics.some(p=>p.id===id),id);
 }
 assert.deepEqual(chaptersByVerse.get("12:93")?.map(c=>c.kind),["Thematic comparison"]);
 assert.ok(chaptersByVerse.get("3:61")?.some(c=>c.kind==="Identification"));
 assert.ok(chaptersByVerse.get("18:71")?.some(c=>c.people.includes("hasan")));
 assert.ok(chaptersByVerse.get("19:12")?.some(c=>c.people.includes("jawad")));
 assert.ok(!validPlace("/book/../")&&!validPlace("/book/evil/?page=x"));
});
test("story survey and reading themes preserve open questions independently of chapter links",()=>{
 assert.equal(narrativeSurvey.length,45);
 assert.equal(new Set(narrativeSurvey.map(r=>r.id)).size,45);
 for(const p of prophetRecords)assert.ok(narrativeSurvey.some(s=>s.id===p.id));
 for(const r of narrativeSurvey){
  assert.ok(verseKeys(r.verses).length&&r.question.includes("?"),r.title);
  for(const id of r.lives)assert.ok(prophetRecords.some(p=>p.id===id));
 }
 assert.ok(narrativeSurvey.some(r=>!verseKeys(r.verses).some(ref=>chaptersByVerse.has(ref))));
 assert.equal(themes.length,12);
 for(const [,id] of themes)assert.ok(id.includes("#")?narrativeSurvey.some(r=>r.id===id.split("#")[1]):book.some(c=>c.id===id));
});
