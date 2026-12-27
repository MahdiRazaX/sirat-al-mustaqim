import "server-only";
import {randomUUID, randomBytes,createHmac} from "node:crypto";
import {Pool} from "pg";
import {NextRequest,NextResponse} from "next/server";
import {generateRegistrationOptions,generateAuthenticationOptions,verifyAuthenticationResponse,verifyRegistrationResponse,
 type RegistrationResponseJSON,type AuthenticationResponseJSON} from "@simplewebauthn/server";
import {communityStudies,type Action,type Identity,type Receipt,type Role,type ReviewItem,type Submission} from "./community";
import {ensure,Failure,evidenceFor,hash,object,parseSubmission,plain,revision,uuid} from "./community-validation";
import {verifyContribution} from "./community-verifier";

const origin=process.env.COMMUNITY_ORIGIN;
const pepper=process.env.COMMUNITY_PEPPER;
const local=origin==="http://localhost:3011"&&!process.env.VERCEL;
const prefix=local?"sirat-":"__Host-sirat-";
const sessionCookie=prefix+"session";
const challengeCookie=prefix+"challenge";
const headers={"cache-control":"private, no-store, max-age=0","Vercel-CDN-Cache-Control":"no-store",
 "X-Content-Type-Options":"nosniff","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer","Vary":"Cookie, Origin"};
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers});
const secret=()=>randomBytes(32).toString("base64url");
function cookie(res:NextResponse,name:string,value:string,seconds:number){
 res.cookies.set(name,value,{secure:!local,sameSite:"strict",httpOnly:true,path:"/",maxAge:seconds});
}
let pool:Pool|undefined;
function connect(){
 const cs=process.env.COMMUNITY_DATABASE_URL;
 if(!cs||!origin||!pepper||pepper.length<32||!process.env.COMMUNITY_MODEL)return null;
 if(!pool){
   const url=new URL(cs);
   ensure(url.username==="sirat_intake"&&(local?url.hostname==="127.0.0.1"&&url.pathname==="/sirat_community_test":
     origin==="https://sirat-al-mustaqim.vercel.app"&&url.hostname.endsWith(".neon.tech")&&url.searchParams.get("sslmode")==="verify-full"),503);
   pool=new Pool({connectionString:cs,connectionTimeoutMillis:9000,idleTimeoutMillis:9000,query_timeout:12000,max:4});
   pool.on("error",()=>{/* Connection errors are handled without logging submitted text or credentials. */});
 }
 return pool;
}
type Person={id:string;role:Role;token:string};
async function getPerson(db:Pool,req:NextRequest):Promise<Person|null>{
 const value=req.cookies.get(sessionCookie)?.value;
 if(!value||!/^[a-zA-Z0-9_-]{43}$/.test(value))return null;
 const token=hash(value);
 const {rows}=await db.query("SELECT m.id,m.role FROM community.sessions s JOIN community.members m ON m.id=s.member_id WHERE s.token=$1 AND s.expires>now() AND NOT m.disabled AND m.role IN ('contributor','publisher')",[token]);
 return rows.length?{...rows[0],token}:null;
}
const receiptColumns="id, doc->>'study' as study, status, created, CASE WHEN status in ('rejected','revise','withdrawn') THEN reason END AS reason";
async function identity(db:Pool,person:Person|null):Promise<Identity>{
 const receipts=person?.role==="contributor"?(await db.query<Receipt>("SELECT "+receiptColumns+" FROM community.submissions WHERE author_id=$1 ORDER BY created DESC LIMIT 100",[person.id])).rows:[];
 return {signedIn:!!person,enabled:true,role:person?.role??null,receipts};
}
async function limit(db:Pool,key:string,max:number,period=3600){
 const window=Math.floor(Date.now()/1000/period);
 const bucket=createHmac("sha256",pepper!).update([key,window,period].join("|")).digest("hex");
 const {rowCount}=await db.query("INSERT INTO community.limits(bucket,expires) VALUES ($1,to_timestamp($2)) ON CONFLICT(bucket) DO UPDATE SET count=community.limits.count+1 WHERE community.limits.count<$3 RETURNING count",[bucket,(window+1)*period,max]);
 ensure(rowCount,429,"This limit has been reached. Save your draft and try again later.");
}
async function begin(db:Pool,data:Record<string,unknown>,ip:string){
 await limit(db,"passkey-"+ip,local?150:30);
 const {register,invite}=data;
 ensure(typeof register==="boolean"&&typeof invite==="string"&&(!invite||(register&&/^[a-zA-Z0-9_-]{43}$/.test(invite))),400,"Check your invitation code.");
 const id=register?randomUUID():null;
 const rpID=new URL(origin!).hostname;
 const options=id?await generateRegistrationOptions({rpID,rpName:"Ṣirāṭ al-Mustaqīm",userID:Buffer.from(id),
  userName:"Sirat "+(invite?"staff":"reader")+" · "+id.slice(0,8),attestationType:"none",
  authenticatorSelection:{residentKey:"required",userVerification:"required"},timeout:120000}):
  await generateAuthenticationOptions({rpID,userVerification:"required",timeout:120000});
 const key=secret();
 await db.query("DELETE FROM community.challenges WHERE expires<=now(); DELETE FROM community.sessions WHERE expires<=now(); DELETE FROM community.limits WHERE expires<=now()");
 await db.query("INSERT INTO community.challenges(token,challenge,member_id,invitation) VALUES($1,$2,$3,$4)",[hash(key),options.challenge,id,invite?hash(invite):null]);
 const res=json(options);cookie(res,challengeCookie,key,240);return res;
}
async function finish(db:Pool,data:Record<string,unknown>,req:NextRequest){
 const key=req.cookies.get(challengeCookie)?.value;
 ensure(key,401,"Please restart the passkey check.");
 const {rows:[challenge]}=await db.query("DELETE FROM community.challenges WHERE token=$1 AND expires>now() RETURNING *",[hash(key)]);
 ensure(challenge,401,"The passkey check expired. Please try again.");
 const {response}=data;
 object(response);
 const id=plain(response.id,2048);
 const expected={expectedChallenge:challenge.challenge,expectedOrigin:origin!,expectedRPID:new URL(origin!).hostname,requireUserVerification:true};
 let uid:string;
 try{
   if(challenge.member_id){
     const result=await verifyRegistrationResponse({...expected,response:response as unknown as RegistrationResponseJSON});
     ensure(result.verified&&result.registrationInfo?.userVerified);
     const cred=result.registrationInfo.credential;
     uid=challenge.member_id;
     await db.query("SELECT community.register($1,$2,$3,$4,$5)",[uid,cred.id,Buffer.from(cred.publicKey),cred.counter,challenge.invitation]);
   }else{
     const {rows:[member]}=await db.query("SELECT * FROM community.members WHERE credential=$1 AND NOT disabled AND role IN ('contributor','publisher')",[id]);ensure(member);
     const result=await verifyAuthenticationResponse({...expected,response:response as unknown as AuthenticationResponseJSON,
       credential:{id,publicKey:new Uint8Array(member.key_data),counter:Number(member.counter)}});
     ensure(result.verified&&result.authenticationInfo.userVerified);
     uid=member.id;
     const update=await db.query("UPDATE community.members SET counter=$1 WHERE id=$2 AND counter=$3 AND NOT disabled",[result.authenticationInfo.newCounter,uid,member.counter]);
     ensure(update.rowCount);
   }
 }catch{throw new Failure(401,"Passkey or invitation could not be verified. Check that the code is current and unused.")}
 const value=secret(),token=hash(value);
 const {rows:[actor]}=await db.query("SELECT id,role FROM community.members WHERE id=$1 AND NOT disabled",[uid]);
 ensure(actor,401);
 await db.query("INSERT INTO community.sessions(token,member_id) VALUES ($1,$2)",[token,uid]);
 const res=json(await identity(db,{...actor,token}));
 cookie(res,challengeCookie,"",0);cookie(res,sessionCookie,value,8*3600);return res;
}

async function screen(db:Pool,id:string,lease:string,s:Submission,evidence:string){
 let result=null;
 try{
   await limit(db,"gateway",35,86400);
   if(s.kind==="story")await limit(db,"gateway",35,86400);
   result=await verifyContribution(s);
 }catch{/* Keep the revision private. Staff can retry. */}
 await db.query("SELECT community.screen($1,$2,$3,$4)",[id,lease,result,revision(evidence,result)]);
}
async function submit(db:Pool,actor:Person,ip:string,input:unknown){
 const s=parseSubmission(input);
 const {doc,file,mime,evidence}=evidenceFor(s);
 await limit(db,"author-"+actor.id,8,86400);
 await limit(db,"submit-"+ip,18,86400);
 await limit(db,"intake",50,86400);
 const id=randomUUID(),ticket=randomUUID();
 const q=await db.query("INSERT INTO community.submissions(id,author_id,request_id,doc,mime,attachment,evidence,digest,method,rights,lease) VALUES($1,$2,$3,$4,$5,$6,$7,$8,'community-2','CC BY 4.0',$9) ON CONFLICT DO NOTHING RETURNING "+receiptColumns,
  [id,actor.id,s.requestId,doc,mime,file,evidence,revision(evidence,null),ticket]);
 if(q.rowCount){
  await screen(db,id,ticket,s,evidence);
  return json(q.rows[0]);
 }
 const {rows:[existing]}=await db.query("SELECT "+receiptColumns+" FROM community.submissions WHERE author_id=$1 AND evidence=$2",[actor.id,evidence]);
 ensure(existing,409,"A different version was already sent. Please refresh your submissions.");
 return json(existing);
}
function ready(r:ReviewItem){
 return r.aiState==="complete"&&r.ai?.version===2&&(r.kind!=="story"||!!r.ai.historian);
}
function actions(r:ReviewItem,actor:Person,expired:boolean):Action[]{
 if(actor.role!=="publisher")return [];
 if(r.status==="published")return ["withdraw"];
 if(r.status!=="pending"&&r.status!=="approved")return [];
 const allowed:Action[]=[];
 if(r.status==="pending"&&ready(r))allowed.push("publish");
 else if(r.aiState!=="waiting"||expired)allowed.push("retry");
 allowed.push("revise","reject");
 return allowed;
}
async function queue(db:Pool,actor:Person,data:Record<string,unknown>){
 const {status,page}=data;
 ensure(typeof status==="string"&&["pending","approved","published","closed","all"].includes(status)&&typeof page==="number"&&Number.isInteger(page)&&page>=1&&page<=100000);
 const {rows}=await db.query(`SELECT s.id,s.doc,s.status,s.created,s.reason,s.digest,s.mime,octet_length(s.attachment) bytes,s.finding,s.ai_state,
  s.ai_state='waiting' AND s.changed<now()-interval '2 minutes' AS expired,
  COALESCE((SELECT jsonb_agg(jsonb_build_object('role',d.role,'action',d.action,'reason',d.reason,'created',d.created) ORDER BY d.entry)
   FROM community.decisions d WHERE d.item=s.id),'[]') history
  FROM community.submissions s WHERE s.author_id<>$1 AND ($2='all' OR s.status=$2 OR ($2='closed' AND s.status IN ('withdrawn','rejected','revise')))
  ORDER BY s.created DESC,s.id LIMIT 12 OFFSET $3`,[actor.id,status,12*(page-1)]);
 return json(rows.map(row=>{
   const result:ReviewItem={...row.doc,id:row.id,status:row.status,created:row.created,reason:row.reason,digest:row.digest,
     ai:row.finding,aiState:row.expired?"failed":row.ai_state,history:row.history,actions:[],attachment:row.mime?{type:row.mime,size:row.bytes}:null};
   result.actions=actions(result,actor,row.expired);return result;
 }));
}

async function decide(db:Pool,actor:Person,data:Record<string,unknown>){
 const {action,confirmed,digest}=data;
 const id=uuid(data.id),reason=plain(data.reason,1000,12);
 ensure(confirmed===true&&typeof action==="string"&&["reject","revise","publish","withdraw","retry"].includes(action)&&typeof digest==="string"&&/^[a-f0-9]{64}$/.test(digest));
 const {rows:[r]}=await db.query("SELECT author_id,doc,request_id,attachment,mime,method,evidence,digest,finding FROM community.submissions WHERE id=$1 AND author_id<>$2",[id,actor.id]);
 ensure(r,403,"No access to this submission.");
 const s=parseSubmission({...r.doc,consent:true,requestId:r.request_id,attachment:r.mime?{type:r.mime,data:r.attachment.toString("base64")}:null});
 const {evidence}=evidenceFor(s,r.method);
 ensure(evidence===r.evidence&&r.digest===digest&&revision(evidence,r.finding)===digest,409,"The revision changed. Reload before continuing.");
 if(action==="publish"){
   ensure(data.finalReview===true&&data.rightsChecked===true&&data.independent===true&&
     (!s.attachment||data.fileChecked===true),400,"Confirm checks for this exact text and any private attachment.");
 }
 const ticket=randomUUID();
 await db.query("SELECT community.decide($1,$2,$3,$4,$5,$6)",[actor.token,id,digest,action,reason,ticket]);
 if(action==="retry")await screen(db,id,ticket,s,evidence);
 return json({ok:true});
}
async function file(db:Pool,actor:Person,id:string){
 const {rows:[r]}=await db.query("SELECT mime,attachment FROM community.submissions WHERE id=$1 AND author_id<>$2",[id,actor.id]);
 ensure(r?.attachment,404,"Attachment unavailable.");
 const ext=r.mime==="application/pdf"?"pdf":r.mime==="image/png"?"png":"jpg";
 return new NextResponse(new Uint8Array(r.attachment),{headers:{...headers,"Content-Type":"application/octet-stream",
   "Content-Disposition":'attachment; filename="evidence-'+id+'.'+ext+'"',"Content-Security-Policy":"default-src 'none'; sandbox","Cross-Origin-Resource-Policy":"same-origin"}});
}
async function read(req:NextRequest,cap:number){
 ensure(Number(req.headers.get("content-length")||0)<=cap,413,"Request too large.");
 const reader=req.body?.getReader();ensure(reader);
 const buf:Buffer[]=[];
 let n=0;
 for(;;){
   const {done,value}=await reader.read();if(done)break;
   n+=value.length;
   if(n>cap){await reader.cancel();throw new Failure(413,"Request too large.")}
   buf.push(Buffer.from(value));
 }
 try{
  const result:unknown=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(Buffer.concat(buf)));
  object(result);return result;
 }catch{throw new Failure(400,"Expected valid JSON.")}
}
const empty={enabled:false,signedIn:false,role:null,receipts:[]};
export async function communityRequest(req:NextRequest,action:string){
 try{
   const db=connect();
   if(action==="published"&&req.method==="GET"){
     const study=req.nextUrl.searchParams.get("study");
     ensure(communityStudies.some(s=>s.id===study));
     if(!db)return json([]);
     const {rows}=await db.query("SELECT * FROM community.releases WHERE study=$1 ORDER BY published DESC,id",[study]);
     return json(rows.map(({content,...item})=>({...item,...content})));
   }
   if(!db&&action==="me")return json(empty);
   ensure(db&&origin,503,"Community submissions are unavailable. Keep a local draft.");
   // Production credentials are never accepted at preview aliases.
   ensure(req.headers.get("host")===new URL(origin).host,403,"Use the permanent site address to sign in.");
   if(action==="file"&&req.method==="GET"){
     const actor=await getPerson(db,req);
     ensure(actor&&actor.role==="publisher",403,"Publisher access required.");
     return await file(db,actor,uuid(req.nextUrl.searchParams.get("id")));
   }
   ensure(req.method==="POST",405,"Use POST.");
   ensure(req.headers.get("origin")===origin&&req.headers.get("content-type")?.split(";")[0]==="application/json",403,"Only same-site requests are accepted.");
   const ip=(req.headers.get("x-vercel-forwarded-for")||req.headers.get("x-real-ip")||"local").split(",")[0].trim().slice(0,80);
   const actor=await getPerson(db,req);
   if(action==="me")return json(await identity(db,actor));
   if(action==="logout"){
     if(actor)await db.query("DELETE FROM community.sessions WHERE token=$1",[actor.token]);
     const res=json({ok:true});cookie(res,sessionCookie,"",0);cookie(res,challengeCookie,"",0);return res;
   }
   if(action==="begin"||action==="finish"){
     ensure(!actor,409,"Sign out to switch accounts.");
     const data=await read(req,action==="finish"?65000:1500);
     return action==="begin"?await begin(db,data,ip):await finish(db,data,req);
   }
   ensure(actor,401,"Sign in with your passkey and try again.");
   if(action==="submit"){
     ensure(actor.role==="contributor",403,"Only contributors can send material.");
     return await submit(db,actor,ip,await read(req,3000000));
   }
   ensure(actor.role==="publisher",403,"Publisher access required.");
   if(action==="queue")return await queue(db,actor,await read(req,1024));
   if(action==="decide")return await decide(db,actor,await read(req,8192));
   throw new Failure(404,"Unknown community action.");
 }catch(e){
   if(e instanceof Failure)return json({message:e.message},e.status);
   const code=e&&typeof e==="object"&&"code" in e?String(e.code):"";
   if(code==="42501")return json({message:"This decision is unavailable. Check your role and the required reviews."},403);
   if(["40001","23505","P0002"].includes(code))return json({message:"The record changed. Reload before continuing."},409);
   return json({message:"Community review is unavailable. Keep your draft and try again."},503);
 }
}
