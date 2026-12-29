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
 assert.deepEqual(parts.map(p=>p.chapters.length),[13,6,12]);
 assert.equal(new Set(book.map(c=>c.id)).size,31);
 assert.equal(new Set(book.map(c=>plate(c).url)).size,book.length);
 assert.equal(chaptersByVerse.size,247);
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
 assert.equal(themes.length,13);
 for(const [,id] of themes)assert.ok(id.includes("#")?narrativeSurvey.some(r=>r.id===id.split("#")[1]):book.some(c=>c.id===id));
});

import {stories} from "../../apps/web/lib/stories";
import {imams,verseLinks,citedBy,sourceLinks,karbalaArt,linkedChapters,wordLinks} from "../../apps/web/lib/collection-index";

test("three collections link the 25 lives, 16 Karbala passages and 12 distinct Imam readings",()=>{
 const known=new Set(book.map(c=>c.id));
 assert.deepEqual(new Set(book.flatMap(c=>c.lives)),new Set(prophetRecords.map(p=>p.id)));
 assert.equal(narrativeSurvey.filter(s=>verseKeys(s.verses).some(v=>chaptersByVerse.has(v))).length,30);
 assert.deepEqual(imams.map(i=>i.id),household.slice(2).map(p=>p.id));
 for(const r of imams){
  assert.ok(r.limit&&r.reading&&r.title&&r.sources.length>=2);
  for(const [label,url] of r.sources)assert.ok(label.trim()&&new URL(url).protocol==="https:");
  for(const id of r.chapters)assert.ok(known.has(id),id);
  for(const v of verseKeys(r.verses))assert.ok(verseLinks.get(v)?.some(l=>l.href===r.href));
 }
 const episodes=stories.find(s=>s.id==="karbala")!.chapters.flatMap(c=>c.entries);
 assert.equal(episodes.length,16);
 assert.deepEqual(new Set(Object.keys(karbalaArt)),new Set(episodes.map(e=>e.id)));
 assert.equal(new Set(Object.values(karbalaArt).map(([art])=>art)).size,16);
 for(const e of episodes){
  const [art,caption,ids]=karbalaArt[e.id];
  assert.ok(caption&&existsSync(new URL("../../apps/web/public/folio/"+art+".webp",import.meta.url)));
  const href="/turath/stories/karbala/#"+e.id;
  assert.ok(verseLinks.get(e.verse)?.some(l=>l.href===href));
  for(const id of ids)assert.ok(known.has(id)&&linkedChapters.get(id)?.some(l=>l.href===href),id);
 }
 assert.equal(new Set([...verseLinks.keys(),...chaptersByVerse.keys()]).size,280);
 assert.ok(citedBy.get("muslim-2404d")?.some(l=>l.href==="/book/imams/#rida"));
 for(const [key,links] of citedBy)for(const l of links)assert.ok(sourceLinks.get(l.href)?.some(a=>a.href==="/turath/reports/"+key+"/"));
 assert.ok(wordLinks(["3:59-61"]).some(l=>l.href==="/dalalah/mubahilah/"));
 assert.equal(wordLinks(["12:93"]).length,0);
});
