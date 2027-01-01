import test from "node:test";
import assert from "node:assert/strict";
import {closeReadings} from "../../apps/web/lib/edition-matches";
import {guidesByPerson} from "../../apps/web/lib/reading-people";
import {researchGuides} from "../../apps/web/lib/turath-paths";

const cases=[
 ["sahifa-illness","21:83","5641","refused"],
 ["sahifa-makarim-al-akhlaq","2:262","106a","al-baṭar"],
 ["sahifa-children","25:74","7138","descent alone"],
 ["sahifa-neighbours","4:36","6014","not actually confer inheritance"],
 ["sahifa-repentance","39:53","2449","outstanding claim"],
 ["sahifa-completing-quran","16:44","3788","overlapping witness Zayd"],
 ["sahifa-farewell-ramadan","2:183","760a","disputed calendar calculation"],
 ["sahifa-arafah","42:11","6357","grammar of address"]
] as const;
test("Eight existing Ṣaḥīfah guides have source-specific comparisons and precise source limits",()=>{
 for(const [i,[id,verse,number,limitation]] of cases.entries()){
  const c=closeReadings.guides[id],g=researchGuides.find(g=>g.id===id);
  assert.ok(g?.verses.includes(verse),id);
  assert.equal(c.reviewedOn,"1 January 2027");
  assert.equal(c.sources[0].url,g?.url);
  assert.match(c.sources[0].locator,/Prayer \d+, §§/);
  assert.match(c.sources[1].url,/^https:\/\/thaqalayn\.com\/duas\/sahifa-sajjadiya-/);
  assert.ok(c.sources[1].locator.includes(["3–14","14–16","17–23","3–14","65–71","20–29","88–95","104–108"][i]),id);
  assert.ok(c.sources.some(s=>s.url.startsWith("https://sunnah.com/")&&s.url.endsWith(number)),id);
  assert.ok(c.challenge.includes(limitation),id);
  assert.ok(guidesByPerson.sajjad.includes(id),id);
 }
 assert.equal(Object.keys(closeReadings.guides).length,20);
 assert.equal(Object.keys(closeReadings.karbala).length,6);
});


const prayerCases=[
 ["dua-kumayl","7:156","https://sunnah.com/bukhari:6469","not the attribution of this prayer"],
 ["dua-tawassul","20:109","https://sunnah.com/tirmidhi:3578","posthumous invocation of the whole list"],
 ["dua-arafah-husayn","16:78","https://sunnah.com/bukhari:6502","not modern embryology"],
 ["dua-ahd-baqir","19:87","https://sunnah.com/bukhari/64/211","Edition pagination needs reconciliation"],
 ["dua-iftitah","15:49","https://sunnah.com/bukhari:6469","not establish a fully independent chain"],
 ["dua-abu-hamza","1:5","https://sunnah.com/tirmidhi/37/102","not settle every case"]
] as const;
test("All sixteen original Dua guides now have substantive passage-level comparisons",()=>{
 const original=researchGuides.filter(g=>g.category==="Dua"&&(g.id.startsWith("dua-")||/^sahifa-[a-z]/.test(g.id)));
 assert.equal(original.length,16);
 assert.ok(original.every(g=>closeReadings.guides[g.id]));
 for(const [id,ref,report,limit] of prayerCases){
  const guide=original.find(g=>g.id===id),c=closeReadings.guides[id];
  assert.ok(guide?.verses.includes(ref),id);
  assert.ok(c.sources.some(s=>s.url===guide?.url),id);
  assert.ok(c.sources.some(s=>s.url==="https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"),id);
  assert.ok(c.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")),id);
  assert.ok(c.sources.some(s=>s.url===report),id);
  assert.ok(c.challenge.includes(limit),id);
  assert.equal(c.reviewedOn,"1 January 2027");
  assert.ok(c.sources.every(s=>s.locator.length>10));
 }
});
