import {test} from "node:test";
import assert from "node:assert/strict";
import {communityStudies,type Submission} from "../../apps/web/lib/community";
import {evidenceFor,parseSubmission,revision} from "../../apps/web/lib/community-validation";

const example:Submission={study:"reading-light",kind:"source",title:"Synthetic book",author:"Example",locator:"2.3",edition:"One",url:"https://example.org/source",objection:"Missing evidence",excerpt:"نُورٌ",claim:"An illustrative description.",consent:true,requestId:"00000000-0000-4000-8000-000000000000",attachment:null};
test("all 119 study targets accept a cited note and a story",()=>{
 assert.equal(new Set(communityStudies.map(s=>s.id)).size,119);
 for(const id of ["reading-awaited-sign","reading-receding-water","reading-promise-of-guidance"]){
  assert.ok(communityStudies.some(t=>t.id===id),id);
 }
 for(const t of communityStudies)for(const kind of ["source","story"]){
   assert.equal(parseSubmission({...example,study:t.id,kind}).kind,kind);
 }
});
test("rejects role injection, malformed links, fake binary signatures, invalid UTF and missing permission",()=>{
 for(const change of [{role:"editor"},{status:"published"},{study:"../"},{kind:"text"},{consent:false},{claim:"<iframe>secret</iframe>"},
   {url:"http://example.org"},{url:"https://user@site.com"},{url:"https://127.0.0.1/"},{url:"https://site.org/?token=123"},
   {excerpt:"ن".repeat(40001)},{excerpt:"\ud800"},{excerpt:"\0"},
   {attachment:{type:"application/pdf",data:Buffer.from("%PDF-1.4 /OpenAction %%EOF").toString("base64")}},
   {attachment:{type:"image/png",data:Buffer.from("fake image bytes").toString("base64")}},
   {attachment:{type:"image/jpeg",data:Buffer.alloc(2000001).toString("base64")}}]){
   assert.throws(()=>parseSubmission({...example,...change}));
 }
});
test("evidence and AI assessment are bound to the exact revision",()=>{
 const {evidence}=evidenceFor(example);
 assert.equal(evidenceFor({...example,requestId:"different"}).evidence,evidence);
 for (const field of ["study","kind","title","author","locator","edition","url","objection","excerpt","claim"])
   assert.notEqual(evidenceFor({...example,[field]:"other"}).evidence,evidence);
 assert.notEqual(revision(evidence,null),revision(evidence,{model:"test",verdict:"uncertain",summary:"test",checks:[],evidence:[],concerns:[]}));
});
