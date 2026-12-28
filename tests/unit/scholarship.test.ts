import test from "node:test";
import assert from "node:assert/strict";
import {briefFor,correction,correctionPath,worksheet} from "../../apps/web/lib/scholarly-review";
import type {Entry} from "../../apps/web/lib/research";

function sample(){
  return {id:"sample",topic:{name:"Topic",verse:"2:124"},dossier:{
    study:{method:"AI comparison",edition:{digest:"edition"}},
    decision:{question:"Question?",test:"Which reading?"},review:{sunni:"A",shia:"B"},test:{challenge:"Objection"}},
    note:{status:"Narrowed",pin:"pin",reason:"Reason",evidence:[{id:"ref",work:"Title",edition:"First",locator:"p. 3",url:"https://example.org/",tradition:"Sunni"}]}
  } as unknown as Entry;
}
test("brief revision identifies the conclusion, readings, source location and edition",()=>{
  const record=sample(),b=briefFor(record);
  assert.match(b.revision,/^[a-f0-9]{64}$/);
  assert.deepEqual(b,briefFor(sample()));
  for(const alter of [(s:Entry)=>s.note.reason+="x",(s:Entry)=>s.dossier.review.shia+="x",
    (s:Entry)=>s.note.evidence[0].locator+="x",(s:Entry)=>s.dossier.study.edition!.digest+="x"]){
    const s=sample();alter(s);assert.notEqual(briefFor(s).revision,b.revision);
  }
  assert.ok(worksheet(b).includes(b.revision)&&worksheet(b).includes("Independent review pending"));
});
test("only a unique source in the current brief can prefill the editor",()=>{
  const b=briefFor(sample());
  const params=Object.fromEntries(new URL(correctionPath(b,"ref"),"https://example.org").searchParams);
  const c=correction(b,params);
  assert.equal(c?.citation.author,"");
  assert.equal(c?.citation.title,"Title");
  assert.ok(c?.context.includes(b.revision));
  for(const patch of [{cite:"__proto__"},{review:"old"},{study:"elsewhere"},{source:"extra"},{review:[b.revision]},{cite:["ref","ref"]}]){
    assert.equal(correction(b,{...params,...patch}),null);
  }
  b.references.push(b.references[0]);
  assert.equal(correction(b,params),null);
});
