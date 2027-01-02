import {test} from "node:test";
import assert from "node:assert/strict";
import {arabicReportChecks} from "../../apps/web/lib/arabic-report-checks";
import {reportKey} from "../../apps/web/lib/report-path";
import {reports,byId,findReports} from "../../apps/web/lib/report-directory";
test("Arabic wording checks retain the registered edition and are individually searchable",()=>{
 assert.equal(arabicReportChecks.size,100);
 for(const [id,a] of arabicReportChecks){
  const r=byId.get(id)!;
  assert.ok(r.audit||r.reading,id);
  assert.equal(reportKey(a.source),id);
  assert.match(a.locator,/\p{Script=Arabic}/u);
  assert.ok(findReports(a.locator,"","","passages").some(x=>x.id===id),id);
  assert.equal(r.arabicCheck,a);
 }
 assert.equal(reports.filter(r=>r.passage||r.audit?.arabicLocator||r.arabicCheck).length,244);
 assert.match(arabicReportChecks.get("thaqalayn-24-2-14-10")!.finding,/could not be reopened/);
 assert.match(arabicReportChecks.get("tirmidhi-3733")!.finding,/weak/);
 assert.match(arabicReportChecks.get("abudawud-4282")!.finding,/paternal-name/);
});
test("new checks retain named grades, route convergence and Quran-context boundaries",()=>{
 assert.match(arabicReportChecks.get("thaqalayn-1-4-80-5")!.finding,/rather than reporting a birth/);
 assert.match(arabicReportChecks.get("thaqalayn-1-4-82-1")!.finding,/denies a later time/);
 assert.match(arabicReportChecks.get("thaqalayn-3-4-1-1")!.finding,/19:31, not 1:5/);
 assert.match(arabicReportChecks.get("thaqalayn-3-4-9-1")!.finding,/muwaththaq/);
 assert.match(arabicReportChecks.get("thaqalayn-1-2-18-3")!.finding,/not a new primary witness/);
 assert.match(arabicReportChecks.get("tirmidhi-3095")!.finding,/Darussalam displays weak/);
});
test("six 4:58 companion records distinguish lexical wording, overlap and grades",()=>{
 const checks=[2,3,4,5,6,7].map(n=>arabicReportChecks.get("thaqalayn-1-4-59-"+n)!);
 assert.match(checks[0].finding,/al-Riḍā/);
 assert.match(checks[1].finding,/same Imam/);
 assert.match(checks[2].finding,/report 6 shares/);
 assert.match(checks[3].finding,/does not explicitly quote 4:58/);
 assert.match(checks[4].finding,/report 4/);
 assert.match(checks[5].finding,/ʿālim, rather than explicitly imām/);
 assert.match(arabicReportChecks.get("thaqalayn-5-3-94-3")!.finding,/0\/227 is invalid/);
});

test("All forty-seven previously missing checked witnesses retain specific wording and separate source attribution",()=>{
 const ids=["bukhari-1","bukhari-1417","bukhari-338","bukhari-53","bukhari-5507","bukhari-6491","bukhari-7219","bukhari-4400","bukhari-4339","bukhari-3461","bukhari-2587","bukhari-3698","bukhari-3456","bukhari-4596","bukhari-4154","thaqalayn-2-1-72-3","thaqalayn-2-1-164-1","thaqalayn-8-1-66-1","thaqalayn-1-4-108-7","thaqalayn-2-2-34-1","thaqalayn-3-1-40-4","thaqalayn-1-3-23-6","thaqalayn-10-4-91-1","thaqalayn-3-4-2-15","thaqalayn-1-3-2-4","thaqalayn-1-3-10-9","thaqalayn-1-3-10-10","thaqalayn-2-1-139-9","thaqalayn-9-4-2-7","thaqalayn-29-1-32-8","thaqalayn-29-1-79-1","thaqalayn-29-1-26-2","thaqalayn-28-1-30-1","thaqalayn-12-1-1-270","thaqalayn-34-1-59-1","thaqalayn-43-2-7-12","muslim-1406d","muslim-1823","muslim-2404a","muslim-2404b","muslim-2699a","muslim-686a","muslim-193a","muslim-2704a","muslim-1827","muslim-2808a","abudawud-3646"];
 for(const id of ids){
  const c=arabicReportChecks.get(id)!; assert.ok(c, id);
  assert.equal(c.checked,"2 January 2027");
  assert.equal(reportKey(c.source),id);
  assert.ok(byId.get(id)?.arabicCheck===c,id);
  assert.ok(findReports(c.locator,"","","passages").some(r=>r.id===id),id);
  assert.ok(!findReports(c.locator,"","","missing-passages").some(r=>r.id===id),id);
 }
 assert.match(arabicReportChecks.get("bukhari-7219")!.finding,/ʿUmar’s speech/);
 assert.match(arabicReportChecks.get("bukhari-53")!.finding,/does not name an annual calculation/);
 assert.match(arabicReportChecks.get("bukhari-4596")!.finding,/co-transmitter is unnamed/);
 assert.match(arabicReportChecks.get("thaqalayn-2-1-164-1")!.finding,/not a second individual grade/);
 assert.match(arabicReportChecks.get("thaqalayn-2-1-72-3")!.finding,/muwaththaq ka-l-ṣaḥīḥ/);
 assert.equal(arabicReportChecks.get("bukhari-2587")!.alternate?.url,"https://beta.sunnah.com/bukhari:2587");
 assert.equal(arabicReportChecks.get("abudawud-3646")!.alternate?.url,"https://beta.sunnah.com/abudawud:3646");
 assert.match(arabicReportChecks.get("thaqalayn-9-4-2-7")!.finding,/not an independent primary witness/);
 assert.match(arabicReportChecks.get("muslim-2404a")!.finding,/both confirmations are from Saʿd/i);
 assert.match(arabicReportChecks.get("thaqalayn-3-1-40-4")!.finding,/second ḥasan/);
 assert.match(arabicReportChecks.get("thaqalayn-34-1-59-1")!.finding,/No named individual grade/);
 assert.match(arabicReportChecks.get("thaqalayn-1-3-10-9")!.finding,/does not identify Abū Muḥammad/);
 assert.equal(findReports("","","","missing-passages").length,0);
});
