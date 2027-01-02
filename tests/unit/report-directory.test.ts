import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {reports,findReports,byId,hasGradingAttribution} from "../../apps/web/lib/report-directory";
import {readings} from "../../apps/web/lib/report-notes";
import {transmissionAudits} from "../../apps/web/lib/report-transmission-audits";
import {notesByVerse} from "../../apps/web/lib/verse-evidence";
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
  assert.ok(transmissionAudits.size >= 138, "Preserve the previously audited collection while allowing new comparisons");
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


test("full al-Kāfī trust chapter distinguishes verse exegesis from appointment, and preserves the Sunni counterpoint",()=>{
  const ids=Array.from({length:7},(_,i)=>"thaqalayn-1-4-59-"+(i+1));
  const all=[...ids,"bukhari-4400"];
  const results=findReports("٤:٥٨","","context-4-58","notes");
  for(const id of all){
    const r=byId.get(id)!;
    assert.ok(r.audit&&!r.reading,id);
    assert.equal(r.audit.context.verse,"4:58");
    assert.ok(r.routes[0].length>=5);
    assert.ok(results.some(x=>x.id===id));
    assert.ok(r.audit.parallels.every(x=>x!==id&&byId.has(x)));
    assert.ok(r.audit.sources.some(x=>x.url.endsWith("/4/58")));
    assert.ok(r.audit.test&&r.audit.grade);
    for(const name of r.audit.shared??[]){
      assert.ok(r.routes.flat().includes(name));
      assert.ok(r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(name)),name);
    }
  }
  assert.deepEqual(byId.get(ids[0])!.routes[0].slice(0,3),byId.get(ids[1])!.routes[0].slice(0,3));
  for(const n of [1,2,4,6])assert.match(byId.get(ids[n-1])!.audit!.grade!,/weak/);
  assert.match(byId.get(ids[2])!.audit!.grade!,/majhūl/);
  for(const n of [5,7])assert.match(byId.get(ids[n-1])!.audit!.grade!,/al-Behbūdī · ṣaḥīḥ/);
  assert.match(byId.get(ids[6])!.audit!.limit,/not explicitly quote 4:58/);
  assert.match(byId.get(ids[6])!.audit!.finding,/ʿālim.*not imām/);
  assert.match(byId.get(ids[0])!.audit!.limit,/adds a reference to authorities.*Do not replace the Quran/);
  assert.match(byId.get("bukhari-4400")!.audit!.limit,/neither narrates handing the key back nor quotes 4:58/);
  assert.equal(reportKey("https://sunnah.com/bukhari/64/423"),"bukhari-4400");
  assert.deepEqual(findReports("١/٤/٥٩/٧","Twelver Shia","","chains").map(r=>r.id),[ids[6]]);
  assert.equal(findReports("٤٤٠٠","Sunni","context-4-58","notes")[0]?.id,"bukhari-4400");
  assert.equal(transmissionAudits.get("muslim-1821a")!.context.verse,"5:12");
});


test("Mawaddah audits preserve competing interpretations, abbreviated routes and exact name variants",()=>{
  const ids=["ibnmajah-144","tirmidhi-3775","thaqalayn-24-2-14-10","thaqalayn-24-2-14-11","thaqalayn-24-2-14-12","thaqalayn-24-2-14-13","abudawud-4284","tirmidhi-3733","bukhari-4818","thaqalayn-8-1-66-1","thaqalayn-1-4-108-7","thaqalayn-2-2-34-1"];
  for(const id of ids){
    const r=byId.get(id)!;
    assert.ok(r.audit,id);
    assert.equal(Boolean(r.reading),[0,1,2,3,6].includes(ids.indexOf(id)),id+" · original pinned reading preserved");
    assert.ok(r.routes.length&&r.audit.test&&r.audit.sources.length,id);
    assert.ok(r.audit.parallels.every(other=>other!==id&&byId.has(other)),id);
    for(const name of r.audit.shared??[]){
      assert.ok(r.routes.flat().includes(name),name);
      assert.ok(r.routes.filter(t=>t.includes(name)).length>1||r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(name)),name);
    }
  }
  const ibn=byId.get(ids[0])!,kamil=byId.get(ids[3])!;
  assert.equal(ibn.routes[0][1],"Yaḥyā ibn Sulaym");
  assert.equal(kamil.routes[0][1],"Yaḥyā ibn Sulaymān");
  assert.equal(ibn.routes[1].at(-1),"Similarity marker; remaining route not spelled out");
  assert.deepEqual(ibn.audit!.shared!.filter(n=>kamil.audit!.shared!.includes(n)),["Saʿīd ibn Abī Rāshid","Yaʿlā ibn Murrah"]);
  assert.equal(byId.get(ids[2])!.routes.length,3);
  assert.equal(byId.get(ids[2])!.audit!.context.verse,"3:103");
  assert.match(byId.get(ids[2])!.audit!.limit,/could not be reopened/);
  assert.equal(byId.get(ids[3])!.audit!.grade,undefined);
  assert.match(byId.get(ids[7])!.audit!.grade!,/ḥasan gharīb.*ḍaʿīf/);
  assert.match(byId.get(ids[9])!.audit!.grade!,/15\/221.*3\/384/);
  assert.match(byId.get(ids[10])!.audit!.grade!,/weak/);
  assert.match(byId.get(ids[8])!.audit!.limit,/contrary evidence/);
  assert.deepEqual(findReports("٢٤/٢/١٤/١٢","Twelver Shia","","notes").map(r=>r.id),[ids[4]]);
  const contextual=findReports("٤٢:٢٣","","","notes");
  for(const i of [0,1,3,4,5,7,8,9,10,11])assert.ok(contextual.some(r=>r.id===ids[i]),ids[i]);
  assert.ok(!contextual.some(r=>r.id===ids[2]));
});

test("Manzilah supplements expose exact source routes, the attributed Jābir explanation and distinct event witnesses",()=>{
 const ids=["bukhari-4416","muslim-2404a","muslim-2404b","thaqalayn-28-1-30-1","thaqalayn-28-1-30-2","thaqalayn-29-1-32-8","bukhari-4339"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.test&&r.audit.sources.length,id);
  assert.ok(r.audit.parallels.every(other=>other!==id&&byId.has(other)),id);
  assert.ok(findReports("","","manzilah","notes").some(x=>x.id===id),id);
  for(const name of r.audit.shared??[]){
   assert.ok(r.routes.flat().includes(name),name);
   assert.ok(r.routes.filter(t=>t.includes(name)).length>1||r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(name)||byId.get(k)?.reading?.shared?.includes(name)),name);
  }
 }
 assert.equal(byId.get(ids[0])!.routes[1].at(-1),"Hearing confirmation; rest not repeated");
 assert.equal(byId.get(ids[1])!.routes.length,4);
 assert.deepEqual(byId.get(ids[0])!.routes[0].slice(-4),byId.get(ids[2])!.routes[0].slice(-4));
 assert.match(byId.get(ids[3])!.audit!.finding,/after his death/);
 assert.match(byId.get(ids[3])!.audit!.limit,/not part of the quoted Prophetic wording/);
 assert.match(byId.get(ids[3])!.audit!.grade!,/matrūk is a narrator assessment only/);
 assert.match(byId.get(ids[4])!.audit!.limit,/not a newly independent Prophetic eyewitness/);
 assert.equal(byId.get(ids[4])!.routes[1][0],"Embedded citation (not the outer chain)");
 assert.match(byId.get(ids[5])!.audit!.limit,/intermediate historical witness is not stated/);
 assert.match(byId.get(ids[6])!.audit!.limit,/does not mention ʿAlī’s restitution/);
 assert.deepEqual(findReports("٢٩/١/٣٢/٨","Twelver Shia","","notes").map(x=>x.id),[ids[5]]);
 assert.deepEqual(findReports("4339","Sunni","","notes").map(x=>x.id),[ids[6]]);
 assert.equal(byId.get(ids[4])!.reading?.title,"A quotation inside an argument");
});

test("Mahdi report audits keep the five name paths, two date propositions and numbered descent separately searchable",()=>{
 const ids=["thaqalayn-1-4-80-1","thaqalayn-1-4-80-2","thaqalayn-1-4-80-4","thaqalayn-1-4-80-5","thaqalayn-1-4-82-1","thaqalayn-1-4-82-2","abudawud-4282","tirmidhi-2230","abudawud-4285"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.grade&&r.audit.test,id);
  assert.ok(r.audit.sources.length>=2&&r.audit.sources.every(s=>s.url.startsWith("https://")),id);
  assert.ok(r.audit.parallels.every(other=>other!==id&&byId.has(other)),id);
  for(const name of r.audit.shared??[]){
   assert.ok(r.routes.flat().includes(name),name);
   assert.ok(r.routes.filter(t=>t.includes(name)).length>1||r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(name)),name);
  }
 }
 const [p,ordinal,joseph,birth,date,warning,name,short,reign]=ids.map(id=>byId.get(id)!);
 assert.equal(p.routes.length,2);
 assert.match(p.audit!.grade!,/majhūl or weak/);
 assert.match(ordinal.audit!.limit,/rather than a personal name/);
 assert.equal(joseph.audit!.context.verse,"12:90");
 assert.match(joseph.audit!.limit,/eighteen.*twenty-eight.*translation discrepancy/);
 assert.match(joseph.audit!.grade!,/ḥasan.*4\/37/);
 assert.ok(birth.reading,"older reading preserved");
 assert.equal(date.routes.length,4);
 assert.match(date.audit!.limit,/not a directly attested separate route/);
 assert.ok(date.routes[3][0].startsWith("Confirmation within"));
 assert.match(date.audit!.grade!,/ṣaḥīḥ.*4\/170/);
 assert.match(warning.audit!.grade!,/ḍaʿīf.*4\/172/);
 assert.match(warning.audit!.limit,/does not quote 13:39/);
 assert.equal(name.routes.length,5);
 assert.ok(name.routes.every(r=>r.slice(-3).join("|")===short.routes[0].slice(-3).join("|")));
 assert.match(name.audit!.limit,/material contrary evidence.*do not assign the addition exclusively/);
 assert.match(short.audit!.grade!,/ḥasan ṣaḥīḥ.*Darussalam.*ḥasan/);
 assert.match(short.audit!.limit,/does not contain the father's-name clause/);
 assert.match(reign.audit!.limit,/not the interval before the reappearance/);
 assert.deepEqual(findReports("١/٤/٨٠/٤","Twelver Shia","","notes").map(r=>r.id),[joseph.id]);
 assert.deepEqual(findReports("٢٢٣٠","Sunni","mahdi-name","notes").map(r=>r.id),[short.id]);
 assert.ok(findReports("١٣:٣٩","","","notes").some(r=>r.id===date.id));
 assert.ok(findReports("١٢:٩٠","","","notes").some(r=>r.id===joseph.id));
});

test("Najrān and religious authority audits preserve route overlap, precise grades and distinct propositions",()=>{
 const ids=["thaqalayn-1-2-18-1","thaqalayn-1-2-18-2","thaqalayn-1-2-18-3","tirmidhi-3095","bukhari-7","muslim-2404d","tirmidhi-2999","thaqalayn-11-2-23-1","thaqalayn-29-1-79-1","thaqalayn-12-1-16-1"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.test&&r.audit.sources.length,id);
  assert.ok(r.audit.parallels.every(other=>other!==id&&byId.has(other)),id);
  assert.ok(r.audit.sources.every(s=>s.url.startsWith("https://")),id);
  for(const n of r.audit.shared??[]){
   assert.ok(r.routes.flat().includes(n),id);
   assert.ok(r.routes.filter(t=>t.includes(n)).length>1||r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(n)),n);
  }
 }
 const [a,b,c,adi,letter,muslim,tir,uyun,amali,limit]=ids.map(id=>byId.get(id)!);
 assert.deepEqual(a.routes[0].slice(-2),c.routes[0].slice(-2));
 assert.notDeepEqual(a.routes[0].slice(0,-2),c.routes[0].slice(0,-2));
 assert.match(a.audit!.grade!,/ḥasan.*ṣaḥīḥ/);
 assert.match(c.audit!.grade!,/majhūl ka-l-ṣaḥīḥ.*ṣaḥīḥ/);
 assert.match(b.audit!.grade!,/weak.*non-selection/);
 assert.match(b.audit!.limit,/does not quote 9:31/);
 assert.match(adi.audit!.grade!,/gharīb.*ḍaʿīf/);
 assert.match(adi.audit!.limit,/silver cross.*gold/);
 assert.match(letter.audit!.limit,/not the date of Najrān/);
 assert.deepEqual(muslim.routes[0],tir.routes[0]);
 assert.equal(muslim.routes.length,2);
 assert.ok(muslim.reading&&tir.reading&&uyun.reading,"pinned readings preserved");
 assert.deepEqual(uyun.routes,amali.routes);
 assert.equal(amali.audit!.grade,undefined);
 assert.match(limit.audit!.limit,/not 3:59 or 3:64/);
 assert.deepEqual(findReports("١/٢/١٨/٣","Twelver Shia","","notes").map(x=>x.id),[c.id]);
 assert.deepEqual(findReports("٣٠٩٥","Sunni","","notes").map(x=>x.id),[adi.id]);
 const contextual=findReports("٩:٣١","","","notes");
 for(const r of [a,b,c,adi])assert.ok(contextual.some(x=>x.id===r.id),r.id);
 assert.ok(!contextual.some(r=>r.id===letter.id));
 assert.ok(findReports("٣:٦٤","","context-3-64","notes").some(r=>r.id===letter.id));
});

test("intercession and incomparability reports distinguish later selection, disputed letters, limitations and ethical scope",()=>{
 const ids=["muslim-193a","thaqalayn-3-4-2-15","thaqalayn-1-3-2-4","thaqalayn-9-4-2-7","thaqalayn-1-3-10-9","thaqalayn-1-3-10-10","muslim-2704a","thaqalayn-8-1-143-1","bukhari-3461","thaqalayn-1-4-64-4","thaqalayn-2-1-139-9"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.grade&&r.audit.test,id);
  assert.ok(r.audit.sources.length>=3&&r.audit.sources.every(s=>s.url.startsWith("https://")),id);
  assert.ok(r.audit.parallels.every(other=>other!==id&&byId.has(other)),id);
  for(const n of r.audit.shared??[]){
   assert.ok(r.routes.flat().includes(n),n);
   assert.ok(r.routes.filter(t=>t.includes(n)).length>1||r.audit.parallels.some(k=>byId.get(k)?.audit?.shared?.includes(n)),n);
  }
 }
 const [intercede,prayer,creator,selection,otherLetter,letter,hearing,zaynab,convey,office,forgery]=ids.map(id=>byId.get(id)!);
 assert.equal(intercede.routes.length,2);
 assert.deepEqual(intercede.routes[0].slice(1),intercede.routes[1].slice(1));
 assert.match(intercede.audit!.limit,/not two independent Companion witnesses/);
 assert.match(prayer.audit!.grade!,/ṣaḥīḥ ʿalā al-ẓāhir.*15\/18/);
 assert.deepEqual(creator.routes,selection.routes);
 assert.match(selection.audit!.grade!,/muʿtabar/);
 assert.match(selection.audit!.limit,/not an independent transmission/);
 assert.match(letter.audit!.grade!,/ḍaʿīf.*1\/352/);
 assert.match(otherLetter.audit!.limit,/recipient’s identity is not specified/);
 assert.match(letter.audit!.limit,/No autograph or independently dated letter/);
 assert.equal(hearing.routes.length,2);
 assert.ok(zaynab.reading&&office.reading,"older notes preserved");
 assert.match(zaynab.audit!.grade!,/majhūl.*print check/);
 assert.equal(office.routes.length,6);
 assert.match(office.audit!.limit,/final part about 5:3 excludes one witness/);
 assert.match(forgery.audit!.grade!,/muwaththaq.*10\/331/);
 assert.match(convey.audit!.limit,/does not quote 5:99/);
 assert.deepEqual(findReports("٩/٤/٢/٧","Twelver Shia","context-42-11","notes").map(x=>x.id),[selection.id]);
 assert.deepEqual(findReports("٣٤٦١","Sunni","context-5-99","notes").map(x=>x.id),[convey.id]);
 const contextual=findReports("٢٠:١٠٩","","context-20-109","notes");
 assert.ok(contextual.some(x=>x.id===intercede.id)&&contextual.some(x=>x.id===prayer.id));
});

test("justice reports retain the named grades, group scope and shared Companion route",()=>{
 const ids=["thaqalayn-2-1-72-3","thaqalayn-2-1-136-5","muslim-1827","bukhari-2587"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.grade&&r.audit.test,id);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(r.audit.sources.length===4);
 }
 const [mutual,warning,just,gift]=ids.map(id=>byId.get(id)!);
 assert.match(mutual.audit!.grade!,/muwaththaq ka-l-ṣaḥīḥ.*9\/11.*ṣaḥīḥ/);
 assert.match(warning.audit!.grade!,/ḍaʿīf.*10\/298/);
 assert.equal(warning.routes[0].length,7);
 assert.equal(just.routes.length,3);
 assert.ok(just.routes.every(r=>r.slice(1).join("|")===just.routes[0].slice(1).join("|")));
 assert.match(just.audit!.limit,/not three independent Companion witnesses/);
 assert.match(gift.audit!.limit,/not another independent event witness/);
 assert.deepEqual(findReports("٢/١/١٣٦/٥","Twelver Shia","","notes").map(r=>r.id),[warning.id]);
});

test("practice reports distinguish event witnesses, convergence, exact grades and abbreviated collection paths",()=>{
 const ids=["bukhari-338","thaqalayn-3-1-40-1","thaqalayn-3-1-40-4","muslim-705d","thaqalayn-3-4-9-1","thaqalayn-34-1-30-1","muslim-686a","thaqalayn-34-1-59-1","thaqalayn-43-2-7-12"];
 const topics=["dry-ablution","combined-prayers","travel-prayer"],refs=["4:43","17:78","4:101"];
 for(const [i,id] of ids.entries()){
  const r=byId.get(id)!;
  assert.ok(r.audit&&r.routes.length&&r.audit.grade&&r.audit.test,id);
  assert.equal(r.audit.context.verse,refs[Math.floor(i/3)]);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(r.audit.sources.length>=2&&r.audit.sources.every(s=>s.url.startsWith("https://")));
  assert.ok(findReports(refs[Math.floor(i/3)],"",topics[Math.floor(i/3)],"notes").some(s=>s.id===id));
  for(const n of r.audit.shared??[])assert.ok(r.routes.filter(t=>t.includes(n)).length>1,n);
 }
 const [b,d,a,m,c,t,j,p,s]=ids.map(id=>byId.get(id)!);
 assert.match(b.audit!.limit,/shared historical subject/);
 assert.match(d.audit!.grade!,/ḥasan or muwaththaq.*13\/171/);
 assert.equal(a.routes.length,2);
 assert.deepEqual(a.routes[0].slice(-2),a.routes[1].slice(-2));
 assert.match(a.audit!.grade!,/first ṣaḥīḥ, second ḥasan.*13\/174/);
 assert.equal(m.routes.length,4);
 assert.ok(m.routes.every(r=>r.slice(-4).join("|")===m.routes[0].slice(-4).join("|")));
 assert.match(c.audit!.grade!,/muwaththaq.*15\/51/);
 assert.equal(t.routes[0][0],"Collection-side route not displayed");
 assert.equal(j.routes.length,4);
 assert.match(j.audit!.limit,/digital discrepancy is not evidence of deliberate alteration/);
 assert.equal(p.routes[0][0],"Collection-side route not displayed");
 assert.match(s.audit!.grade!,/ṣaḥīḥ.*3\/334/);
 assert.deepEqual(findReports("٤٣/٢/٧/١٢","Twelver Shia","","chains").map(r=>r.id),[s.id]);
});

test("eight accountability reports distinguish the eyewitness, relay, composite account and ungraded ethical comparison",()=>{
 for(const [id,verse,routes] of [
  ["bukhari-3698","3:155",1],["muslim-2779a","9:101",1],["muslim-3022a","59:10",1],
  ["bukhari-4890","60:1",2],["bukhari-4750","24:11",4],["thaqalayn-2-1-148-2","24:11",1],
  ["bukhari-3456","5:13",1],["thaqalayn-10-4-91-1","5:13",1]
 ] as const){
  const r=byId.get(id)!;
  assert.equal(r.audit?.context.verse,verse);
  assert.equal(r.routes.length,routes);
  assert.ok(r.audit?.grade&&r.audit?.test&&r.audit.sources.length>=4);
  assert.ok(findReports(verse,"","","notes").some(x=>x.id===id));
  assert.ok(r.audit.parallels.every(p=>p!==id&&byId.has(p)));
 }
 assert.deepEqual(byId.get("muslim-2779a")!.routes[0].slice(-2),["ʿAmmār","Ḥudhayfa"]);
 assert.ok(byId.get("bukhari-4750")!.routes.every(x=>x.at(-1)==="ʿĀʾisha"));
 assert.match(byId.get("bukhari-4890")!.audit!.limit,/additional exchange/);
 assert.match(byId.get("thaqalayn-2-1-148-2")!.audit!.grade!,/ḥasan ka-l-ṣaḥīḥ.*0\/429.*invalid volume/);
 assert.match(byId.get("thaqalayn-10-4-91-1")!.audit!.grade!,/no individual named grade/);
 assert.ok(findReports("١٠/٤/٩١/١","Twelver Shia","","chains").some(x=>x.id==="thaqalayn-10-4-91-1"));
});

test("revelation comparisons preserve route overlap, translation differences and scope",()=>{
 const ids=["bukhari-4770","thaqalayn-29-1-73-10","abudawud-3646","muslim-2363","thaqalayn-1-4-52-1","bukhari-107","thaqalayn-22-2-4-10","muslim-2424","tirmidhi-3787"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit?.grade && r.audit.test && r.routes.length,id);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(r.audit.sources.length>=3,id);
 }
 const agriculture=byId.get("muslim-2363")!;
 assert.equal(agriculture.routes.length,4);
 assert.deepEqual(new Set(agriculture.routes.map(r=>r.at(-1))),new Set(["ʿĀʾisha","Anas"]));
 assert.ok(agriculture.routes.every(r=>r.includes("Ḥammād ibn Salama")));
 assert.match(byId.get("thaqalayn-1-4-52-1")!.audit!.limit,/64:4 instead of 68:4/);
 assert.match(byId.get("bukhari-107")!.audit!.limit,/not evidence|without establishing/);
 assert.equal(byId.get("muslim-2424")!.routes.length,2);
 assert.ok(byId.get("muslim-2424")!.routes.every(r=>r.at(-1)==="ʿĀʾisha"));
 assert.match(byId.get("tirmidhi-3787")!.audit!.grade!,/gharīb.*Darussalam/);
 assert.ok(byId.get("thaqalayn-22-2-4-10")!.audit!.sources.some(s=>s.url.endsWith("/4/8")));
 assert.ok(findReports("يوسف بن ماهك","","","notes").some(r=>r.id==="abudawud-3646"));
});

test("allegiance and justice report audits preserve named paths and separate claims",()=>{
 const expected=[
  ["bukhari-2004","28:4",1],["thaqalayn-1-4-70-1","28:4",1],
  ["tirmidhi-3713","5:56",2],["muslim-2889a","21:105",2],
  ["muslim-2808a","4:40",2],["bukhari-4596","4:97",2],
  ["thaqalayn-2-1-164-1","4:97",1],["bukhari-4154","48:10",2],
  ["thaqalayn-1-3-23-6","48:10",1],["bukhari-4782","33:5",1]
 ] as const;
 for(const [id,ref,count] of expected){
  const r=byId.get(id)!;
  assert.ok(r.audit?.test&&r.audit.grade&&r.audit.sources.length>=3,id);
  assert.equal(r.audit.context.verse,ref);
  assert.equal(r.routes.length,count);
  assert.ok(r.audit.parallels.every(x=>byId.has(x)&&x!==id));
  assert.ok(findReports(ref,"","","chains").some(x=>x.id===id));
 }
 assert.match(byId.get("thaqalayn-1-4-70-1")!.audit!.grade!,/ḍaʿīf.*3\/325/);
 assert.match(byId.get("tirmidhi-3713")!.audit!.limit,/not two independent Companion witnesses/);
 assert.equal(byId.get("muslim-2889a")!.routes.every(x=>x.at(-1)==="Thawbān"),true);
 assert.ok(byId.get("bukhari-4596")!.routes[1].includes("Unnamed co-transmitter"));
 assert.match(byId.get("thaqalayn-2-1-164-1")!.audit!.limit,/digital translation discrepancy/);
 assert.match(byId.get("bukhari-4154")!.audit!.limit,/Both routes end with Jābir/);
 assert.match(byId.get("thaqalayn-1-3-23-6")!.audit!.grade!,/ḥasan.*2\/118/);
 assert.ok(findReports("٢/١/١٦٤/١","Twelver Shia","route-blocked","notes").some(r=>r.id==="thaqalayn-2-1-164-1"));
 assert.ok(findReports("4782","Sunni","mahdi-name","chains").some(r=>r.id==="bukhari-4782"));
});

test("scope report audits distinguish the propositions, named grades, and shared witnesses",()=>{
 const pairs=[["muslim-1406d","4:24"],["thaqalayn-5-3-94-3","4:24"],["bukhari-53","8:41"],["thaqalayn-1-4-130-12","8:41"],["bukhari-5507","5:5"],["thaqalayn-6-5-16-2","5:5"],["muslim-1480a","65:1"],["thaqalayn-6-2-28-5","65:1"],["malik-22-12","5:89"],["thaqalayn-7-7-16-8","5:89"],["thaqalayn-39-2-33-6","7:187"],["bukhari-3448","4:159"],["muslim-155a","4:159"],["muslim-156","43:61"]];
 for(const [id,ref] of pairs){
  const r=byId.get(id)!;
  assert.equal(r.audit?.context.verse,ref,id);
  assert.ok(r.audit?.routes.length&&r.audit.grade&&r.audit.test,id);
  assert.ok(r.audit?.parallels.every(k=>k!==id&&byId.has(k)),id);
 }
 assert.match(byId.get("thaqalayn-5-3-94-3")!.audit!.grade!,/ḥasan.*0\/227.*invalid volume/);
 assert.match(byId.get("thaqalayn-1-4-130-12")!.audit!.grade!,/majhūl.*6\/273/);
 assert.match(byId.get("thaqalayn-6-5-16-2")!.audit!.grade!,/ḍaʿīf.*22\/60/);
 assert.match(byId.get("thaqalayn-6-2-28-5")!.audit!.grade!,/ṣaḥīḥ.*21\/154/);
 assert.match(byId.get("malik-22-12")!.audit!.limit,/not a Prophetic statement/);
 assert.match(byId.get("bukhari-3448")!.audit!.limit,/not part of the preceding Prophetic wording/);
 assert.equal(byId.get("muslim-155a")!.audit!.routes.length,2);
 assert.equal(byId.get("muslim-156")!.audit!.routes.length,3);
 assert.equal(new Set(byId.get("muslim-156")!.audit!.routes.map(p=>p.at(-1))).size,1);
 assert.match(byId.get("muslim-156")!.audit!.limit,/commander is unnamed/);
});

test("devotion and guidance audits connect actual routes, graded attribution, source limits and reciprocal verse links",()=>{
 const expected=[
  ["bukhari-1","2:177",1],["thaqalayn-2-1-43-1","2:177",1],["bukhari-1417","2:177",1],["bukhari-8","2:177",1],["thaqalayn-3-5-1-1","2:177",2],
  ["bukhari-1145","42:11",2],["thaqalayn-1-3-19-1","42:11",1],["thaqalayn-2-2-59-2","2:186",2],
  ["thaqalayn-1-4-1-1","1:5",1],["thaqalayn-3-4-1-1","1:5",1],["muslim-2699a","16:44",3],["thaqalayn-1-2-1-1","16:44",1],
  ["thaqalayn-1-4-59-1","4:58",1],["thaqalayn-1-4-25-2","21:73",2],["thaqalayn-2-1-47-3","32:24",2]
 ] as const;
 for(const [id,ref,count] of expected){
  const r=byId.get(id)!;
  assert.ok(r.audit?.grade&&r.audit.test&&r.audit.sources.length>=3,id);
  assert.equal(r.audit.context.verse,ref,id);
  assert.equal(r.routes.length,count,id);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(findReports(ref,"","","notes").some(x=>x.id===id),id);
  assert.ok(notesByVerse[ref].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 assert.equal(byId.get("thaqalayn-2-1-43-1")!.links.find(x=>x.topic.id==="hatib-letter")?.role,"Supplement · Ethical principle");
 assert.match(byId.get("thaqalayn-2-1-43-1")!.audit!.grade!,/ḥasan ka-l-ṣaḥīḥ.*8\/88/);
 assert.match(byId.get("thaqalayn-3-5-1-1")!.audit!.limit,/9:60, not 2:177/);
 assert.match(byId.get("thaqalayn-1-3-19-1")!.audit!.grade!,/ḍaʿīf.*2\/63/);
 assert.match(byId.get("thaqalayn-2-2-59-2")!.routes[0].join(" "),/Unspecified link/);
 assert.equal(new Set(byId.get("muslim-2699a")!.routes.map(x=>x.at(-1))).size,1);
 assert.match(byId.get("thaqalayn-1-4-59-1")!.audit!.limit,/Do not replace the Quran/);
 assert.match(byId.get("thaqalayn-2-1-47-3")!.audit!.grade!,/not established/);
 assert.ok(findReports("١/٤/٥٩/١","Twelver Shia","","chains").some(x=>x.id==="thaqalayn-1-4-59-1"));
});


test("ablution report comparisons distinguish collection dependence, repeated lower routes, and contrary evidence",()=>{
 const ids=["bukhari-159","muslim-226a","bukhari-163","thaqalayn-3-1-19-4","thaqalayn-3-1-22-5","thaqalayn-3-1-19-8","thaqalayn-3-1-19-2","thaqalayn-3-1-19-9","thaqalayn-34-1-11-2","thaqalayn-41-1-4-26","thaqalayn-41-1-4-27","thaqalayn-41-1-4-28","thaqalayn-41-1-4-29","thaqalayn-41-1-4-30","thaqalayn-41-1-4-100","istibsar-1-64","wasail-1-418"];
 const found=findReports("٥:٦","","wudu-feet","passages");
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit?.arabicLocator && r.audit.test && r.audit.sources.length>=4,id);
  assert.equal(r.audit.context.verse,"5:6",id);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(found.some(x=>x.id===id),id);
  assert.ok(notesByVerse["5:6"].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 const by=(id:string)=>byId.get(id)!;
 assert.deepEqual(by("bukhari-159").routes[0].slice(-4),by("muslim-226a").routes[0].slice(-4));
 assert.notEqual(by("bukhari-163").routes[0].at(-1),by("bukhari-159").routes[0].at(-1));
 assert.match(by("bukhari-163").audit!.limit,/parenthetical explanation/);
 assert.equal(by("thaqalayn-3-1-19-4").routes.length,2);
 assert.deepEqual(by("thaqalayn-3-1-19-4").routes[0].slice(-4),by("thaqalayn-3-1-22-5").routes[0].slice(-4));
 assert.match(by("thaqalayn-3-1-19-4").audit!.grade!,/ka-l-ṣaḥīḥ.*13\/96/);
 assert.match(by("thaqalayn-3-1-22-5").audit!.grade!,/ḥasan ka-l-ṣaḥīḥ.*13\/112/);
 assert.equal(by("thaqalayn-34-1-11-2").routes.length,0);
 assert.match(by("thaqalayn-3-1-19-8").routes[0].at(-1)!,/Speaker not named/);
 assert.match(by("thaqalayn-3-1-19-9").audit!.grade!,/majhūl/);
 assert.match(by("thaqalayn-41-1-4-29").audit!.limit,/contrary evidence/);
 assert.match(by("thaqalayn-41-1-4-29").audit!.grade!,/al-Behbūdī · ṣaḥīḥ/);
 assert.ok(by("thaqalayn-41-1-4-100").routes.every(r=>r.includes("Muḥammad ibn Yaʿqūb (al-Kulaynī)")));
 assert.equal(by("istibsar-1-64").audit!.grade,undefined);
 assert.equal(by("wasail-1-418").audit!.grade,undefined);
 assert.match(by("istibsar-1-64").audit!.limit,/Ibn Sahl rather than Ibn Marwān/);
 assert.deepEqual(findReports("٤١/١/٤/٢٩","Twelver Shia","wudu-feet","notes").map(r=>r.id),["thaqalayn-41-1-4-29"]);
 assert.ok(notesByVerse["5:6"].related?.some(x=>x.href==="/turath/reports/thaqalayn-41-1-4-29/"));
});

test("Two Trusts, estate and consultation audits identify the displayed routes and distinct propositions",()=>{
 const ids=["muslim-2408a","muslim-2408d","tirmidhi-3786","malik-46-3","thaqalayn-28-1-33-1","thaqalayn-9-2-5-12","bukhari-3714","bukhari-4240","muslim-1757c","muslim-1759a","thaqalayn-1-2-2-2","thaqalayn-13-19-6-1","thaqalayn-32-1-67-2","bukhari-6830"];
 for(const id of ids){
  const r=byId.get(id)!;
  assert.ok(r.audit,id);
  assert.equal(r.audit.checked,"1 January 2027");
  assert.ok(r.audit.arabicLocator&&r.audit.sources.length>=3,id);
  assert.ok(r.audit.parallels.every(k=>k!==id&&byId.has(k)),id);
  assert.ok(notesByVerse[r.audit.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
  for(const name of r.audit.shared??[])assert.ok(r.routes.flat().includes(name),id+" "+name);
 }
 const audit=(id:string)=>byId.get(id)!.audit!;
 assert.deepEqual(byId.get("muslim-2408a")!.routes[0].slice(-2),byId.get("muslim-2408d")!.routes[0].slice(-2));
 assert.match(audit("muslim-2408d").limit,/not constitute independent Companion testimonies/);
 assert.match(audit("tirmidhi-3786").grade!,/ḥasan gharīb.*Darussalam.*ṣaḥīḥ/);
 assert.match(byId.get("malik-46-3")!.routes[0].join(" "),/Unspecified transmission: balāgh/);
 assert.match(audit("thaqalayn-28-1-33-1").limit,/not two independent Abū Saʿīd testimonies/);
 assert.equal(byId.get("thaqalayn-9-2-5-12")!.routes.length,0);
 assert.deepEqual(byId.get("bukhari-4240")!.routes[0].slice(-5),byId.get("muslim-1759a")!.routes[0].slice(-5));
 assert.match(audit("muslim-1757c").limit,/material contrary evidence/);
 assert.match(audit("thaqalayn-1-2-2-2").grade!,/ḍaʿīf.*1\/103/);
 assert.equal(byId.get("thaqalayn-32-1-67-2")!.routes.length,0);
 assert.deepEqual(findReports("٢٨/١/٣٣/١","Twelver Shia","thaqalayn","notes").map(r=>r.id),["thaqalayn-28-1-33-1"]);
 assert.deepEqual(findReports("٤٢٤٠","Sunni","fadak","notes").map(r=>r.id),["bukhari-4240"]);
 assert.equal(reports.length,244);
 assert.equal(new Set([...readings.keys(),...transmissionAudits.keys()]).size,244);
 assert.equal(reports.filter(r=>r.routes.length).length,239);
 assert.equal(reports.filter(r=>Boolean(r.passage||r.audit?.arabicLocator)).length,144);
 assert.equal(reports.filter(hasGradingAttribution).length,209);
});

 test("Context reports preserve exact Arabic source, named route limits and reciprocal reading links",()=>{
 const ids=["bukhari-2444","bukhari-3475","bukhari-3595","thaqalayn-1-4-12-3","muslim-1479a","thaqalayn-13-41-4-1","muslim-1779","thaqalayn-2-1-99-26","muslim-2577a","thaqalayn-2-1-34-1","thaqalayn-2-1-66-6","muslim-2996","thaqalayn-13-2-3-1","muslim-395a","thaqalayn-28-1-22-3","thaqalayn-28-1-22-8","tirmidhi-2954"];
 for(const id of ids){const r=byId.get(id)!;const a=r.audit!;assert.ok(a?.arabicLocator&&a.test&&r.routes.length,id);assert.equal(a.sources[0].url,r.url);assert.ok(a.parallels.every(p=>p!==id&&byId.has(p)),id);assert.ok(findReports(a.context.verse,"","","notes").some(x=>x.id===id),id);assert.ok(notesByVerse[a.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);for(const n of a.shared??[])assert.ok(r.routes.filter(t=>t.includes(n)).length>1,n);}
 assert.match(byId.get("thaqalayn-13-41-4-1")!.audit!.limit,/5:59 and 5:63.*4:59 and 4:83/);
 assert.equal(byId.get("thaqalayn-13-41-4-1")!.assessment,"");
 assert.equal(hasGradingAttribution(byId.get("thaqalayn-13-41-4-1")!),false);
 assert.match(byId.get("thaqalayn-1-4-12-3")!.audit!.grade!,/ḍaʿīf.*2\/351/);
 assert.match(byId.get("thaqalayn-2-1-99-26")!.audit!.grade!,/mursal.*9\/258/);
 assert.ok(byId.get("thaqalayn-2-1-99-26")!.routes[0].includes("Raised / missing links"));
 assert.match(byId.get("thaqalayn-2-1-34-1")!.audit!.grade!,/disputed, ṣaḥīḥ.*8\/43/);
 assert.match(byId.get("thaqalayn-2-1-66-6")!.audit!.grade!,/majhūl.*8\/344/);
 assert.match(byId.get("tirmidhi-2954")!.audit!.grade!,/Darussalam.*ḥasan/);
 assert.equal(byId.get("thaqalayn-28-1-22-3")!.audit!.grade,undefined);
 assert.match(byId.get("thaqalayn-28-1-22-3")!.audit!.limit,/not a Quranic proper name/);
 assert.deepEqual(findReports("٢٨/١/٢٢/٨","Twelver Shia","","chains").map(x=>x.id),["thaqalayn-28-1-22-8"]);
 });

test("Prayer leadership, the requested writing and the family invitation have distinct scope and witnesses",()=>{
 const ids=["bukhari-678","bukhari-687","muslim-418a","thaqalayn-3-4-56-7","muslim-2387","bukhari-4431","ahmad-1371","ahmad-883"];
 for(const id of ids){
  const r=byId.get(id)!,a=r.audit!;
  assert.ok(a?.arabicLocator&&a.test&&r.routes.length,id);
  assert.equal(a.sources[0].url,r.url);
  assert.ok(a.parallels.every(p=>p!==id&&byId.has(p)),id);
  assert.ok(findReports(a.context.verse,"","","notes").some(x=>x.id===id),id);
  assert.ok(notesByVerse[a.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 const audit=(id:string)=>byId.get(id)!.audit!;
 assert.deepEqual(byId.get("bukhari-687")!.routes,byId.get("muslim-418a")!.routes);
 assert.match(audit("muslim-418a").limit,/not create two independent primary witnesses/);
 assert.match(audit("thaqalayn-3-4-56-7").grade!,/majhūl ka-l-ṣaḥīḥ.*al-Behbūdī.*ṣaḥīḥ/);
 assert.match(audit("muslim-2387").limit,/intention to write, not the completed text/);
 assert.match(audit("bukhari-4431").limit,/third instruction is not recoverable/);
 assert.match(audit("ahmad-1371").grade!,/ḍaʿīf.*unknown standing/);
 assert.match(audit("ahmad-883").limit,/qualifier fī ahlī/);
 assert.equal(byId.get("ahmad-883")!.routes[0].at(-1),byId.get("ahmad-1371")!.routes[0].at(-1));
});

test("Early historical reports retain names, independent witnesses and ungraded attributed sermons",()=>{
 const ids=["bukhari-2704","bukhari-3181","bukhari-3748","bukhari-447","bukhari-7100","thaqalayn-32-1-156-3","thaqalayn-32-2-58-362"];
 for(const id of ids){
  const r=byId.get(id)!;const a=r.audit!;
  assert.ok(a?.arabicLocator&&a.test,id);
  assert.equal(a.sources[0].url,r.url);
  assert.ok(a.parallels.every(p=>p!==id&&byId.has(p)),id);
  assert.ok(findReports(a.context.verse,"","","notes").some(x=>x.id===id),id);
  assert.ok(notesByVerse[a.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 assert.match(byId.get("bukhari-2704")!.audit!.finding,/Abū Bakrah.*Abu Bakr/);
 assert.match(byId.get("bukhari-447")!.audit!.limit,/not evidence of deliberate alteration/);
 assert.match(byId.get("bukhari-3748")!.audit!.limit,/separate cloak narration/);
 for(const id of ids.slice(5)){
  assert.equal(byId.get(id)!.routes.length,0);
  assert.equal(byId.get(id)!.audit!.grade,undefined);
  assert.equal(hasGradingAttribution(byId.get(id)!),false);
 }
});

test("Completion and throne verse reports keep the quoted verse and common witnesses explicit",()=>{
 const ids=["bukhari-3706","bukhari-4350","bukhari-4606","bukhari-45","bukhari-4066","muslim-810","abudawud-1460"];
 for(const id of ids){
  const r=byId.get(id)!;const a=r.audit!;
  assert.ok(a?.arabicLocator&&a.test&&r.routes.length,id);
  assert.equal(a.sources[0].url,r.url);
  assert.ok(a.parallels.every(p=>p!==id&&byId.has(p)),id);
  assert.ok(findReports(a.context.verse,"","","notes").some(x=>x.id===id),id);
  assert.ok(notesByVerse[a.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 const a=byId.get("bukhari-4606")!.audit!;
 assert.equal(a.context.verse,"5:3");
 assert.ok(a.relatedVerses?.includes("5:67"));
 assert.match(a.limit,/not a quoted revelation of 5:67/);
 assert.deepEqual(byId.get("bukhari-4606")!.routes[0].slice(-3),byId.get("bukhari-45")!.routes[0].slice(-3));
 assert.deepEqual(byId.get("muslim-810")!.routes[0].slice(-4),byId.get("abudawud-1460")!.routes[0].slice(-4));
 assert.match(byId.get("abudawud-1460")!.audit!.grade!,/Al-Albānī.*ṣaḥīḥ/);
});

test("Every registered locator now has an individual reading; quotation and related verse remain distinct",()=>{
 const ids=["thaqalayn-2-1-148-7","bihar-43-261","thaqalayn-29-1-30-1","thaqalayn-27-1-30-6","thaqalayn-34-1-22-1","thaqalayn-9-3-40-1","bukhari-1393","bukhari-50","bukhari-6013","bukhari-6530","bukhari-6565","muslim-2907a","thaqalayn-11-2-6-10"];
 for(const id of ids){
  const r=byId.get(id)!,a=r.audit!;
  assert.ok(a?.arabicLocator&&a.test&&r.routes.length,id);
  assert.equal(a.sources[0].url,r.url);
  assert.ok(a.parallels.every(p=>p!==id&&byId.has(p)),id);
  assert.ok(findReports(a.context.verse,"","","notes").some(x=>x.id===id),id);
  assert.ok(notesByVerse[a.context.verse].related?.some(x=>x.href==="/turath/reports/"+id+"/"),id);
 }
 assert.equal(reports.filter(r=>!r.reading&&!r.audit).length,0);
 assert.equal(byId.get("bukhari-50")!.audit!.context.verse,"31:34");
 assert.ok(byId.get("bukhari-50")!.audit!.relatedVerses?.includes("7:187"));
 assert.equal(byId.get("bukhari-6530")!.audit!.context.verse,"22:2");
 assert.ok(byId.get("bukhari-6530")!.audit!.relatedVerses?.includes("27:83"));
 assert.match(byId.get("thaqalayn-11-2-6-10")!.audit!.finding,/302 AH.*230 AH/);
 assert.match(byId.get("thaqalayn-34-1-22-1")!.audit!.grade!,/Al-Behbūdī.*ṣaḥīḥ.*p. 25/);
 assert.match(byId.get("bihar-43-261")!.audit!.finding,/registered Misbah locator was unavailable/);
 assert.ok(byId.get("bihar-43-261")!.audit!.sources.some(x=>x.url==="https://books.rafed.net/view/972/page/261"));
 for(const id of ["bihar-43-261","thaqalayn-29-1-30-1","thaqalayn-27-1-30-6","thaqalayn-9-3-40-1","thaqalayn-11-2-6-10"])assert.equal(byId.get(id)!.audit!.grade,undefined);
});
