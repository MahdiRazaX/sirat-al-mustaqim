import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import { additionalAssessments } from "../../apps/web/lib/expanded";
import assessments from "../../apps/web/lib/assessments.json";
import { validUpdates } from "../../apps/web/lib/research-updates";
import { chapters, findChapters } from "../../apps/web/lib/chapters";
import { topics } from "../../apps/web/lib/topics";
import { debateFor, debates, originals } from "../../apps/web/lib/debates";
import { publishedStudies } from "../../apps/web/components/archive";

test("the chapter directory is complete and searches both scripts", () => {
  assert.deepEqual(chapters.map(c=>c.number),Array.from({length:114},(_,i)=>i+1));
  assert.equal(chapters.reduce((total,c)=>total+c.ayahCount,0),6236);
  for (const chapter of chapters) {
    for (const query of [chapter.name,chapter.arabic,chapter.alias,String(chapter.number)]) {
      assert.ok(findChapters(query).includes(chapter),query);
    }
  }
  assert.equal(findChapters("سورة البقرة")[0].number,2);
  assert.equal(findChapters("Yasin")[0].number,36);
  assert.equal(findChapters("۱۱۴")[0].number,114);
});

test("each verdict requires the evaluated edition, both traditions and every cited record",()=>{
  const changes = validUpdates(updates, catalogue);
  const editions = catalogue.map(row=>{
    const update = changes.find(u=>u.id===row.id);
    return update ? {...row,issued:update.issued,analysis:{...row.analysis,...update.analysis},
      digest:createHash("sha256").update(JSON.stringify(update)).digest("hex")} : row;
  });
  const studies = publishedStudies({editions, studies:editions.map(row=>{
    const [surah,ayah] = row.verse.split(":").map(Number);
    return {id:row.id,surah,ayah,review:"pending",title:row.question,scope:row.claim,method:row.method,
      references:row.citations.map(r=>({...r,question:r.work}))};
  })});
  assert.deepEqual(Object.keys(debates).sort(),topics.map(t=>t.id).sort());
  assert.equal(originals.size,16);
  assert.equal(studies.length,100);
  assert.deepEqual([...assessments,...additionalAssessments].map(a=>a.id).sort(),topics.map(t=>t.id).sort());
  for(const study of studies) {
    const expected = debates[study.id];
    assert.ok(study.edition);
    const current = debateFor(study);
    if (expected.digest !== study.edition.digest) {
      assert.equal(current,null);
      continue;
    }
    assert.ok(current,study.id);
    assert.equal(current.assessment.digest,study.edition.digest);
    assert.ok(["High","Moderate","Limited"].includes(current.assessment.confidence));
    for(const key of ["quran","reports","independence","history","logic"] as const){
      assert.ok(current.assessment[key].length>=32,study.id+" · "+key);
    }
    if (originals.has(study.id)) {
      const review = current.review;
      assert.ok(review && review.sunni && review.shia && review.alignment && review.why && review.consistency);
      assert.equal(current.objection,study.edition.challenge);
      assert.equal(current.test,study.edition.test);
      assert.ok(review.links.length && review.links.every(id=>id!==study.id && topics.some(t=>t.id===id)));
      assert.equal(new Set(current.records.map(r=>r.url)).size,review.refs.length);
      assert.equal(debateFor({...study,edition:{...study.edition,id:"other"}}),null);
      assert.equal(debateFor({...study,edition:{...study.edition,verse:"99:1"}}),null);
      for (const id of review.refs) {
        assert.equal(debateFor({...study,references:study.references.filter(r=>r.id!==id)}),null);
      }
    } else assert.equal(current.review,undefined);
    assert.ok(current.winner !== current.loser && current.why && current.test && current.objection);
    assert.ok(current.records.some(r=>r.tradition==="Twelver Shia"));
    assert.ok(current.records.some(r=>r.tradition==="Sunni"));
    assert.equal(debateFor({...study,edition:{...study.edition,digest:"0".repeat(64)}}),null);
    assert.equal(debateFor({...study,references:study.references.filter(r=>r.id!==current.references[0])}),null);
  }
});
