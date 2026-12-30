import {test} from "node:test";
import assert from "node:assert/strict";
import {peopleGroups,peopleResults} from "../../apps/web/lib/people-directory";
import {people,events,chronology} from "../../apps/web/lib/history";
import {eventCitations,biographyCitations} from "../../apps/web/lib/historical-accounts";
import {momentsByVerse} from "../../apps/web/lib/life-stories";
import early from "../../apps/web/lib/early-lives.json";

test("the people directory counts each person once and includes five early historical lives",()=>{
 const groups=peopleGroups("");
 assert.deepEqual(groups.map(g=>g.items.length),[14,5,24]);
 assert.equal(new Set(groups.flatMap(g=>g.items.map(p=>p.href))).size,43);
 const rows=Object.entries(early);
 assert.equal(rows.length,5);
 for(const [id,bio] of rows){
  assert.ok(people.some(p=>p.id===id));
  assert.ok(bio.identity&&bio.limit);
  assert.equal(bio.episodes.length,4);
  for(const [i,part] of bio.episodes.entries()){
   assert.ok(part.when&&part.text&&part.sources.length);
   for(const s of part.sources)assert.ok(s.name&&s.locator&&new URL(s.url).protocol==="https:");
   if("verses" in part&&Array.isArray(part.verses))for(const ref of part.verses){
    assert.ok(momentsByVerse.get(ref)?.some(m=>m.href==="/people/"+id+"/#period-"+(i+1)),id);
   }
  }
 }
});
test("names, titles and variant English spellings lead to the intended person",()=>{
 for(const [q,to] of [["أبو بكر","people/abu-bakr"],["Ayesha","people/aisha"],["عائشة","people/aisha"],["Omar","people/umar"],["معاوية","people/muawiyah"],["عثمان","people/uthman"],["Saleh","prophets/salih"],["Moses","prophets/musa"],["Imam Mahdi","timeline/household/mahdi"],["القائم","timeline/household/mahdi"]]){
  assert.equal(peopleResults(q)[0]?.href,"/"+to+"/",q);
 }
});
test("all events and historical profiles have specific chronology links",()=>{
 for(const [year,,,,,id] of events)assert.ok(eventCitations(id,year).some(r=>r.url!==chronology),id);
 for(const p of people)assert.ok(biographyCitations(p.id,p.years).some(r=>r.url!==chronology),p.id);
});
