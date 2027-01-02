import {test} from "node:test";
import assert from "node:assert/strict";
import {events,historicalVerseRefs,timelineSubjects} from "../../apps/web/lib/history";
import {accounts,eventCitations} from "../../apps/web/lib/historical-accounts";
import {connectedVerse} from "../../apps/web/lib/verse-connections";

export const cases=[
 ["event-0","migration","9:40","https://sunnah.com/bukhari:3653","does not appoint a successor"],
 ["event-1","ghadir","5:67","https://thaqalayn.com/hadith/29/1/26/2","not another eyewitness"],
 ["event-3","succession-634","42:38","https://sunnah.com/muslim:1823a","thematic comparison"],
 ["event-4","council-644","4:58","https://sunnah.com/bukhari:3700","limited selection group"],
 ["event-5","accession-656","28:83","https://najafdesertlibrary.com/book/تاريخ-الطبري/v/3/p/484","contrary claims about willingness"],
 ["event-7","nahrawan","4:59","https://sunnah.com/muslim:1066g","reported citation"],
 ["event-8","settlement-661","49:9","https://sunnah.com/bukhari:2704","Abū Bakrah"]
] as const;
test("All twelve stable early-timeline anchors have source-specific paired accounts and a provenance-labelled verse",()=>{
 assert.equal(events.length,12);assert.equal(Object.keys(accounts).length,12);
 assert.equal(Object.keys(historicalVerseRefs).length,12);
 for(const [year,,,,,anchor,key] of events){
  assert.ok(key&&accounts[key],anchor);
  assert.ok(timelineSubjects[anchor].length,anchor);
  assert.ok(eventCitations(anchor,year).length,anchor);
  const a=accounts[key];assert.ok(a.sunniLinks.length&&a.shiaLinks.length&&a.test,anchor);
  const v=historicalVerseRefs[anchor];assert.ok(v.ref&&v.relation,anchor);
  assert.ok(connectedVerse(v.ref,[]).timeline.some(e=>e[5]===anchor),anchor);
 }
 for(const [anchor,key,ref,url,phrase] of cases){
  assert.equal(events.find(e=>e[5]===anchor)?.[6],key);
  assert.equal(historicalVerseRefs[anchor].ref,ref);
  const a=accounts[key];
  assert.ok([...a.sunniLinks,...a.shiaLinks].some(s=>s.url===url),key);
  assert.ok((a.sunni+a.shia+a.finding+a.test).includes(phrase),key);
 }
});
