import test from "node:test";
import assert from "node:assert/strict";
import {closeReadings} from "../../apps/web/lib/edition-matches";
import {guidesByPerson} from "../../apps/web/lib/reading-people";
import {researchGuides} from "../../apps/web/lib/turath-paths";
import {guideComparisonsByVerse} from "../../apps/web/lib/guide-comparisons";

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
 assert.equal(Object.keys(closeReadings.guides).length,124);
 assert.equal(Object.keys(closeReadings.karbala).length,16);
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

const ziyaratCases=[
 ["ziyarat-waritha","19:6","https://sunnah.com/bukhari:3092","not a single established invariant list"],
 ["ziyarat-amin-allah","89:27","https://sunnah.com/muslim:2999","not independent testimony"],
 ["ziyarat-jamia-kabira","17:111","https://sunnah.com/muslim:1218a","not evidence of the same later visitation instructions"],
 ["ziyarat-arbaeen","16:44","https://sunnah.com/bukhari:3461","not a report about Karbala"],
 ["ziyarat-fatima-masuma","2:255","https://sunnah.com/bukhari:7510","unnamed intermediary remains unnamed"],
 ["ziyarat-husayn-shrine","3:8","https://sunnah.com/tirmidhi:2140","small wording difference in a common report"]
] as const;
test("All eight original Ziyarat guides have selected passage comparisons; newer shelf entries are not counted",()=>{
 const original=researchGuides.filter(g=>g.category==="Ziyarat"&&["ziyarat-ashura","ziyarat-al-yasin",...ziyaratCases.map(c=>c[0])].includes(g.id));
 assert.equal(original.length,8);
 assert.ok(original.every(g=>closeReadings.guides[g.id]));
 for(const [id,ref,report,limit] of ziyaratCases){
  const g=original.find(g=>g.id===id),c=closeReadings.guides[id];
  assert.ok(g?.verses.includes(ref),id);
  assert.ok(c.sources.some(s=>s.url===g?.url),id);
  assert.ok(c.sources.some(s=>s.url==="https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"),id);
  assert.ok(c.sources.some(s=>s.url==="https://thaqalayn.com/quran/"+ref.replace(":","/")),id);
  assert.ok(c.sources.some(s=>s.url===report),id);
  assert.ok((c.challenge+" "+c.reading).includes(limit),id);
  assert.equal(c.reviewedOn,"1 January 2027");
  assert.ok(c.sources.every(s=>s.locator.length>10));
 }
});


const bookCases=[
 ["uyun-akhbar-al-rida","3:61","https://sunnah.com/muslim:2404d","grammatical allocation"],
 ["amali-al-mufid","33:57","https://thaqalayn.com/hadith/13/31/2/1","inheritance dispute"],
 ["khisal","42:38","https://thaqalayn.com/hadith/10/13/3/1","editorial comparison"],
 ["ghayba-numani","7:187","https://thaqalayn.com/hadith/27/1/50/6","identification needs edition collation"],
 ["bihar-promised-mahdi","7:187","https://thaqalayn.com/hadith/27/1/50/3","not additional independent routes"],
 ["ghayba-tusi","34:18","https://thaqalayn.com/hadith/9/3/89/3","not another independent correspondent"],
 ["selections-usul-al-kafi","5:6","https://thaqalayn.com/hadith/1/1/0/10","not a grade for the complete English selection"],
 ["mizan-fatiha","1:6","https://quran.com/1:6/tafsirs/en-tafisr-ibn-kathir","not an independent early transmitter"],
 ["enlightening-commentary-nahl","16:68","https://sunnah.com/bukhari:5684","not medical advice"],
 ["divine-lights-nur","24:35","https://quran.com/24:35/tafsirs/en-tafisr-ibn-kathir","not independently confirm"],
 ["hidden-truths-light","24:35","https://quran.com/24:35/tafsirs/en-tafisr-ibn-kathir","separate thematic association"]
] as const;

test("Eleven original book guides retain exact edition and comparative source boundaries",()=>{
 for(const [id,verse,source,limit] of bookCases){
  const g=researchGuides.find(g=>g.id===id),c=closeReadings.guides[id];
  assert.ok(g,id);
  assert.ok(g.verses.includes(verse),id);
  assert.equal(c.sources[0].url,g.url);
  assert.ok(c.sources[0].name.includes(g.edition),id);
  assert.ok(c.sources.some(s=>s.url===source),id);
  assert.ok(c.sources.every(s=>s.locator.length>10),id);
  assert.ok((c.reading+" "+c.challenge).includes(limit),id);
  assert.equal(c.reviewedOn,"1 January 2027");
 }
 assert.ok(guidesByPerson.rida.includes("uyun-akhbar-al-rida"));
 assert.ok(guidesByPerson.fatima.includes("amali-al-mufid"));
 assert.ok(guidesByPerson.ali.includes("khisal"));
});

test("Every selected comparison has a reciprocal thematic link for each listed verse",()=>{
 for(const [id] of Object.entries(closeReadings.guides)){
  const g=researchGuides.find(g=>g.id===id);
  assert.ok(g,id);
  for(const verse of g.verses){
   const found=guideComparisonsByVerse.get(verse)?.filter(link=>link.href==="/turath/reading/"+id+"/");
   assert.equal(found?.length,1,id+" "+verse);
  }
 }
});

test("All 22 original books now have passage-specific comparisons, not a claim about the expanded shelf",()=>{
 const bookIds=[...bookCases.map(c=>c[0]),"glimpses-musnad","mizan-al-hikmah","message-najran","fatimah-fadak","maqtal-muqarram","nafas-al-mahmum","tuhaf-al-uqul","nahj-letter-53","ghurar-justice","saduq-kursi","murajaat-48"];
 assert.equal(new Set(bookIds).size,22);
 for(const id of bookIds){
  const g=researchGuides.find(x=>x.id===id),c=closeReadings.guides[id];
  assert.ok(g&&c,id);
  assert.equal(c.sources[0].url,g.url);
  assert.ok(c.sources[0].name.includes(g.edition),id);
  assert.ok(c.sources.length>=(bookCases.some(x=>x[0]===id)?2:4),id);
  assert.ok(c.sources.every(s=>s.locator.length>10),id);
  assert.equal(c.reviewedOn,"1 January 2027");
  for(const ref of g.verses)assert.ok(guideComparisonsByVerse.get(ref)?.some(r=>r.href==="/turath/reading/"+id+"/"),id+ref);
 }
 const books=researchGuides.filter(g=>g.category!=="Dua"&&g.category!=="Ziyarat");
 assert.equal(books.length,200);
 assert.equal(books.filter(g=>closeReadings.guides[g.id]).length,100);
 assert.equal(Object.keys(closeReadings.guides).length,124);
 assert.match(closeReadings.guides["glimpses-musnad"].challenge,/specific chain weak/);
 assert.match(closeReadings.guides["mizan-al-hikmah"].challenge,/Neither re-publication constitutes an independent chain/);
 assert.match(closeReadings.guides["fatimah-fadak"].reading,/30:38/);
 assert.match(closeReadings.guides["saduq-kursi"].challenge,/reference problem/);
 assert.match(closeReadings.guides["murajaat-48"].challenge,/real grade disagreement/);
 assert.ok(guidesByPerson.fatima.includes("fatimah-fadak"));
 assert.ok(guidesByPerson.hasan.includes("tuhaf-al-uqul"));
});
