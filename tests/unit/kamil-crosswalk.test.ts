import {test} from "node:test";
import assert from "node:assert/strict";
import {alternate,kamilMatchFromUrl,kamilPointerFromUrl,kamilEdition} from "../../apps/web/lib/edition-matches";
import {atVolume,listVolume,parsePointer} from "../../apps/web/lib/library";
import {byId} from "../../apps/web/lib/report-directory";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";
import {closeReadings} from "../../apps/web/lib/edition-matches";

const added=["24/2/11/1","24/2/14/12","24/2/14/13","24/2/19/2","24/2/19/3","24/2/79/1","24/2/79/5","24/2/106/1","24/2/106/2"];
test("selected locators map exactly to attributed alternate Arabic pages without changing the digital catalogue",()=>{
 assert.equal(Object.keys(alternate).length,22);
 assert.match(atVolume(24)!.work.translator,/Al-Milani/);
 for(const pointer of added){
  const item=alternate[pointer];
  assert.deepEqual(listVolume(parsePointer(pointer),1).ids,[pointer]);
  assert.equal(item.checked,"2027-01-02");
  assert.match(item.edition,/Jawād al-Qayyūmī.*1417 AH/);
  for(const lang of ["","ar/"]){
   assert.deepEqual(kamilMatchFromUrl(`https://thaqalayn.com/${lang}hadith/${pointer}`),{pointer,match:item});
  }
  assert.deepEqual(kamilEdition(pointer+" · selected passage"),item);
 }
 for(const url of ["https://thaqalayn.com/chapter/24/2/14","https://thaqalayn.com/hadith/24/2/14/9","https://thaqalayn.com/hadith/1/2/14/12","https://example.org/hadith/24/2/14/12"]){
  assert.equal(kamilMatchFromUrl(url),undefined);
 }
 assert.equal(kamilPointerFromUrl("https://thaqalayn.com/ar/hadith/24/2/14/12"),"24/2/14/12");
 assert.match(alternate["24/2/14/12"].furtherPages![0].label,/117/);
 const w=alternate["24/2/79/5"];
 assert.match(w.locator,/pp\. 374–377.*\[621\].*\[622\]/);
 assert.equal(new URL(w.url).hostname,"akhbariyyah.net");
 assert.match(w.note,/printed \[622\] numbers it separately/);
 assert.match(w.note,/digital \/79\/6 instead corresponds to printed \[623\]/);
 assert.match(w.note,/not a manuscript collation, a named grade/);
 assert.equal(w.furtherPages?.length,2);
 assert.ok(w.furtherPages?.every(p=>new URL(p.url).hostname==="najafdesertlibrary.com"));
 assert.equal(kamilMatchFromUrl("https://thaqalayn.com/hadith/24/2/79/6"),undefined);
 assert.match(alternate["24/2/106/2"].note,/unnamed intermediary/);
 assert.match(alternate["24/2/14/13"].note,/do not determine the Kāmil version/);
 for(const n of [10,11,12,13])assert.ok(byId.get(`thaqalayn-24-2-14-${n}`));
});
test("all exact Kāmil citations in standalone verse and passage analyses have a recorded edition match",()=>{
 const sources=[...Object.values(notesByVerse).flatMap(n=>n.sources),...Object.values(closeReadings).flatMap(group=>Object.values(group).flatMap(n=>n.sources))];
 const pointers=new Set(sources.map(s=>kamilPointerFromUrl(s.url)).filter((p):p is string=>!!p));
 assert.ok(pointers.size>=10);
 for(const pointer of pointers)assert.ok(alternate[pointer],pointer);
});
