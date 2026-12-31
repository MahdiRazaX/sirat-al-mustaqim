import assert from "node:assert/strict";
import {test} from "node:test";
import {calendarConnections,calendarCoverage,annualConnections,readingConnection} from "../../apps/web/lib/calendar-crosswalk";
import {observances as annual} from "../../apps/web/lib/observances";
import {observances as readings} from "../../apps/web/lib/prophet-observances";

test("all 56 reading records are linked by identity without collapsing the 89 annual records",()=>{
 assert.deepEqual(calendarCoverage,{annual:89,reading:56,matchedAnnual:54,differentDates:2});
 assert.equal(new Set(calendarConnections.map(c=>c.readingId)).size,56);
 assert.equal(annual.filter(a=>!annualConnections(a.id).length).length,35);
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
