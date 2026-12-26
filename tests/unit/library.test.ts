import {test} from "node:test";
import assert from "node:assert/strict";
import {events,people} from "../../apps/web/lib/history";
import {topics} from "../../apps/web/lib/topics";
import {hadithQuery,reports} from "../../apps/web/lib/hadith";
test("hadith search validates query language, original wording and locator",()=>{
  assert.equal(hadithQuery("mercy")?.language,"en");
  assert.equal(hadithQuery("الصلاة")?.language,"ar");
  for(const q of ["hi","x".repeat(121),["one","two"],"<>hello"])assert.equal(hadithQuery(q),null);
  assert.equal(reports([{id:"123",hadith_text:"Test text.",hadith_text_highlights:"<mark>Test</mark>"}])[0].text,"Test text.");
  assert.throws(()=>reports({id:"11",hadeeth:"sample",hadeeth_ar:"نص"},"12"));
  assert.throws(()=>reports([{id:"../12",hadith_text:"sample"}]));
});
test("all chronology entries, profiles and topic links resolve",()=>{
  for (const [,,,ids,t] of events){
    assert.ok(topics.some(topic=>topic.id===t));
    for(const id of ids)assert.ok(people.some(person=>person.id===id));
  }
  for (const person of people){
    assert.ok(events.some(e=>e[3].some(id=>id===person.id)));
    assert.ok(person.topics.every(id=>topics.some(t=>t.id===id)));
  }
});
