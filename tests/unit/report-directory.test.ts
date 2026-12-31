import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {reports,findReports,byId} from "../../apps/web/lib/report-directory";
import {readings} from "../../apps/web/lib/report-notes";
import {transmissionAudits} from "../../apps/web/lib/report-transmission-audits";
import {reportKey} from "../../apps/web/lib/report-path";
import {register} from "../../apps/web/lib/build-register";
import {publishedStudies} from "../../apps/web/lib/archive-records";
import {debateFor} from "../../apps/web/lib/debates";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import {validUpdates} from "../../apps/web/lib/research-updates";

test("Every reviewed report resolves and every route comparison links back to a source",()=>{
  assert.equal(byId.size,reports.length);
  for(const r of reports){
    assert.equal(reportKey(r.url),r.id);
    assert.ok(r.links.length && r.links.every(l=>l.topic?.verse));
    assert.ok(r.routes.every(chain=>chain.length>1));
  }
  for(const [id,n] of readings){
    const r=byId.get(id)!;
    assert.ok(r.routes.length,id);
    assert.ok(n.parallels.every(k=>k!==id&&byId.has(k)));
    for(const name of n.shared??[]){
      assert.ok(r.routes.flat().includes(name));
      assert.ok(r.routes.filter(t=>t.includes(name)).length>1||n.parallels.some(k=>byId.get(k)?.reading?.shared?.includes(name)));
    }
  }
  assert.equal(reportKey("https://sunnah.com/muslim/44/50"),"muslim-2404d");
  assert.equal(reportKey("https://thaqalayn.com/quran/2/124"),undefined);
  assert.equal(reportKey("https://sunnah.com.evil.invalid/muslim:2424"),undefined);
});
test("Arabic numerals, distinct passages, narrator search and study filtering",()=>{
  assert.ok(findReports("٣:٦١","","","notes").some(x=>x.id==="muslim-2404d"));
  assert.ok(findReports("3:61","","","").every(r=>r.links.some(l=>l.topic.verse==="3:61")));
  assert.ok(findReports("الكساء","Twelver Shia","purification","chains").length);
  assert.deepEqual(findReports("١/٤/٢/٢","","","").map(r=>r.id),["thaqalayn-1-4-2-2"]);
  assert.equal(findReports("Bukayr ibn Mismar","","","notes").length,2);
  assert.equal(findReports("","","not-a-study","").length,0);
  const linked=findReports("","","context-1-5","");
  const role=(id:string)=>linked.find(r=>r.id===id)?.links.find(l=>l.topic.id==="context-1-5")?.role;
  for(const id of ["bukhari-8","thaqalayn-3-4-1-1"])assert.equal(role(id),"Thematic link");
  for(const id of ["muslim-2725a","thaqalayn-1-4-1-1"])assert.equal(role(id),"Supplement · Scope");
});
test("All current Mizan report links are in the bibliography and a stale comparison fails closed",()=>{
  const changes=validUpdates(updates,catalogue);
  const editions=catalogue.map(e=>{
    const u=changes.find(c=>c.id===e.id);
    return u?{...e,analysis:{...e.analysis,...u.analysis},issued:u.issued,digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")}:e;
  });
  const studies=editions.map(e=>{
    const [surah,ayah]=e.verse.split(":").map(Number);
    return {id:e.id,surah,ayah,title:e.question,scope:e.claim,method:e.method,review:"pending",references:e.citations.map(c=>({...c,question:c.work}))};
  });
  const index=register({studies,editions});
  for(const s of publishedStudies({studies,editions})){
    if(s.id.startsWith("context-"))continue;
    for(const ref of s.references){
      if(/^https:\/\/(sunnah\.com\/|thaqalayn\.com\/hadith\/)/.test(ref.url)){
        const key=reportKey(ref.url);
        assert.ok(key && byId.get(key)?.links.some(l=>l.topic.id===s.id),ref.url);
      }
    }
  }
  for(const r of index){
    for(const link of r.links)assert.ok(byId.get(r.id)?.links.some(l=>l.topic.id===link.study),r.id);
  }
  const s=publishedStudies({studies,editions}).find(s=>s.id==="purification")!;
  if(s.edition?.digest==="d2db8712fbdc824af850439c66a1f4c0de5c1f90925df756bac92d02a8ebf286"){
    assert.equal(debateFor(s)?.open,true);
    assert.equal(debateFor({...s,edition:{...s.edition,digest:"f".repeat(64)}}),null);
  }
});

test("twelve-leader audits distinguish common witnesses, different predicates and a missing Twelver link",()=>{
  assert.equal(transmissionAudits.size,4);
  const ids=["muslim-1821a","muslim-1821d","bukhari-7222","thaqalayn-1-4-126-18"];
  for(const id of ids){
    const r=byId.get(id)!;
    assert.ok(r.audit && !r.reading,id+" · supplement outside the evidence pin");
    assert.ok(r.routes.length && r.audit.grade && r.audit.test,id);
    assert.ok(r.audit.parallels.every(other=>byId.has(other)&&other!==id),id);
    assert.ok(r.audit.sources.every(s=>s.url.startsWith("https://")&&s.label.trim()),id);
    assert.ok(findReports("","", "twelve-successors","notes").some(x=>x.id===id));
  }
  const a=byId.get("muslim-1821a")!;
  assert.equal(a.routes.length,2);
  assert.deepEqual(a.routes.map(path=>path.slice(-2)),[["Ḥuṣayn","Jābir ibn Samura"],["Ḥuṣayn","Jābir ibn Samura"]]);
  for(const id of ids.slice(0,3))assert.ok(byId.get(id)!.routes.every(path=>path.at(-1)==="Jābir ibn Samura"));
  const shia=byId.get(ids[3])!;
  assert.ok(shia.routes[0].includes("Unspecified link(s): marfūʿ"));
  assert.match(shia.audit!.grade!,/6\/233/);
  assert.match(shia.audit!.limit,/counting and wording problem/);
  assert.ok(shia.audit!.sources.some(s=>s.url.endsWith("/126/17")));
  assert.ok(findReports("١/٤/١٢٦/١٨","Twelver Shia","","chains").some(x=>x.id===shia.id));
});
