import assert from "node:assert/strict";
import {test} from "node:test";
import {calendarConnections,calendarCoverage,annualConnections,readingConnection} from "../../apps/web/lib/calendar-crosswalk";
import {observances as annual} from "../../apps/web/lib/observances";
import {observances as readings} from "../../apps/web/lib/prophet-observances";

test("all 91 reading records are linked by identity without collapsing the 89 annual records",()=>{
 assert.deepEqual(calendarCoverage,{annual:89,reading:91,matchedAnnual:89,differentDates:4});
 assert.equal(new Set(calendarConnections.map(c=>c.readingId)).size,91);
 assert.equal(annual.filter(a=>!annualConnections(a.id).length).length,0);
 for(const r of readings){
  const c=readingConnection(r.id)!;
  assert.ok(c);
  const a=annual.find(x=>x.id===c.annualId)!;
  assert.equal(a.month,r.month,r.id);
  assert.ok(annualConnections(a.id).includes(c));
  if(r.dateRule)assert.equal(a.rule,"First Thursday evening of Rajab");
  else if(c.relation!=="different date")assert.equal(Number(a.rule.match(/\d+/)?.[0]),r.day,r.id);
 }
 assert.equal(readingConnection("mubahalah")?.annualId,"mubahilah");
 assert.equal(annualConnections("ziyarat-ashura").length,1);
});
test("date conflicts, combined cards and night notation cannot become extra independent witnesses",()=>{
 assert.deepEqual(calendarConnections.filter(c=>c.relation==="different date").map(c=>c.readingId),["karbala-burial","mawlid-12","fatimiyya-notice","jawad-passing"]);
 assert.deepEqual(annualConnections("prophet-birth").map(c=>c.readingId),["mawlid-12","mawlid-17"]);
 assert.deepEqual(annualConnections("prophet-hasan").map(c=>c.readingId),["prophet-death","hasan-death-28"]);
 assert.equal(readingConnection("muslim-aqil")?.relation,"combined record");
 assert.equal(calendarConnections.filter(c=>c.relation==="named night").length,6);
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

test("eight historical readings preserve date variants and distinguish shared and independent witnesses",()=>{
 const ids=["nahrawan","masjid-nabi","jamal","mecca","uhud","hamza","jawad-passing","ali-fatima"];
 for(const id of ids){
  const r=readings.find(x=>x.id===id)!;
  const c=readingConnection(id)!;
  assert.equal(c.annualId,id);
  assert.ok(r.verses!.length>=2&&c.sources.length>=2,id);
  assert.ok(c.sources.every(s=>s.locator&&s.href.startsWith("https://")),id);
  assert.equal(new Set(c.sources.map(s=>s.href)).size,c.sources.length,id);
 }
 const uhud=readingConnection("uhud")!, hamza=readingConnection("hamza")!;
 assert.deepEqual(uhud.sources,hamza.sources);
 assert.match(uhud.note,/share one date investigation/);
 assert.match(uhud.sources[0].text,/internal chronological tension/);
 assert.match(readingConnection("jamal")!.sources[1].text,/10 Jumādā II/);
 assert.match(readingConnection("nahrawan")!.sources[1].text,/37 AH.*38 AH/);
 assert.match(readingConnection("ali-fatima")!.sources[1].text,/Darussalam grades.*ṣaḥīḥ/);
 assert.match(readingConnection("masjid-nabi")!.sources[1].text,/does not specify the absolute lunar day/);
 const jawad=readingConnection("jawad-passing")!;
 assert.equal(jawad.relation,"different date");
 assert.match(jawad.annualRule,/Final day/);
 assert.equal(readings.find(r=>r.id==="jawad-passing")?.day,29);
 assert.match(jawad.note,/29 or 30/);
 assert.ok(jawad.sources.some(s=>s.href.endsWith("/1/4/122/0")&&s.text.includes("does not specify 29")));
 assert.ok(jawad.sources.some(s=>s.href.includes("tarikh-baghdad")&&s.text.includes("6 and 5 Dhū al-Ḥijjah")));
});

test("six devotional and pilgrimage identities distinguish shared reports and date propositions",()=>{
 for(const id of ["ziyarat-ashura","ziyarat-arbaeen","ziyarat-husayn-shaban","dua-arafah","tarwiyah","tashriq"]){
  const r=readings.find(x=>x.id===id)!;
  const c=readingConnection(id)!;
  assert.equal(c.annualId,id);
  assert.equal(c.relation,"same occasion");
  assert.ok(r.verses!.length>=2&&c.sources.length>=2,id);
  assert.ok(c.sources.every(s=>s.locator&&s.href.startsWith("https://")),id);
  assert.equal(new Set(c.sources.map(s=>s.href)).size,c.sources.length,id);
 }
 assert.deepEqual(readingConnection("ziyarat-ashura")!.sources[1],readingConnection("ziyarat-husayn-shaban")!.sources[1]);
 assert.deepEqual(readingConnection("ziyarat-ashura")!.sources[1],readingConnection("ziyarat-arbaeen")!.sources[2]);
 assert.notEqual(readingConnection("ziyarat-ashura")!.annualId,readingConnection("ashura")!.annualId);
 assert.notEqual(readingConnection("ziyarat-arbaeen")!.annualId,readingConnection("arbain")!.annualId);
 assert.match(readingConnection("tarwiyah")!.sources[0].text,/ḥasan ka-l-ṣaḥīḥ/);
 assert.match(readingConnection("tarwiyah")!.sources[1].text,/Muḥammad al-Bāqir/);
 assert.match(readingConnection("tashriq")!.sources[2].text,/not a second independent companion/);
 assert.match(readingConnection("ziyarat-husayn-shaban")!.sources[0].text,/unspecified group/);
 assert.match(readingConnection("dua-arafah")!.sources[0].text,/Bishr and Bashīr/);
});

test("Six calendar sources keep rule-based nights and recurrent prayers distinct",()=>{
 for(const id of ["new-year","raghaib","dua-ummdawud","dua-kumayl","dua-jawshan","dua-iftitah"]){
  const r=readings.find(x=>x.id===id)!;
  const c=readingConnection(id)!;
  assert.equal(c.annualId,id);
  assert.ok(r.verses!.length>=2&&c.sources.length>=2,id);
  assert.ok(c.sources.every(s=>s.locator&&s.href.startsWith("https://")),id);
  assert.equal(new Set(c.sources.map(s=>s.href)).size,c.sources.length,id);
 }
 assert.match(readingConnection("raghaib")!.readingDate,/First Thursday evening/);
 assert.match(readingConnection("raghaib")!.sources[1].text,/chain weak/);
 assert.match(readingConnection("new-year")!.sources[0].text,/does not identify the first month/);
 assert.match(readingConnection("dua-ummdawud")!.sources[0].text,/additions/);
 assert.match(readingConnection("dua-kumayl")!.sources[1].text,/not.*independent|no independent/);
 assert.match(readingConnection("dua-jawshan")!.sources[1].text,/same chain/);
 assert.match(readingConnection("dua-iftitah")!.sources[0].text,/not directly attribute composition/);
});

import {daylight,readingDay} from "../../apps/web/lib/hijri";
test("Raghaib recurs on a calculated Thursday, not a constant Hijri day",()=>{
 const r=readings.find(x=>x.id==="raghaib")!;
 const days=new Set<number>();
 for(let y=1440;y<=1460;y++){
  const d=readingDay(r,y); days.add(d);
  assert.ok(d>=1&&d<=7);
  assert.equal(daylight(y,r.month,d).getUTCDay(),4);
 }
 assert.equal(days.size,7);
 assert.equal(readingDay(readings.find(x=>x.id==="dua-ummdawud")!,1448),15);
});

test("all remaining annual identities retain distinct historical and commemorative evidence",()=>{
 for(const id of ["tasua","habib-zuhayr","karbala-burial","ruqayya","eid-zahra","ali-akbar-birth","mukhtar","masuma-birth"]){
  const r=readings.find(x=>x.id===id)!;
  const c=readingConnection(id)!;
  assert.equal(c.annualId,id);
  assert.ok(r.verses!.length>=2&&c.sources.length>=3,id);
  assert.ok(c.sources.every(s=>s.locator&&s.href.startsWith("https://")));
  assert.equal(new Set(c.sources.map(s=>s.href)).size,c.sources.length,id);
 }
 assert.equal(readingConnection("karbala-burial")!.relation,"different date");
 assert.match(readingConnection("karbala-burial")!.note,/13 Muḥarram.*11 Muḥarram/);
 assert.match(readingConnection("tasua")!.sources[0].text,/without an individual grade/);
 assert.match(readingConnection("ruqayya")!.note,/no early source checked here/);
 assert.match(readingConnection("ali-akbar-birth")!.sources[1].text,/al-Aṣghar.*al-Akbar/);
 assert.match(readingConnection("mukhtar")!.sources[3].text,/ḥasan/);
 assert.match(readingConnection("masuma-birth")!.sources[3].text,/unnamed intermediary/);
 assert.deepEqual(readingConnection("eid-zahra")!.sources[1].href,readingConnection("minor-occultation")!.sources[0].href);
});
