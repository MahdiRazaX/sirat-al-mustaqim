import test from "node:test";
import assert from "node:assert/strict";
import { scaleState, coverageRules, comparisonRules } from "../../apps/web/lib/mizan";
import { readGuide } from "../../apps/web/lib/study-guide";

test("only known released qualitative findings can move the scale", () => {
  const pending = { label: "Pending scholarly review", direction: "level" };
  for (const state of ["pending", "withdrawn", "approved", "draft"]) {
    for (const finding of ["supports_shia_position","supports_sunni_position","inconclusive","common_ground"]) {
      assert.deepEqual(scaleState(state,finding),pending);
    }
  }
  for (const finding of ["strongly_supports_shia_position","strongly_supports_sunni_position","unknown","__proto__","2"]) {
    assert.deepEqual(scaleState("released",finding),pending);
  }
  assert.equal(scaleState("released","supports_shia_position").direction,"left");
  assert.equal(scaleState("released","supports_sunni_position").direction,"right");
  assert.deepEqual(["common_ground","inconclusive","insufficient_evidence"].map(key=>scaleState("released",key).label),
    ["Common ground","Inconclusive","Insufficient evidence"]);
  assert.equal(comparisonRules.length,4);
  assert.equal(coverageRules.length,7);
});

test("draft matrices cover each registered source exactly once and cannot inject a verdict", () => {
  const row = {heading:"Synthetic",body:"Fixture",sources:["a"]};
  const guide = {grammar:"a",digest:"0".repeat(64),compare:[row],transmission:[row],words:[{meaning:"Fixture"}]};
  const witness = {id:"a",relation:"context",reason:"Fixture"};
  const parse = (witnesses:unknown[]) => readGuide({...guide, dossier:{witnesses, proposition:"Fixture",objection:"Fixture",
    test:"Fixture",dependence:"Fixture",chronology:"Fixture",setting:"Fixture",collections:["Test"],
    finding:"supports_shia_position",review:"released"}},["a","b"]);
  assert.throws(()=>parse([witness]));
  assert.throws(()=>parse([witness,witness]));
  assert.throws(()=>parse([witness,{...witness,id:"c"}]));
  assert.throws(()=>parse([witness,{...witness,id:"b",relation:"strong"}]));
  const d = parse([witness,{...witness,id:"b"}]).dossier!;
  assert.equal("finding" in d || "review" in d,false);
});
