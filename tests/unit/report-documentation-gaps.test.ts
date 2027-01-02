import {test} from "node:test";
import assert from "node:assert/strict";
import {gradeGroups,gradeChecks} from "../../apps/web/lib/report-grading-evidence";
import {routeGapReviews} from "../../apps/web/lib/report-route-gaps";
import {reports,findReports,hasArabicPassage,hasGradingAttribution} from "../../apps/web/lib/report-directory";
test("documentation gap filters are exact complements, not authentication judgments",()=>{
 const filters=[
  ["missing-chains",5,(r:typeof reports[number])=>!r.routes.length],
  ["missing-passages",0,(r:typeof reports[number])=>!hasArabicPassage(r)],
  ["missing-grades",46,(r:typeof reports[number])=>!hasGradingAttribution(r)]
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


test("grading categories are exhaustive, disjoint, and record-specific",()=>{
 const groupIds=Object.values(gradeGroups).flat();
 assert.equal(groupIds.length,244);
 assert.equal(new Set(groupIds).size,244);
 assert.deepEqual([...groupIds].sort(),reports.map(r=>r.id).sort());
 const counts={"named-grade":97,collection:98,"chain-status":3,"non-selection":3,"narrator-only":1,ungraded:42};
 for(const [category,count] of Object.entries(counts)){
  const matches=findReports("","","",category);
  assert.equal(matches.length,count);
  assert.ok(matches.every(r=>r.grading===category));
  assert.deepEqual(findReports("","Twelver Shia","context-4-58",category).map(r=>r.id),matches.filter(r=>r.tradition==="Twelver Shia"&&r.links.some(l=>l.topic.id==="context-4-58")).map(r=>r.id));
 }
 assert.equal(findReports("","","","without-individual-grade").length,147);
 for(const [id,check] of Object.entries(gradeChecks)){
  const r=reports.find(r=>r.id===id)!;
  assert.equal(r.grading,"named-grade");
  assert.equal(r.grade,check.grade);
  assert.ok(check.label&&check.limit&&check.url.startsWith("https://"));
  assert.equal(findReports(r.url,"","","named-grade").length,1,id);
 }
 assert.match(gradeChecks["thaqalayn-1-4-52-1"].grade,/first route majhūl.*second ṣaḥīḥ/);
 assert.match(gradeChecks["thaqalayn-1-4-13-5"].limit,/do not assign/);
 assert.match(gradeChecks["ibnmajah-144"].limit,/cannot be transferred/);
 const patience=reports.find(r=>r.id==="thaqalayn-2-1-47-3")!;
 assert.equal(patience.routes[1][0],"ʿAlī ibn Muḥammad al-Qāsānī");
 assert.deepEqual(patience.routes[0].slice(2),patience.routes[1].slice(1));
});

test("the five unmapped route reviews do not invent chains or promote grades",()=>{
 const gaps=findReports("","","","missing-chains");
 assert.equal(reports.filter(r=>r.routes.length>0).length,239);
 assert.deepEqual(Object.keys(routeGapReviews).sort(),gaps.map(r=>r.id).sort());
 assert.deepEqual(reports.filter(r=>r.routeGapReview).map(r=>r.id).sort(),gaps.map(r=>r.id).sort());
 for(const r of gaps){
  const review=r.routeGapReview;
  assert.equal(r.routes.length,0);
  assert.notEqual(r.grading,"named-grade");
  assert.equal(review.checked,"2 January 2027");
  assert.ok(review.finding.length>100&&review.limit.length>100);
  assert.ok(review.sources.length>=4&&review.sources.every(s=>s.label&&new URL(s.url).protocol==="https:"));
  assert.equal(new Set(review.sources.map(s=>s.url)).size,review.sources.length);
 }
 assert.match(routeGapReviews["thaqalayn-34-1-11-2"].finding,/compiler’s prose/);
 assert.match(routeGapReviews["thaqalayn-32-1-156-3"].limit,/not two independent routes/);
 assert.match(routeGapReviews["thaqalayn-32-1-67-2"].finding,/not been individually collated/);
});
