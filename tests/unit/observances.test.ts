import {test} from "node:test";
import assert from "node:assert/strict";
import additions from "../../apps/web/lib/occasion-sources.json";
import reviewed from "../../apps/web/lib/calendar-reviewed.json";
import {
  categories,groupDates,hijriDate,hijriMonths,localDay,months,nextDates,
  observances,occurrences
} from "../../apps/web/lib/observances";

const day=86400000;
const iso=(time:number)=>new Date(time).toISOString().slice(0,10);

test("the public schedule includes only records with a reviewed source, edition and locator",()=>{
  const references={...additions,...reviewed};
  assert.deepEqual(observances.map(e=>e.heading).sort(),Object.keys(references).sort(),
    "Regenerate from the private export with scripts/calendar/compile.mjs --release");
  for(const ref of Object.values(references)){
    assert.ok(ref.label.trim()&&ref.locator.trim());
    const url=new URL(ref.url);
    assert.ok(url.protocol==="https:"&&!url.username&&!url.password);
  }
});

test("each released calendar record has an original locator, an allowed category and only published alternatives",()=>{
  assert.ok(observances.length);
  const byID=new Map(observances.map(e=>[e.id,e]));
  assert.equal(byID.size,observances.length);
  assert.equal(new Set(observances.map(e=>e.line)).size,observances.length);
  assert.equal(months.length,12);
  for(const e of observances){
    assert.match(e.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(e.title&&e.heading&&Object.hasOwn(categories,e.category));
    assert.ok(Number.isInteger(e.line)&&e.line>48&&e.line<849);
    assert.ok(e.month>=1&&e.month<=months.length&&e.rule.endsWith(months[e.month-1]));
    if(e.source)assert.equal(new URL(e.source).protocol,"https:");
    for(const alternate of e.variants){
      assert.notEqual(e.id,alternate);
      assert.ok(byID.get(alternate)?.variants.includes(e.id));
    }
    const rows=occurrences.filter(o=>o.event.id===e.id);
    assert.equal(new Set(rows.map(r=>r.year)).size,rows.length);
    assert.equal(rows.length,hijriMonths.filter(m=>m.month===e.month).length,e.id);
  }
});

test("the civil projection matches Islamic civil dates throughout both leap years and the partial final month",()=>{
  const civil=new Intl.DateTimeFormat("en-GB",{
    year:"numeric",month:"numeric",day:"numeric",calendar:"islamic-civil",timeZone:"UTC",numberingSystem:"latn"
  });
  assert.equal(civil.resolvedOptions().calendar,"islamic-civil");
  for(let t=Date.parse("2025-01-01");t<=Date.parse("2032-12-31");t+=day){
    const {year,month,day:date}=Object.fromEntries(civil.formatToParts(t).map(({type,value})=>[type,Number(value)]));
    assert.deepEqual(hijriDate(iso(t)),{year,month,day:date},iso(t));
  }
  for(const d of ["2024-12-31","2033-01-01","2027-02-29","2028-02-30","2025-04-31","2027-1-1","2027-01-01T00:00:00Z"]){
    assert.equal(hijriDate(d),null,d);
  }
});

test("entries occur once at the requested Hijri day, sunset eve, first Thursday or final day",()=>{
  assert.equal(new Set(occurrences.map(o=>o.event.id+":"+o.date)).size,occurrences.length);
  for(const row of occurrences){
    const {date,year,month,day:namedDay,event}=row;
    const night=event.rule.startsWith("Night of ");
    const thursday=event.rule==="First Thursday evening of Rajab";
    assert.equal(event.evening,night||thursday);
    assert.equal(month,event.month);
    assert.deepEqual(hijriDate(iso(Date.parse(date)+(night?day:0))),{year,month,day:namedDay});
    assert.equal(row.hijri,(night?"Night of ":"")+namedDay+" "+months[month-1]+" "+year);
    if(thursday){
      assert.equal(new Date(date).getUTCDay(),4);
      assert.ok(namedDay<=7);
    }else if(event.rule==="Final day of Dhu al-Qi'dah"){
      assert.deepEqual(hijriDate(iso(Date.parse(date)+day)),{year,month:month+1,day:1});
    }else assert.equal(row.hijri,event.rule+" "+year);
  }
});

test("today follows the reader’s time zone through midnight and daylight saving transitions",()=>{
  const dayInToronto=(s:string)=>localDay(new Date(s),"America/Toronto");
  assert.equal(dayInToronto("2027-03-14T04:59:59Z"),"2027-03-13");
  assert.equal(dayInToronto("2027-03-14T05:00:00Z"),"2027-03-14");
  assert.equal(dayInToronto("2027-03-15T04:00:00Z"),"2027-03-15");
  assert.equal(dayInToronto("2027-11-07T05:30:00Z"),"2027-11-07");
  assert.equal(dayInToronto("2027-11-07T06:30:00Z"),"2027-11-07");
  assert.equal(dayInToronto("2027-11-08T04:30:00Z"),"2027-11-07");
  const instant=new Date("2027-01-01T00:15:00Z");
  assert.equal(localDay(instant,"Asia/Kolkata"),"2027-01-01");
  assert.equal(localDay(instant,"America/Los_Angeles"),"2026-12-31");
  assert.throws(()=>localDay(instant,"Unknown/Zone"),RangeError);
});

test("upcoming dates keep every same-day event together and never wrap into the previous year",()=>{
  const all=groupDates(occurrences);
  assert.deepEqual(all.flatMap(d=>d.items),occurrences);
  assert.deepEqual(groupDates([...occurrences].reverse()).map(d=>d.date),all.map(d=>d.date));
  for(const [index,current] of all.entries()){
    assert.deepEqual(nextDates(current.date),all.slice(index,index+3));
    assert.deepEqual(nextDates(iso(Date.parse(current.date)+day),1),all.slice(index+1,index+2));
  }
  assert.deepEqual(nextDates("2026-02-29"),[]);
  assert.deepEqual(nextDates("2033-01-01"),[]);
  assert.deepEqual(nextDates("2027-01-01",-1),[]);
});

import {occasionKey,occasionMatches,monthCells,chosenOccurrence,matchDate} from "../../apps/web/lib/calendar";
import {occasionReading,citations,forTimeline,forPerson} from "../../apps/web/lib/calendar-context";

test("calendar search supports Persian and Arabic numerals, transliteration and shared date validation",()=>{
  for(const s of ["Husain","Hussain","Ḥusayn","Hussein"])assert.equal(occasionKey(s),"husayn");
  for(const q of ["٢٤ Dhu al-Hijjah","۲۴ Dhu al-Hijjah","Mubahala"])assert.deepEqual(observances.filter(e=>occasionMatches(e,q)).map(e=>e.id),["mubahilah"]);
  assert.equal(matchDate("2032-02-30"),"");
  const grid=monthCells("2027-05-08","2027-06-05");
  assert.equal(grid.length%7,0);
  assert.equal(grid.filter(Boolean).length,29);
  const rows=occurrences.filter(r=>r.event.id==="ghadir");
  assert.equal(chosenOccurrence(rows,"2027-05-25","2030-10-01")?.date,"2027-05-25");
});
test("every released date has a citation and contextual reading, with links back from lives and events",()=>{
  for(const e of observances){
    assert.ok(citations(e).length,e.id);
    const {links}=occasionReading(e.id);
    assert.ok(links.some(l=>l.href!=="/timeline/"&&l.href.startsWith("/")),e.id);
    assert.equal(new Set(links.map(l=>l.href)).size,links.length,e.id);
  }
  assert.ok(forTimeline("event-1").some(e=>e.id==="ghadir"));
  assert.ok(forPerson("fatima").some(e=>e.id==="mubahilah"));
});
