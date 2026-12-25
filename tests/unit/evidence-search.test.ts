import test from "node:test";
import assert from "node:assert/strict";
import { evidenceKey, findEvidence } from "../../apps/web/lib/evidence-search";
import type { VerseStudy } from "../../apps/web/lib/verse-study";

const fixture: VerseStudy = {
  contexts: [],
  id: "wilayah", surah: 5, ayah: 55, title: "Synthetic test", scope: "During a test", method: "Fixture",
  references: [{ id: "sample-123", work: "Synthetic Ḥadīth", locator: "Report 123", url: "https://example.org",
    question: "Synthetic question", checked: "2026-12-14", edition: "Fixture", tradition: "Test" }],
  guide: { compare: [{ heading: "Sample", body: "A ring", sources: ["sample-123"] }],
    transmission: [{ heading: "Synthetic route", body: "Example", sources: ["sample-123"] }],
    grammar: "sample-123", words: [], digest: "a".repeat(64) }
};

test("evidence lookup handles diacritics and either digit set", () => {
  assert.equal(evidenceKey("Ḥadīth ۱۲۳"), "hadith 123");
  assert.equal(findEvidence([fixture], "hadith ١٢٣")[0].href, "/turath/#wilayah-sample-123");
});
test("links distinguish comparison and transmission and avoid mid-word matches", () => {
  assert.deepEqual(findEvidence([fixture], "ring").map(hit => hit.href), ["/mizan/#wilayah-comparison-1"]);
  assert.equal(findEvidence([fixture], "route")[0].href, "/turath/#wilayah-transmission-1");
});
test("blank input, withdrawn studies and mismatched verses cannot supply evidence", () => {
  assert.deepEqual(findEvidence([fixture], ".."), []);
  assert.deepEqual(findEvidence([], "ring"), []);
  assert.deepEqual(findEvidence([{ ...fixture, ayah: 54 }], "ring"), []);
});

test("narrator search resolves the source and rejects invalid routes", async () => {
  const {readTransmission} = await import("../../apps/web/lib/verse-study");
  const raw = {routes:[["First","Ḥasan"]],note:"",checked:"2026-12-24"};
  const ref = {...fixture.references[0],transmission:readTransmission(raw)};
  assert.equal(findEvidence([{...fixture,references:[ref]}],"hasan")[0].href,"/turath/#wilayah-sample-123");
  for(const routes of [[],[[""]],[["First",null]],["First"]])
    assert.throws(()=>readTransmission({...raw,routes}));
});
