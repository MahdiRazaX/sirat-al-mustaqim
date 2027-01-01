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
 assert.equal(Object.keys(closeReadings.guides).length,14);
 assert.equal(Object.keys(closeReadings.karbala).length,6);
});
