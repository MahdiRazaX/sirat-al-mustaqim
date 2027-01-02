import test from "node:test";
import assert from "node:assert/strict";
import {series} from "../../apps/web/lib/dossier-collection";
import data from "../../apps/web/lib/witnesses.json";
import {passageMatches,paths,selection,readAt,compare,moments,discover} from "../../apps/web/lib/research";
import {validPlace,advance,trail} from "../../apps/web/lib/reading-trail";
import {buildTextIndex} from "../../apps/web/lib/text-study";
import {events,people} from "../../apps/web/lib/history";
import {guidePath,researchGuides} from "../../apps/web/lib/turath-paths";
import {household} from "../../apps/web/lib/household";

test("guided readings reference existing studies and every step can be reopened",()=>{
  const ids=new Set(series.map(s=>s.id));
  assert.equal(new Set(paths.map(p=>p.id)).size,19);
  for(const path of paths)for(const [i,[id,title,prompt]] of path.steps.entries()){
    assert.ok(ids.has(id)&&title&&prompt,id);
    const href=readAt(path.id,i+1);
    assert.ok(validPlace(href));
    const request=selection(Object.fromEntries(new URL(href,"https://example.org").searchParams));
    assert.equal(request.path.steps[request.step-1][0],id);
  }
});
test("restricted evidence links retain their scope and malformed input stays inert",()=>{
  for(const mode of ["sunni","shia","authenticated","quran","all"]){
    const address=compare("mubahilah",mode);
    assert.ok(validPlace(address));
    const selected=selection(Object.fromEntries(new URL(address,"https://example.org").searchParams));
    assert.equal(selected.id,"mubahilah");
    assert.equal(selected.mode,mode);
  }
  const wrong=selection({view:["compare"],q:["a","b"],mode:"toString",step:"99",path:"__proto__"});
  assert.deepEqual([wrong.step,wrong.mode,wrong.view,wrong.q],[1,"all","read",""]);
  assert.equal(selection({q:"a".repeat(2000)}).q.length,160);
});
test("the timeline preserves individual events in a shared year and every person has a stop",()=>{
  assert.equal(new Set(events.map(e=>e[5])).size,events.length);
  assert.equal(events.filter(e=>e[0]==="632").length,3);
  for(const p of people)assert.ok(events.some(e=>e[3].some(key=>key===p.id)));
  const row=series.find(r=>r.id==="water-order")!;
  assert.equal(moments(row)[0][5],"event-9");
  assert.equal(moments(series.find(r=>r.id==="saqifah")!)[0][5],"event-2");
});
test("match exact locators in both scripts and withhold absent study results",()=>{
  const index=buildTextIndex([{surah:3,ayah:61,text:"",en:""}]);
  for(const q of ["٣:٦١","3/61","۳:۶۱"])assert.equal(discover(q,[],index)[0].hits[0].href,"/quran/?surah=3&ayah=61");
  for(const q of ["٣:٦٢","0:4","!!!","٣:٦١:"])assert.deepEqual(discover(q,[],null),[]);
  assert.ok(!discover("Mubahilah",[],null).some(group=>group.name==="Studies"));
  assert.ok(discover("Hussain",[],null).some(s=>s.hits.some(h=>h.href==="/people/husayn/")));
  assert.ok(discover("كربلاء",[],null).some(s=>s.hits.some(h=>h.href.includes("event-9"))));
  assert.ok(discover("Kulaynī",[],null).some(s=>s.name==="Authors & works"));
});
test("public research search finds guides and household biographies without duplicate entries",()=>{
  const results=(q:string,group:string)=>discover(q,[],null).find(s=>s.name===group)?.hits??[];
  const links=new Set(researchGuides.map(guidePath));
  for(const q of ["Kumail","Ziyarat","The delegation from Najran"]){
    const hits=results(q,"Reading guides");
    assert.ok(hits.length&&hits.every(h=>links.has(h.href)),q);
    assert.equal(new Set(hits.map(h=>h.href)).size,hits.length);
  }
  for(const p of household){
    const matches=results(p.name,"People").filter(h=>h.href===p.href||h.href==="/people/"+p.id+"/");
    assert.equal(matches.length,1,p.name);
  }
  assert.ok(results("النقي","People").some(h=>h.href==="/timeline/household/hadi/"));
  assert.equal(results("Hussain","People").filter(h=>h.href.endsWith("/husayn/")).length,1);
});
test("guide and profile results keep verse, report and numeric searches separate",()=>{
  const index=buildTextIndex([{surah:3,ayah:61,text:"",en:""}]);
  const result=discover("٣/٦١",[],index);
  const linked=result.find(s=>s.name==="Reading guides")!.hits;
  assert.deepEqual(linked.map(h=>h.href),researchGuides.filter(g=>g.verses.includes("3:61")).map(guidePath));
  assert.ok(result.find(s=>s.name==="People")?.hits.some(h=>h.href==="/timeline/household/fatima/"));
  for(const query of ["٣٤/١/١١/٢/","34/1/11/2"]){
    const groups=discover(query,[],index);
    assert.deepEqual(groups.find(s=>s.name==="Reading guides")?.hits.map(h=>h.href),["/turath/reading/thaq-34/"]);
    assert.ok(!groups.some(s=>s.name==="People"||s.name==="Quran"));
  }
  for(const q of ["2404d","34","34/1/11/22","3:610"]){
    assert.ok(!discover(q,[],index).some(s=>s.name==="Reading guides"||s.name==="People"),q);
  }
});
test("local history rejects external and private destinations and keeps only the last position per chapter",()=>{
  for(const link of ["//bad.example","javascript:alert(1)","/review/","/quran/?surah=3&ayah=999","/research/?q=secret","/research/?view=compare&study=../review","/quran/?surah=0&ayah=1"]){
    assert.ok(!validPlace(link));
    assert.deepEqual(trail(JSON.stringify([{href:link,label:"bad"}])),[]);
  }
  assert.deepEqual(trail("broken"),[]);
  const save=(data:string,href:string)=>JSON.stringify(advance(data,{href,label:"Saved"}));
  let raw=save("[]","/quran/?surah=2&ayah=1");
  raw=save(raw,"/quran/?surah=2&ayah=255");
  assert.equal(trail(raw).length,1);
  assert.equal(trail(raw)[0].href,"/quran/?surah=2&ayah=255");
  for(const row of series.slice(0,25))raw=save(raw,compare(row.id));
  assert.equal(trail(raw).length,20);
  assert.equal(trail(raw)[0].href,compare(series[24].id));
});

test("find comparison-only locators with Arabic and Western digits",()=>{
  const marw=data.sources.find(s=>s.id==="marw2")!;
  assert.ok(!marw.record);
  assert.ok(passageMatches(marw,"١١/٢/٢٠/١"));
  assert.ok(passageMatches(marw,"11/2/20/1/"));
  assert.ok(!passageMatches(marw,"11/2/20/11"));
  assert.ok(!passageMatches(marw,"20"));
});
