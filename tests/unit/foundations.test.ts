import {chainReading,chainStudies,sharedNames} from "../../apps/web/lib/chain-reading";
import chainData from "../../apps/web/lib/chain-readings.json";
import {cumulative} from "../../apps/web/lib/cumulative";
import {debates} from "../../apps/web/lib/debates";
import proposals from "../../apps/web/lib/cumulative.json";
import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {series,subjects,collectionDossier,searchDossiers} from "../../apps/web/lib/dossier-collection";
import {dossierFor,foundations} from "../../apps/web/lib/foundations";
import {dossierReports} from "../../apps/web/lib/dossier-reports";
import {publishedStudies} from "../../apps/web/lib/archive-records";
import {validUpdates} from "../../apps/web/lib/research-updates";
import {register} from "../../apps/web/lib/build-register";
import {evidenceFor,evidenceOptions} from "../../apps/web/lib/evidence-views";
import {byId} from "../../apps/web/lib/report-directory";
import {reportKey} from "../../apps/web/lib/report-path";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
const changes=validUpdates(updates,catalogue);
const editions=catalogue.map(e=>{
  const u=changes.find(x=>x.id===e.id);
  return u?{...e,analysis:{...e.analysis,...u.analysis},issued:u.issued,digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")}:e;
});
const studies=editions.map(e=>{
  const [surah,ayah]=e.verse.split(":").map(Number);
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,method:e.method,review:"pending",
    references:e.citations.map(c=>({...c,question:c.work}))};
});
const rows=publishedStudies({studies,editions});
// A valid daily feed update can precede a new digest-bound editorial review.
const reviewed=(s:typeof rows[number])=>s.edition?.digest===debates[s.id]?.digest;
test("The sixteen foundations have two traditions, a traceable central report and a precise revision test",()=>{
  assert.equal(foundations.length,16);
  for(const {id,topic,digest} of foundations){
    const study=rows.find(s=>s.id===id)!;
    if(study.edition?.digest!==digest){assert.equal(dossierFor(study),null);continue;}
    const d=dossierFor(study);
    assert.ok(d,id);
    assert.equal(d.word.verse,topic.verse);
    assert.ok(d.decision.test&&d.decision.objection&&d.reading.limit);
    assert.equal(new Set(d.sources.map(s=>s.report?.id??s.ref.url)).size,d.sources.length);
    assert.equal(new Set(d.verses).size,d.verses.length);
    assert.ok(d.sources.some(s=>s.report?.id===d.focus.id));
    for(const tradition of ["Sunni","Twelver Shia"]){
      assert.ok(d.sources.some(s=>s.group==="Tafsir"&&s.ref.tradition===tradition),id);
      assert.ok(d.sources.some(s=>s.report&&s.ref.tradition===tradition),id);
    }
    assert.equal(dossierFor({...study,edition:{...study.edition,digest:"0".repeat(64)}}),null);
    const refs=study.references.filter(r=>r.id!==d.decision.records[0].id);
    assert.equal(dossierFor({...study,references:refs}),null);
  }
});
test("Additional comparisons keep independent roles outside every published scale",()=>{
  const index=register({studies,editions});
  for(const r of dossierReports){
    const key=reportKey(r.url)!;
    assert.ok(byId.get(key)?.reading);
    assert.ok(byId.get(key)?.routes.length);
    assert.ok(index.find(e=>e.id===key)?.links.some(l=>l.study===r.study&&l.role==="Dossier comparison"));
    const study=rows.find(s=>s.id===r.study)!;
    const d=collectionDossier(study);
    if(!d)continue;
    assert.equal(d.sources.find(s=>s.report?.id===key)?.selected,false);
    for(const [mode] of evidenceOptions)assert.ok(!evidenceFor(study,mode)?.records.some(s=>s.url===r.url));
  }
  assert.equal(dossierFor(rows.find(s=>s.id==="context-2-30")!),null);
});

test("All 100 dossiers have unique entries, valid navigation and a scoped argument",()=>{
  assert.equal(series.length,100);
  const keys=new Set(series.map(s=>s.id));
  assert.equal(keys.size,rows.length);
  assert.deepEqual(subjects.map(g=>searchDossiers("",g).length),[16,34,10,10,10,10,10]);
  for(const study of rows){
    assert.ok(keys.has(study.id));
    const d=collectionDossier(study);
    if(!d){
      assert.ok(!evidenceFor(study,"all"),study.id);
      continue;
    }
    const {id}=study;
    assert.ok(d.test.title&&d.test.reading&&d.decision.test&&d.test.challenge,id);
    assert.ok(d.review.sunni&&d.review.shia&&d.decision.assessment.history&&d.decision.assessment.independence,id);
    assert.equal(d.word.verse,study.edition!.verse);
    assert.ok(d.related!==id&&keys.has(d.related));
    assert.ok(!d.parent||keys.has(d.parent));
    assert.equal(d.sources.length,new Set(d.sources.map(s=>s.report?.id??s.ref.url)).size);
    for(const s of d.sources){
      assert.ok(s.ref.locator&&s.ref.edition&&s.ref.url.startsWith("https://"));
      if(reportKey(s.ref.url))assert.equal(s.report?.id,reportKey(s.ref.url));
      if(!s.selected){
        const shared="inherited" in s&&s.inherited;
        assert.equal(evidenceFor(study,"all")!.records.some(r=>r.url===s.ref.url),shared);
        if(shared){
          assert.ok(d.parent&&d.decision.records.some(r=>r.url===s.ref.url));
          for(const [mode] of evidenceOptions)if(mode!=="all")
            assert.ok(!evidenceFor(study,mode)!.records.some(r=>r.url===s.ref.url));
        }
      }
    }
    assert.equal(collectionDossier({...study,edition:{...study.edition!,digest:"0".repeat(64)}}),null);
    if(d.parent){
      assert.ok(d.paired);
      for(const r of d.sources.filter(s=>s.selected))assert.ok(r.ref.id==="ibn-"+id||r.ref.id==="nur-"+id||d.decision.further.some(x=>x.id===r.ref.id));
    }
    if(d.paired)for(const prefix of ["ibn-","nur-"]){
      const key=prefix+id;
      assert.ok(d.sources.some(s=>s.ref.id===key));
      assert.equal(collectionDossier({...study,references:study.references.filter(r=>r.id!==key)}),null);
      assert.equal(collectionDossier({...study,references:study.references.map(r=>r.id===key?{...r,url:"https://quran.com/1:1"}:r)}),null);
    }
  }
});
test("Search distinguishes a verse, a word and the question under discussion",()=>{
  assert.deepEqual(searchDossiers("٣:٦١","").map(r=>r.id),["mubahilah","delegation-rank"]);
  assert.equal(searchDossiers("أنفسنا","Foundations")[0].id,"mubahilah");
  assert.equal(searchDossiers("4:59","").length,3);
  assert.equal(searchDossiers("Karbala","").length,10);
  assert.equal(searchDossiers("Ṣiffīn","")[0].id,"siffin-responsibility");
  assert.equal(searchDossiers("2:30","Jurisprudence").length,0);
  assert.equal(searchDossiers("","unknown").length,0);
});

import {linkedReadings,passages,passageReading} from "../../apps/web/lib/passage-readings";
import {findReports} from "../../apps/web/lib/report-directory";
test("All sixty comparisons resolve to two traditions and a matching review",()=>{
  assert.equal(linkedReadings.length,60);
  assert.equal(new Set(linkedReadings.map(c=>c.study)).size,60);
  assert.equal(new Set(linkedReadings.flatMap(c=>c.ids)).size,passages.size);
  for(const c of linkedReadings){
    const study=rows.find(s=>s.id===c.study)!;
    const d=collectionDossier(study);
    assert.ok(d,c.study);
    assert.equal(passageReading(c.study,d.decision.reassessment.revision),c);
    assert.equal(passageReading(c.study,"changed"),undefined);
    assert.equal(c.ids.length,new Set(c.ids).size);
    assert.deepEqual(new Set(c.sources.map(p=>p.tradition)),new Set(["Twelver Shia","Sunni"]));
    for(const p of c.sources){
      assert.ok(p.summary&&p.locator&&p.edition&&p.kind&&p.term&&c.result&&c.check);
      assert.equal(new URL(p.url).protocol,"https:");
      assert.ok(!p.route.length||p.route.length>1);
      if(p.key){
        assert.equal(p.key,p.id);
        assert.ok(byId.get(p.id)?.links.some(l=>l.topic.id===c.study));
        assert.ok(findReports(p.term,p.tradition,c.study,"passages").some(r=>r.id===p.id),p.id);
      }
    }
  }
  assert.equal(byId.get("thaqalayn-29-1-30-1")?.links.length,7);
  assert.equal(byId.get("malik-22-12")?.locator,"Book 22 · Arabic 1024 · English 12");
  assert.equal(reportKey("https://sunnah.com/malik/22"),undefined);
});

test("cumulative findings match the exact dossier, both traditions and all 100 study IDs",()=>{
  assert.equal(proposals.length,100);
  assert.equal(new Set(proposals.map(r=>r.reason)).size,100);
  assert.deepEqual(new Set(proposals.map(r=>r.id)),new Set(series.map(s=>s.id)));
  const countStatuses=(items:typeof proposals)=>Object.fromEntries(["Upheld","Narrowed","Open"].map(status=>[status,items.filter(r=>r.status===status).length]));
  assert.deepEqual(countStatuses(proposals),{Upheld:61,Narrowed:34,Open:5});
  const counts=new Map<string,number>(["Upheld","Narrowed","Open"].map(status=>[status,0]));
  for(const s of rows){
    const d=collectionDossier(s);
    if(!reviewed(s)){
      assert.equal(d,null,s.id);
      assert.equal(evidenceFor(s,"all"),null,s.id);
      continue;
    }
    assert.ok(d,s.id);
    const note=cumulative(d);
    assert.ok(note,s.id);
    assert.equal(note.status==="Open",d.decision.open);
    counts.set(note.status,(counts.get(note.status)??0)+1);
    assert.equal(new Set(note.refs).size,note.refs.length);
    assert.ok(["Sunni","Twelver Shia"].every(t=>note.evidence.some(r=>r.tradition===t)));
    assert.ok(note.evidence.every(r=>r.edition&&r.locator&&r.url.startsWith("https://")));
    assert.ok(d.test.challenge&&d.decision.test);
    const stale=structuredClone(d);
    stale.sources[0].ref.locator+=" (changed)";
    assert.equal(cumulative(stale),null);
    assert.equal(cumulative({...d,decision:{...d.decision,winner:"Changed"}}),null);
  }
  assert.deepEqual(Object.fromEntries(counts),countStatuses(proposals.filter(p=>rows.some(s=>s.id===p.id&&reviewed(s)))));
});

test("chain notes open only for the five reviewed dossiers and resolve every source",()=>{
  const seenReports=new Set<string>(),seenPeople=new Set<string>(),seenSources=new Set<string>();
  const ids:string[]=[];
  assert.equal(chainReading(null),null);
  for(const s of rows){
    const dossier=collectionDossier(s);
    if(!reviewed(s)){assert.equal(dossier,null,s.id);continue;}
    assert.ok(dossier,s.id);
    const note=cumulative(dossier);
    assert.ok(note,s.id);
    const reading=chainReading(note);
    assert.equal(!!reading,note.status==="Open",s.id);
    if(!reading)continue;
    ids.push(s.id);
    assert.equal(reading.card.id,s.id);
    assert.equal(reading.card.verse,series.find(r=>r.id===s.id)!.topic.verse);
    assert.ok(reading.card.test&&reading.card.challenge&&reading.card.support);
    for(const r of reading.reports){
      seenReports.add(r.id);
      assert.ok(r.grade&&r.claim&&r.detail&&r.paths.length&&r.paths.every(p=>p.length>1&&p.every(Boolean)));
    }
    for(const n of reading.people){seenPeople.add(n.id);assert.ok(n.sources.length&&n.comment&&n.arabic);}
    for(const ref of reading.links){
      seenSources.add(ref.id);
      const url=new URL(ref.url);
      assert.equal(url.protocol,"https:");
      assert.equal(url.username+url.password,"");
    }
    const stale=structuredClone(dossier);
    stale.sources[0].ref.locator+=" changed";
    assert.equal(chainReading(cumulative(stale)),null);
    assert.equal(chainReading({...note,status:"Narrowed"}),null);
    assert.equal(chainReading({...note,reason:"Changed"}),null);
    const changed=structuredClone(chainData);
    changed.studies.find(c=>c.id===s.id)!.reports.pop();
    assert.equal(chainReading(note,changed),null);
  }
  assert.equal(chainStudies.length,5);
  const expected=chainData.studies.filter(c=>rows.some(s=>s.id===c.id&&reviewed(s)));
  assert.deepEqual(new Set(ids),new Set(expected.map(c=>c.id)));
  const reportKeys=new Set(expected.flatMap(c=>c.reports));
  const peopleKeys=new Set(expected.flatMap(c=>c.people));
  assert.deepEqual(seenReports,reportKeys);
  assert.deepEqual(seenPeople,peopleKeys);
  const refs=[
    ...expected.flatMap(c=>c.sources),
    ...Object.entries(chainData.reports).filter(([key])=>reportKeys.has(key)).flatMap(([,r])=>[r.source,...r.sources]),
    ...Object.entries(chainData.people).filter(([key])=>peopleKeys.has(key)).flatMap(([,p])=>p.sources)
  ];
  assert.deepEqual(seenSources,new Set(refs));
  // Static review registry still has unique destinations, even for withheld cards.
  assert.equal(new Set(Object.values(chainData.sources).map(s=>s.url)).size,Object.keys(chainData.sources).length);
});

test("a new grade, route, critic or destination invalidates the affected panel",()=>{
  const note=cumulative(collectionDossier(rows.find(r=>r.id==="wilayah")!)!)!;
  const edited=structuredClone(chainData);
  edited.reports.khumm.grade="accepted";
  assert.equal(chainReading(note,edited),null);
  const route=structuredClone(chainData);
  route.reports.khumm.paths[0].reverse();
  assert.equal(chainReading(note,route),null);
  const bio=structuredClone(chainData);
  bio.people.udh.comment="Changed";
  assert.equal(chainReading(note,bio),null);
  const location=structuredClone(chainData);
  location.sources.print289.url="https://example.org/changed";
  assert.equal(chainReading(note,location),null);
  assert.ok(chainReading(cumulative(collectionDossier(rows.find(r=>r.id==="imamate")!)!),location));
});
test("route highlighting counts distinct paths and preserves alternative witnesses",()=>{
  assert.deepEqual([...sharedNames(chainData.reports.precedent.paths)],["Hishām b. ʿUrwa","ʿUrwa","Ibn ʿUmar","ʿUmar"]);
  assert.equal(sharedNames([["same","same"]]).size,0);
  assert.equal(chainData.reports.mawla.paths.length,1);
  assert.equal(chainData.reports.mawla.paths[0].at(-1),"Abū Sarīḥa or Zayd b. Arqam");
  assert.ok(chainData.reports.obey.paths.every(p=>p.at(-2)==="Abū Baṣīr"));
});
