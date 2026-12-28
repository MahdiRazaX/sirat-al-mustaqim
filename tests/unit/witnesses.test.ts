import test from "node:test";
import assert from "node:assert/strict";
import {comparisonFor,choosePair,matchesQuery,questions} from "../../apps/web/lib/witnesses";
import {hasComparison} from "../../apps/web/lib/witness-path";
import reviews from "../../apps/web/lib/cumulative.json";
import records from "../../apps/web/lib/witnesses.json";
import {reportKey} from "../../apps/web/lib/report-path";

function review(id:string){
  const note=reviews.find(r=>r.id===id)!;
  return {...note,evidence:[]};
}
function read(id:string){
  const row=comparisonFor(review(id));
  assert.ok(row,id);
  return row;
}

test("each question has a matching evidence review, readable citations and both traditions",()=>{
  assert.equal(questions.length,26);
  assert.equal(new Set(questions.map(c=>c.id)).size,26);
  assert.equal(new Set(records.sources.map(p=>p.id)).size,79);
  assert.equal(new Set(records.sources.map(p=>p.url)).size,72);
  assert.equal(new Set(questions.flatMap(c=>c.refs)).size,79);
  assert.equal(questions.filter(c=>c.refs.includes("assembly")).length,7);
  for(const c of questions){
    assert.ok(hasComparison(c.id));
    const r=read(c.id);
    assert.equal(!!c.episode,c.refs.includes("assembly"));
    assert.equal(r.commentary.length,r.group==="Authority"?2:0);
    for(const p of r.passages){
      assert.ok(p.term&&p.grade&&p.at&&p.detail&&p.edition);
      if(p.record)assert.equal(reportKey(p.url),p.record);
      assert.ok(["thaqalayn.com","sunnah.com","almntqim.com","najafdesertlibrary.com","ablibrary.net","diwanalsunnah.com"].includes(new URL(p.url).hostname));
    }
  }
});
test("reject stale reviews, ambiguous copies, broken sources and altered Arabic pointers",()=>{
  const m=review("mubahilah");
  assert.equal(comparisonFor(null),null);
  assert.equal(comparisonFor({...m,status:"Upheld"}),null);
  assert.equal(comparisonFor({...m,pin:"other"}),null);
  assert.equal(comparisonFor({...m,reason:"changed"}),null);
  assert.equal(comparisonFor({...m,refs:[]}),null);
  assert.equal(hasComparison("__proto__"),false);
  for(const key of ["at","url","term","edition","grade","detail"] as const){
    const copy=structuredClone(records);
    copy.sources.find(r=>r.id==="family")![key]="changed";
    assert.equal(comparisonFor(m,copy),null);
  }
  const changed=structuredClone(records);
  changed.tafsir["3:61"][0].note="different";
  assert.equal(comparisonFor(m,changed),null);
  const duplicate=structuredClone(records);
  duplicate.sources.push(duplicate.sources.find(p=>p.id==="guests")!);
  assert.equal(comparisonFor(m,duplicate),null);
  assert.equal(comparisonFor(review("water-order"),duplicate)?.card.id,"water-order");
});
test("choose only two distinct sources in the current question",()=>{
  const row=read("kufa-court");
  const pair=choosePair(row.passages,"play","love");
  assert.deepEqual([...pair.shared],["Saʿīd ibn Abī Rāshid","Yaʿlā ibn Murrah"]);
  assert.equal(choosePair(row.passages,"play","yaala").shared.has("Saʿīd ibn Abī Rāshid"),false);
  assert.equal(choosePair(row.passages,"play","lineage").shared.size,0);
  assert.equal(choosePair(row.passages,"play","play12").shared.size,1);
  for(const invalid of ["play","other","designation",["play","love"],"__proto__"]){
    const r=choosePair(row.passages,"play",invalid);
    assert.ok(r.adjusted);
    assert.equal(r.second.id,"love");
  }
  for(const c of questions){
    const {passages}=read(c.id);
    for(const a of passages)for(const b of passages)if(a!==b){
      const p=choosePair(passages,a.id,b.id);
      assert.equal(p.adjusted,false);
      assert.equal(p.first,a);
      assert.equal(p.second,b);
    }
  }
});
test("route comparisons preserve disputed names and distinguish an ambiguous witness",()=>{
  assert.equal(choosePair(read("mubahilah").passages,"guests","family").shared.size,5);
  assert.equal(choosePair(read("yazid-pledge").passages,"letter","pledge").shared.size,0);
  assert.equal(choosePair(read("prophetic-choice").passages,"prediction","precedent").shared.size,3);
  assert.equal(choosePair(read("mahdi-lineage").passages,"fatima","fatima2").shared.size,4);
  assert.ok(matchesQuery(read("mubahilah"),"٣:٦١"));
  assert.ok(matchesQuery(read("kufa-court"),"يعلى"));
  assert.ok(matchesQuery(read("kufa-court"),"Yala"));
  assert.ok(matchesQuery(read("kufa-court"),"٢٤/٢/١٤/١٢"));
  assert.ok(!matchesQuery(read("imamate"),"4086"));
});

test("a Quran locator cannot match a chapter or page number in a report",()=>{
  const query=(s:string)=>questions.filter(c=>matchesQuery(read(c.id),s)).map(c=>c.id);
  assert.deepEqual(query("٢:٣٠"),["context-2-30"]);
  assert.deepEqual(query("2/124"),["imamate"]);
  assert.deepEqual(query("٤:٥٩"),["thaqalayn","prophetic-choice"]);
  assert.deepEqual(query("144"),["kufa-court"]);
  assert.deepEqual(query("24/2/14/12"),["kufa-court"]);
  assert.deepEqual(query("24/2/14/1"),[]);
});

test("ten evidence tests split the pinned sources without dropping or double counting any",()=>{
  const cards=questions.filter(c=>c.recheck);
  assert.equal(cards.length,10);
  for(const c of cards){
    const r=read(c.id);
    assert.equal(r.group,"Authority");
    assert.deepEqual(new Set(r.setAside.map(p=>p.id)),new Set(c.recheck!.exclude));
    assert.ok(r.retained.length>0);
    assert.equal(r.retained.length+r.setAside.length,c.refs.length);
    assert.ok(r.retained.every(p=>!r.setAside.includes(p)));
    assert.deepEqual(r.commentary.map(t=>new URL(t.url).hostname),["quran.com","thaqalayn.com"]);
    assert.ok(r.commentary[0].url.includes("/"+c.verse+"/"));
    assert.ok(r.commentary[1].url.endsWith("/"+c.verse.replace(":","/")));
    const copy=structuredClone(records);
    copy.cards.find(x=>x.id===c.id)!.recheck!.remaining="altered finding";
    assert.equal(comparisonFor(review(c.id),copy),null);
  }
  const copy=structuredClone(records);
  copy.cards.find(x=>x.id==="context-2-30")!.recheck!.exclude=["marw"];
  assert.equal(comparisonFor(review("context-2-30"),copy),null);
  assert.ok(comparisonFor(review("saqifah"),copy));
});
test("retain shared paths and distinguish the two wordings of Muslim 1847",()=>{
  const marw=read("context-2-30");
  assert.deepEqual([...choosePair(marw.passages,"marw","marw2").shared],["ʿAbd al-ʿAzīz ibn Muslim","ʿAlī al-Riḍā"]);
  assert.ok(matchesQuery(marw,"١١/٢/٢٠/١"));
  const guides=read("context-21-73");
  assert.ok(matchesQuery(guides,"١٨٤٧b"));
  assert.equal(choosePair(guides.passages,"community","rulers").shared.size,1);
  assert.ok(guides.retained.some(p=>p.id==="community"));
  assert.ok(!guides.retained.some(p=>p.id==="rulers"));
  assert.equal(questions.filter(c=>matchesQuery(read(c.id),"٤٢:٣٨")).length,4);
  assert.deepEqual([...choosePair(read("saqifah").passages,"haste","public").shared],["al-Zuhrī"]);
});
