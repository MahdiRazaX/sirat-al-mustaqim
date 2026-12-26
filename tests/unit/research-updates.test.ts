import {test} from "node:test";
import assert from "node:assert/strict";
import {validUpdates} from "../../apps/web/lib/research-updates";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";

test("public catalogue has one hundred distinct releases with valid cloud amendments",()=>{
  assert.equal(new Set(catalogue.map(e=>e.id)).size,100);
  assert.equal(validUpdates(updates,catalogue).length,updates.length);
});
test("reject stale, unreferenced, duplicated and incomplete cloud assessments",()=>{
  const r=catalogue[0];
  const u={id:r.id,base:r.digest,sources:r.citations.map(c=>c.id),issued:"2026-01-01T00:00:00Z",analysis:r.analysis};
  assert.equal(validUpdates([u],catalogue)[0].analysis.answer,u.analysis.answer);
  for(const bad of [[u,u],[{...u,base:"invalid"}],[{...u,sources:[]}],[{...u,analysis:{}}]])assert.throws(()=>validUpdates(bad,catalogue));
});
