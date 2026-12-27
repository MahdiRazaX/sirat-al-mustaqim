import {test} from "node:test";
import assert from "node:assert/strict";
import catalogue from "../../research/editions/catalogue.json";
import {citationAssessment} from "../../apps/web/components/archive";

function record(id:string){
  const source=catalogue.flatMap(row=>row.citations).find(ref=>ref.id===id);
  assert.ok(source,id);
  return {...source,question:source.work};
}

test("citation display separates a named critic from collection inclusion and missing grades",()=>{
  const inclusion=citationAssessment(record("muslim-2404d"));
  assert.equal(inclusion.kind,"collection");
  assert.match(inclusion.text,/Muslim · included in his Ṣaḥīḥ/);
  assert.equal(citationAssessment(record("tirmidhi-3786")).kind,"attributed");
  assert.match(citationAssessment(record("tirmidhi-3786")).text,/Darussalam/);
  const report=citationAssessment(record("kafi-8-1-143-1"));
  assert.equal(report.kind,"none");
  assert.match(report.text,/Check the chain/);
  assert.equal(citationAssessment(record("grammar-3-61")).label,"Arabic grammar");
  assert.equal(citationAssessment(record("kathir-3-61")).label,"Quran commentary");
  assert.equal(citationAssessment(record("irshad-2-38")).label,"Historical account");
});

test("the same report keeps its reservations without applying them to another locator",()=>{
  const later=record("kafi-1-4-80-1");
  assert.deepEqual(citationAssessment(later),citationAssessment(record("kafi-80")));
  assert.equal(citationAssessment({...later,url:"https://thaqalayn.com/hadith/1/4/80/2"}).kind,"none");
  const assessments=citationAssessment(record("tirmidhi-2999"),"Earlier dossier assessment.");
  assert.match(assessments.text,/Earlier dossier assessment/);
  assert.match(assessments.text,/Al-Tirmidhī/);
  assert.match(assessments.text,/Darussalam/);
});
