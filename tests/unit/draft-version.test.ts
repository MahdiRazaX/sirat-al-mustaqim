import test from "node:test";
import assert from "node:assert/strict";
import { versionDraft } from "../../apps/web/lib/draft-version";

test("draft identifiers track content, source editions, order and methodology independently of JSON key order",()=>{
  const row={id:"fixture",review:"pending",method:"draft",references:[{locator:"1",edition:"one"},{locator:"2"}]};
  const {draftHash}=versionDraft(row);
  assert.match(draftHash,/^[0-9a-f]{64}$/);
  assert.equal(versionDraft({...row,references:[{edition:"one",locator:"1"},{locator:"2"}]}).draftHash,draftHash);
  for (const change of [{method:"new"},{references:[...row.references].reverse()},
    {references:[{edition:"two",locator:"1"},{locator:"2"}]},{title:"edited"},{contexts:[1]}]) {
    assert.notEqual(versionDraft({...row,...change}).draftHash,draftHash);
  }
  assert.throws(()=>versionDraft({...row,draftHash}));
  assert.throws(()=>versionDraft({...row,review:"released"}));
});
