import {test} from "node:test";
import assert from "node:assert/strict";
import {reports,findReports,hasArabicPassage,hasGradingAttribution} from "../../apps/web/lib/report-directory";
test("documentation gap filters are exact complements, not authentication judgments",()=>{
 const filters=[
  ["missing-chains",5,(r:typeof reports[number])=>!r.routes.length],
  ["missing-passages",47,(r:typeof reports[number])=>!hasArabicPassage(r)],
  ["missing-grades",35,(r:typeof reports[number])=>!hasGradingAttribution(r)]
 ] as const;
 for(const [level,count,predicate] of filters){
  assert.equal(findReports("","","",level).length,count);
  assert.deepEqual(findReports("","","",level).map(r=>r.id),reports.filter(predicate).map(r=>r.id));
  assert.deepEqual(findReports("","Twelver Shia","context-4-58",level).map(r=>r.id),reports.filter(r=>r.tradition==="Twelver Shia"&&r.links.some(l=>l.topic.id==="context-4-58")&&predicate(r)).map(r=>r.id));
 }
 assert.deepEqual(findReports("","","","missing-chains").map(r=>r.id).sort(),["thaqalayn-34-1-11-2","thaqalayn-9-2-5-12","thaqalayn-32-1-156-3","thaqalayn-32-1-67-2","thaqalayn-32-2-58-362"].sort());
 assert.equal(findReports("1/4/59/2","","","missing-passages").length,0);
 assert.equal(findReports("1/4/59/2","","","passages").length,1);
});
