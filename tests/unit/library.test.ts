import {test} from "node:test";
import assert from "node:assert/strict";
import {events,people} from "../../apps/web/lib/history";
import {topics} from "../../apps/web/lib/topics";
import {hadithQuery,reports} from "../../apps/web/lib/hadith";
test("hadith search validates query language, original wording and locator",()=>{
  assert.equal(hadithQuery("mercy")?.language,"en");
  assert.equal(hadithQuery("الصلاة")?.language,"ar");
  for(const q of ["hi","x".repeat(121),["one","two"],"<>hello"])assert.equal(hadithQuery(q),null);
  assert.equal(reports([{id:"123",hadith_text:"Test text.",hadith_text_highlights:"<mark>Test</mark>"}])[0].text,"Test text.");
  assert.throws(()=>reports({id:"11",hadeeth:"sample",hadeeth_ar:"نص"},"12"));
  assert.throws(()=>reports([{id:"../12",hadith_text:"sample"}]));
});
test("all chronology entries, profiles and topic links resolve",()=>{
  for (const [,,,ids,t] of events){
    assert.ok(topics.some(topic=>topic.id===t));
    for(const id of ids)assert.ok(people.some(person=>person.id===id));
  }
  for (const person of people){
    assert.ok(events.some(e=>e[3].some(id=>id===person.id)));
    assert.ok(person.topics.every(id=>topics.some(t=>t.id===id)));
  }
});

import {readThaqalayn} from "../../apps/web/lib/thaqalayn";
import {reportPairs} from "../../apps/web/lib/report-pairs";
import {chapters} from "../../apps/web/lib/chapters";
import {validUpdates} from "../../apps/web/lib/research-updates";
import readings from "../../apps/web/lib/cross-readings.json";
import catalogue from "../../research/editions/catalogue.json";

test("require licensed report links and unambiguous volume credits",()=>{
  const meta={license:"CC BY 4.0",attribution:"Thaqalayn (Stichting Thaqalayn)"};
  const volume={volumes:[{url_pointer:"1"}],author:{name_en:"Test author"},translator:{name_en:"Test translator"}};
  const books={meta,data:[volume]};
  const row={type:"hadith",title:"Test",text:"Example",url:"https://thaqalayn.com/ar/hadith/1/2/3/4"};
  const input={meta,data:[row],pagination:{page:1,has_more:true}};
  const result=readThaqalayn(input,books,1);
  assert.equal(result.reports[0].translator,"Test translator");
  assert.equal(result.more,true);
  for(const bad of [{...input,meta:{}},{...input,data:[{...row,url:"https://example.com/hadith/1/2/3/4"}]},
    {...input,data:[{...row,type:"ayah"}]}, {...input,pagination:{page:2,has_more:false}}])
    assert.throws(()=>readThaqalayn(bad,books,1));
  assert.throws(()=>readThaqalayn(input,{meta,data:[]},1));
  assert.throws(()=>readThaqalayn(input,{meta,data:[volume,volume]},1));
});

test("topic pairs link two editions and a known study in both scripts",()=>{
  assert.equal(reportPairs().length,19);
  for(const p of reportPairs()){
    assert.match(p.sunniURL,/^https:\/\/sunnah\.com\/[a-z]+:\d+[a-z]?$/);
    assert.match(p.shiaURL,/^https:\/\/thaqalayn\.com\/hadith\/\d+\/\d+\/\d+\/\d+$/);
    assert.ok(p.topic?.verse);
  }
  for(const query of ["Fadak","فَدَك","Bukhari 4240","١/٤/١٣٠/٥"])
    assert.equal(reportPairs(query)[0]?.topic.id,"fadak");
});

import {createHash} from "node:crypto";
import updates from "../../research/editions/updates.json";
test("each revised assessment binds both direct tafsirs and valid Quran parallels",()=>{
  assert.equal(readings.length,34);
  for(const d of readings){
    const r=catalogue.find(e=>e.id===d.id)!;
    const latest=validUpdates(updates,catalogue).find(change=>change.id===d.id);
    const digest=latest?createHash("sha256").update(JSON.stringify(latest)).digest("hex"):r.digest;
    assert.equal(d.digest,digest);
    if(!latest)assert.equal(r.analysis.answer,[d.sunni,d.shia,d.why].join(" "));
    else assert.ok([d.sunni,d.shia,d.why].every(text=>text.length>45)&&latest.sources.includes(d.refs[0])&&latest.sources.includes(d.refs[1]));
    const analysis=latest?.analysis??r.analysis;
    assert.equal(analysis.challenge,d.objection);
    assert.equal(analysis.test,d.test);
    const direct=r.citations.filter(c=>d.refs.slice(0,2).includes(c.id));
    assert.equal(direct.length,2);
    assert.ok(direct.every(c=>c.locator==="Quran "+d.verse));
    assert.ok(direct.some(c=>c.url==="https://thaqalayn.com/quran/"+d.verse.replace(":","/")));
    assert.ok(direct.some(c=>c.url==="https://quran.com/"+d.verse+"/tafsirs/en-tafisr-ibn-kathir"));
    assert.ok(d.also.length>=2);
    for(const parallel of d.also){
      const [s,a]=parallel.split(":").map(Number);
      assert.ok(a>0 && a<=chapters[s-1].ayahCount);
    }
    const update={id:r.id,base:r.digest,issued:"2026-01-01T00:00:00Z",sources:d.refs,analysis:r.analysis};
    assert.equal(validUpdates([update],catalogue).length,1);
    assert.throws(()=>validUpdates([{...update,sources:d.refs.slice(2)}],catalogue));
  }
});

import {accounts,eventCitations,biographyCitations} from "../../apps/web/lib/historical-accounts";

test("event links retain their anchors and lead to both traditions",()=>{
  assert.equal(events.length,12);
  assert.deepEqual(events.map(e=>e[0]),events.map(e=>e[0]).sort());
  assert.equal(new Set(events.map(e=>e[5])).size,events.length);
  assert.equal(events.find(e=>e[5]==="event-6")?.[6],"siffin");
  assert.deepEqual(events.flatMap(e=>e[6]?[e[6]]:[]),["migration","ghadir","saqifah","fadak","succession-634","council-644","accession-656","jamal","siffin","nahrawan","settlement-661","karbala"]);
  for(const [year,,,,,anchor,id] of events){
    assert.ok(eventCitations(anchor,year).length);
    if(!id)continue;
    const a=accounts[id];
    assert.ok(a.sunni && a.shia && a.finding && a.test);
    assert.ok(a.sunniLinks.length && a.shiaLinks.length);
    for (const item of [...a.sunniLinks,...a.shiaLinks,...a.variantLinks??[]]){
      assert.equal(new URL(item.url).protocol,"https:");
      assert.ok(item.label.length>12);
    }
  }
  for(const refs of [eventCitations("event-4","644"),biographyCitations("umar","644"),biographyCitations("uthman","644")]){
    assert.ok(refs.some(r=>r.url.includes("abu-loloa")));
    assert.ok(refs.some(r=>r.url.includes("/hormozan/")));
    assert.ok(!refs.some(r=>r.url.includes("/chronology-")));
  }
});
