import {test} from "node:test";
import assert from "node:assert/strict";
import {buildTextIndex} from "../../apps/web/lib/text-study";
import {findInFamily,inView,pageOf,scanFamily,validFamily,views} from "../../apps/web/lib/word-families";
import {families} from "../../apps/web/lib/family-notes";
import {rootPath} from "../../apps/web/lib/words";

const row=(surah:number,ayah:number,text:string)=>({surah,ayah,text,en:"test"});
test("the family search keeps case, particles and each occurrence in one verse distinct",()=>{
  const input=[row(3,61,"وَأَنفُسَنَا وَأَنفُسَكُمْ"),row(6,130,"أَنفُسِنَا أَنفُسِهِمْ"),row(7,23,"أَنفُسَنَا"),row(24,61,"أنفسكم أنفسكم")];
  const copy=structuredClone(input);
  const hits=scanFamily(buildTextIndex(input),"nafs");
  assert.deepEqual(hits.filter(h=>inView(h,"ours")).map(h=>h.form),["وَأَنفُسَنَا","أَنفُسِنَا","أَنفُسَنَا"]);
  assert.deepEqual(findInFamily(hits,"٢٤:٦١").map(h=>h.position),[1,2]);
  assert.equal(findInFamily(hits,"۳ : ۶۱ : ۲")[0].form,"وَأَنفُسَكُمْ");
  assert.equal(findInFamily(hits,"انفسنا").length,3);
  assert.equal(findInFamily(hits,"وأنفسنا").length,1);
  assert.equal(findInFamily(hits,"3:6").length,0);
  assert.equal(findInFamily(hits,"-").length,0);
  assert.equal(findInFamily(hits,"").length,7);
  assert.deepEqual(input,copy);
  assert.equal(validFamily(hits,"nafs"),false);
});
test("derived forms stay outside the self nouns and the purification pair retains both words",()=>{
  const index=buildTextIndex([row(81,18,"س س تنفس"),row(83,26,"س س س س فليتنافس المتنفسون"),
    row(33,33,"س ".repeat(23)+"ويطهركم تطهيرا"),row(5,6,"س ".repeat(55)+"ليطهركم")]);
  const hits=scanFamily(index,"nafs");
  assert.equal(hits.length,3);
  assert.ok(hits.every(h=>!inView(h,"noun")));
  const p=scanFamily(index,"purity");
  assert.deepEqual(p.filter(h=>inView(h,"pair")).map(h=>h.position),[24,25]);
  assert.equal(p.filter(h=>inView(h,"verb")).length,2);
  assert.equal(p.filter(h=>inView(h,"emphasis")).length,1);
  assert.equal(validFamily(p,"purity"),false);
});
test("page boundaries stay within the results and comparisons have sources and revision tests",()=>{
  const hits=scanFamily(buildTextIndex([row(1,1,"نفس ".repeat(25))]),"nafs");
  assert.equal(pageOf(hits,"999").items.length,1);
  assert.equal(pageOf(hits,"x").current,1);
  assert.equal(pageOf(hits,"-1").current,1);
  assert.equal(pageOf(hits,"2").items[0].position,13);
  for(const root of ["nafs","purity"] as const){
    const f=families[root];
    assert.ok(f.test&&f.support&&f.challenge);
    assert.ok(f.sources.every(([,url])=>new URL(url).protocol==="https:"));
    assert.equal(new URL(rootPath(f.letters)).searchParams.get("q"),root==="nafs"?"nfs":"Thr");
    assert.ok(views[root].some(([k])=>k==="all"));
  }
});
