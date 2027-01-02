import {test} from "node:test";
import assert from "node:assert/strict";
import {arabicReportChecks} from "../../apps/web/lib/arabic-report-checks";
import {reportKey} from "../../apps/web/lib/report-path";
import {reports,byId,findReports} from "../../apps/web/lib/report-directory";
test("Arabic wording checks retain the registered edition and are individually searchable",()=>{
 assert.equal(arabicReportChecks.size,53);
 for(const [id,a] of arabicReportChecks){
  const r=byId.get(id)!;
  assert.ok(r.audit||r.reading,id);
  assert.equal(reportKey(a.source),id);
  assert.match(a.locator,/\p{Script=Arabic}/u);
  assert.ok(findReports(a.locator,"","","passages").some(x=>x.id===id),id);
  assert.equal(r.arabicCheck,a);
 }
 assert.equal(reports.filter(r=>r.passage||r.audit?.arabicLocator||r.arabicCheck).length,197);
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
