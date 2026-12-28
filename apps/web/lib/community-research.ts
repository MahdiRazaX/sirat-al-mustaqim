// Only server and operator code may import this module. The model never receives a database handle.
import {createHmac,randomUUID,timingSafeEqual} from "node:crypto";
import type {Pool} from "pg";
import {communityStudies,type Submission} from "./community";
import {draftStudy,verifyContribution} from "./community-verifier";
import {ensure,evidenceFor,Failure,object,parseResearch,parseSubmission,revision} from "./community-validation";
import {researchGuides} from "./turath-paths";

const author="ad56f383-573a-4165-97c7-f243259ec7af";
const method="research-1";
export function cronAllowed(value:string|null,secret=process.env.CRON_SECRET){
 if(!secret||secret.length<32||!value)return false;
 const expected=Buffer.from("Bearer "+secret), provided=Buffer.from(value);
 return expected.length===provided.length&&timingSafeEqual(expected,provided);
}
export async function limit(db:Pool,key:string,max:number,period=3600){
 const pepper=process.env.COMMUNITY_PEPPER;
 ensure(pepper&&pepper.length>=32,503);
 const window=Math.floor(Date.now()/1000/period);
 const bucket=createHmac("sha256",pepper).update([key,window,period].join("|")).digest("hex");
 const {rowCount}=await db.query("INSERT INTO community.limits(bucket,expires) VALUES ($1,to_timestamp($2)) ON CONFLICT(bucket) DO UPDATE SET count=community.limits.count+1 WHERE community.limits.count<$3 RETURNING count",[bucket,(window+1)*period,max]);
 ensure(rowCount,429,"This limit has been reached. Save your draft and try again later.");
}
export async function screen(db:Pool,id:string,lease:string,s:Submission,evidence:string){
 let result=null;
 try{
   await limit(db,"gateway",35,86400);
   if(s.kind==="story")await limit(db,"gateway",35,86400);
   result=await verifyContribution(s);
 }catch{/* Keep the revision private. The publisher can retry. */}
 await db.query("SELECT community.screen($1,$2,$3,$4)",[id,lease,result,revision(evidence,result)]);
 return !!result;
}

// The same field and evidence rules apply regardless of the producer. There is
// no endpoint to submit a user-supplied proposal or claim research attribution.
export function parseProposal(input:unknown){
 object(input);
 const {model,category,...doc}=input;
 ensure(Object.keys(doc).sort().join()==="author,claim,edition,excerpt,kind,locator,objection,study,title,url");
 const research=parseResearch({model,category});
 const proposal=parseSubmission({...doc,requestId:randomUUID(),attachment:null,consent:true});
 const {doc:record,evidence}=evidenceFor(proposal,method,research);
 return {proposal,record,evidence};
}

export async function propose(db:Pool,{proposal,record,evidence}:ReturnType<typeof parseProposal>){
 const id=randomUUID(),ticket=randomUUID();
 const q=await db.query(`INSERT INTO community.submissions
   (id,author_id,request_id,doc,evidence,digest,method,rights,lease)
   VALUES ($1,$2,$3,$4,$5,$6,$7,'CC BY 4.0',$8)
   ON CONFLICT DO NOTHING RETURNING id`,
   [id,author,proposal.requestId,record,evidence,revision(evidence,null),method,ticket]);
 if(!q.rowCount)return "duplicate";
 return (await screen(db,id,ticket,proposal,evidence))?"ready":"unscreened";
}

export function pair(study:string,url:string,locator:string){return JSON.stringify([study,url,locator]);}
export function nextReading(seen:Set<string>,day:number){
 // Alternate works, prayers and reports by day, then exhaust secondary study links.
 const options=researchGuides.flatMap(entry=>entry.related.flatMap((id,index)=>{
   const study=communityStudies.find(s=>s.id===id);
   return !study||seen.has(pair(id,entry.url,entry.locator))?[]:[{entry,study,index}];
 }));
 if(!options.length)return null;
 const priority=Math.min(...options.map(o=>o.index));
 const pool=options.filter(o=>o.index===priority);
 return pool[day%pool.length];
}

export async function dailyResearch(db:Pool){
 // Reserve the UTC day atomically before asking the provider. Retries of this
 // invocation, duplicate cron deliveries and overlapping requests cost nothing.
 try{await limit(db,"research-1",1,86400)}
 catch(e){if(e instanceof Failure&&e.status===429)return "already-run";throw e}
 const {rows}=await db.query(`SELECT doc->>'study' AS study,doc->>'url' AS url,doc->>'locator' AS locator
   FROM community.submissions WHERE method='research-1'`);
 const next=nextReading(new Set(rows.map(r=>pair(r.study,r.url,r.locator))),Math.floor(Date.now()/86400000));
 if(!next)return "exhausted";
 const {entry,study}=next;
 await limit(db,"gateway",35,86400);
 const writing=await draftStudy(entry,study);
 const {title,author,edition,locator,url,description}=entry;
 return propose(db,parseProposal({
  ...writing,category:"study",study:study.id,kind:"source",title,author,edition,locator,url,excerpt:description
 }));
}
