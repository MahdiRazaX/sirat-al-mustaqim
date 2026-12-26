import {test} from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import {validUpdates} from "../../apps/web/lib/research-updates";
import {additionalEditions,extended,groups} from "../../apps/web/lib/expanded";
import {authentication,evidenceFor,evidenceOptions} from "../../apps/web/lib/evidence-views";
import {publishedStudies} from "../../apps/web/components/archive";
import {chapters} from "../../apps/web/lib/chapters";
import {debates} from "../../apps/web/lib/debates";

const hash=(obj:unknown)=>createHash("sha256").update(JSON.stringify(obj)).digest("hex");

test("five sets of ten published comparisons match their sources and digests",()=>{
  assert.equal(groups.length,5);
  assert.equal(extended.size,50);
  assert.deepEqual(catalogue.slice(50),additionalEditions);
  for(const group of groups)assert.equal([...extended.values()].filter(e=>e.group===group).length,10);
  for(const {digest,evidence,...body} of extended.values()){
    assert.equal(hash(body),digest,body.id);
    assert.equal(hash(body.citations),evidence,body.id);
    const ids=body.citations.map(c=>c.id);
    assert.equal(ids.length,new Set(ids).size,body.id);
    assert.equal(ids.includes("ibn-"+body.id),ids.includes("nur-"+body.id));
    assert.ok(body.citations.every(c=>c.locator && c.edition && new URL(c.url).protocol==="https:"));
    if(ids.includes("ibn-"+body.id)){
      const u={id:body.id,base:digest,issued:body.issued,sources:ids,analysis:additionalEditions.find(e=>e.id===body.id)!.analysis};
      for(const prefix of ["ibn-","nur-"])
        assert.throws(()=>validUpdates([{...u,sources:ids.filter(id=>id!==prefix+body.id)}],catalogue));
    }
  }
});

test("all 500 reviewed views use the right scope and disappear on a new edition",()=>{
  const changes=validUpdates(updates,catalogue);
  const editions=catalogue.map(row=>{
    const u=changes.find(item=>item.id===row.id);
    return u ? {...row,issued:u.issued,analysis:{...row.analysis,...u.analysis},digest:hash(u)} : row;
  });
  const studies=publishedStudies({editions,studies:editions.map(row=>{
    const [surah,ayah]=row.verse.split(":").map(Number);
    return {id:row.id,surah,ayah,title:row.question,scope:row.claim,method:row.method,review:"pending",
      references:row.citations.map(r=>({...r,question:r.work}))};
  })});
  assert.equal(studies.length,100);
  assert.equal(evidenceOptions.length,5);
  for(const study of studies){
    assert.ok(study.edition);
    for(const [mode] of evidenceOptions){
      const view=evidenceFor(study,mode);
      if(study.edition.digest!==debates[study.id].digest){
        assert.equal(view,null);
        continue;
      }
      const key=study.id+" "+mode;
      assert.ok(view,key);
      assert.ok(view.reason.length>24 && ["same","open","reversed"].includes(view.outcome),key);
      assert.equal(evidenceFor({...study,edition:{...study.edition,digest:"0".repeat(64)}},mode),null);
      if(mode==="quran"||mode==="all"){
        assert.ok(view.verses.length);
        for(const verse of view.verses){
          const [s,a]=verse.split(":").map(Number);
          assert.ok(chapters[s-1] && a>=1 && a<=chapters[s-1].ayahCount,key+" "+verse);
        }
      }else assert.deepEqual(view.verses,[]);
      if(mode==="quran")assert.deepEqual(view.records,[]);
      if(mode==="sunni"||mode==="shia"){
        assert.ok(view.records.length>0 && view.records.every(c=>c.tradition===(mode==="sunni"?"Sunni":"Twelver Shia")),key);
        if(study.id.startsWith("context-"))assert.deepEqual(view.records.map(c=>c.id),[(mode==="sunni"?"ibn-":"nur-")+study.id]);
      }
      if(mode==="authenticated"){
        assert.ok(view.records.every(c=>authentication(c)),key);
        if(!view.records.length)assert.equal(view.outcome,"open",key);
      }
    }
  }
});
