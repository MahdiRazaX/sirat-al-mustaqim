import assert from "node:assert/strict";
import {test} from "node:test";
import {calendarConnections,calendarCoverage,annualConnections,readingConnection} from "../../apps/web/lib/calendar-crosswalk";
import {observances as annual} from "../../apps/web/lib/observances";
import {observances as readings} from "../../apps/web/lib/prophet-observances";

test("all 63 reading records are linked by identity without collapsing the 89 annual records",()=>{
 assert.deepEqual(calendarCoverage,{annual:89,reading:63,matchedAnnual:61,differentDates:2});
 assert.equal(new Set(calendarConnections.map(c=>c.readingId)).size,63);
 assert.equal(annual.filter(a=>!annualConnections(a.id).length).length,28);
 for(const r of readings){
  const c=readingConnection(r.id)!;
  assert.ok(c);
  const a=annual.find(x=>x.id===c.annualId)!;
  assert.equal(a.month,r.month,r.id);
  assert.ok(annualConnections(a.id).includes(c));
  if(c.relation!=="different date")assert.equal(Number(a.rule.match(/\d+/)?.[0]),r.day,r.id);
 }
 assert.equal(readingConnection("mubahalah")?.annualId,"mubahilah");
 assert.equal(annualConnections("ziyarat-ashura").length,0);
});
test("date conflicts, combined cards and night notation cannot become extra independent witnesses",()=>{
 assert.deepEqual(calendarConnections.filter(c=>c.relation==="different date").map(c=>c.readingId),["mawlid-12","fatimiyya-notice"]);
 assert.deepEqual(annualConnections("prophet-birth").map(c=>c.readingId),["mawlid-12","mawlid-17"]);
 assert.deepEqual(annualConnections("prophet-hasan").map(c=>c.readingId),["prophet-death","hasan-death-28"]);
 assert.equal(readingConnection("muslim-aqil")?.relation,"combined record");
 assert.equal(calendarConnections.filter(c=>c.relation==="named night").length,3);
 const birth=readingConnection("mawlid-12")!;
 assert.ok(birth.sources.some(s=>s.href.includes("/1/4/111/0")&&s.text.includes("introductory chronology")));
 assert.ok(birth.sources.some(s=>s.href.includes("1162e")&&s.text.includes("neither")));
 assert.match(readingConnection("fatimiyya-notice")!.sources[1].text,/not two independent/);
});

test("seven new calendar cards preserve five source investigations, not seven independent witnesses",()=>{
 const ids=["rajab-white-13","rajab-white-14","rajab-white-15","first-revelation","minor-occultation","major-occultation","dahw-al-ard"];
 for(const id of ids){
  const r=readings.find(x=>x.id===id)!;
  const c=readingConnection(id)!;
  assert.equal(c.annualId,id);
  assert.equal(c.relation,"same occasion");
  assert.ok(r.verses!.length>=2&&c.sources.length>=4,id);
  assert.ok(c.sources.every(s=>s.locator&&s.href.startsWith("https://")));
  assert.equal(new Set(c.sources.map(s=>s.href)).size,c.sources.length);
 }
 const d13=readingConnection(ids[0])!;
 for(const id of ids.slice(1,3))assert.deepEqual(readingConnection(id)?.sources,d13.sources);
 assert.match(d13.note,/share this research/);
 assert.ok(d13.sources.some(s=>s.href.endsWith("/4/2/13/6")&&s.text.includes("ḥasan")));
 assert.equal(readings.find(r=>r.id==="first-revelation")?.day,27);
 assert.deepEqual(readingConnection("first-revelation")?.sources,readingConnection("mabath")?.sources);
 assert.match(readingConnection("first-revelation")!.note,/distinct chronological proposition/);
 assert.match(readingConnection("minor-occultation")!.note,/8 Rabīʿ I 260 AH/);
 assert.match(readingConnection("major-occultation")!.note,/329 and 328 AH/);
 assert.match(readingConnection("major-occultation")!.sources[2].text,/not a new independent eyewitness/);
 assert.match(readingConnection("dahw-al-ard")!.sources[1].text,/too travels through Sahl/);
});
