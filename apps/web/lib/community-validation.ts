import {createHash} from "node:crypto";
import {isIP} from "node:net";
import {communityStudies,type Submission,type Finding,type Research,researchLabels} from "./community";
export class Failure extends Error{
 constructor(public status:number,message:string){super(message)}
}
export function ensure(ok:unknown,status=400,message="Check the submitted details."):asserts ok{
 if(!ok)throw new Failure(status,message);
}
export function object(value:unknown):asserts value is Record<string,unknown>{
 ensure(!!value&&typeof value==="object"&&!Array.isArray(value));
}
export function plain(value:unknown,cap:number,min=1){
 ensure(typeof value==="string"&&value.length<=cap&&value.trim().length>=min&&!/[\u202a-\u202e\u2066-\u2069]/u.test(value)
    &&!Array.from(value).some(x=>x.charCodeAt(0)<32&&!"\t\n\r".includes(x)||x.charCodeAt(0)===127)
    &&!/[\uD800-\uDFFF]/u.test(value),400,"Use plain text within the field limits.");
 return value.trim();
}
export const hash=(text:string|Buffer)=>createHash("sha256").update(text).digest("hex");
export function uuid(value:unknown){
 ensure(typeof value==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value));return value;
}
function sourceURL(value:unknown){
 const input=plain(value,1024);
 let u:URL;
 try{u=new URL(input)}catch{throw new Failure(400,"Use a public HTTPS source URL.")}
 ensure(u.protocol==="https:"&&!u.username&&!u.password&&!u.port&&u.hostname.includes(".")&&
   !isIP(u.hostname)&&/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname)&&!/(^|\.)(localhost|internal|local|lan|home|onion)$/i.test(u.hostname)
   &&!Array.from(u.searchParams.keys()).some(k=>/token|password|secret|api[_-]?key|signature/i.test(k)),400,"Use a public HTTPS link without credentials or private tokens.");
 return input;
}
function attachment(value:unknown):Submission["attachment"]{
 if(value===null)return null;
 object(value);
 const {data,type}=value;
 ensure(typeof data==="string"&&data.length<=2666668&&typeof type==="string"&&Object.keys(value).length===2);
 const bytes=Buffer.from(data,"base64");
 ensure(bytes.length>10&&bytes.length<=2000000&&data===bytes.toString("base64"),400,"Use an intact file up to 2 MB.");
 const start=bytes.subarray(0,16).toString("hex");
 const end=bytes.subarray(-12).toString("hex");
 const png=type==="image/png" && start==="89504e470d0a1a0a0000000d49484452" && end==="0000000049454e44ae426082";
 const jpeg=type==="image/jpeg" && start.startsWith("ffd8ff")&&end.endsWith("ffd9");
 const pdf=type==="application/pdf"&&bytes.subarray(0,5).toString()==="%PDF-"&&bytes.subarray(-1024).toString("latin1").trimEnd().endsWith("%%EOF")&&
  !/\/(?:JS|JavaScript|Launch|OpenAction|EmbeddedFile|RichMedia|XFA)\b/i.test(bytes.toString("latin1"));
 ensure(png||jpeg||pdf,400,"Choose a complete PNG, JPEG or simple PDF without embedded actions.");
 return {type,data};
}
export function parseSubmission(input:unknown):Submission{
 object(input);
 const {kind,study}=input;
 ensure(input.consent===true&&typeof study==="string"&&communityStudies.some(s=>s.id===study)&&(kind==="source"||kind==="story"));
 const excerpt=plain(input.excerpt,80000,0);
 ensure(Buffer.byteLength(excerpt)<=80000);
 const s:Submission={kind,study,claim:plain(input.claim,5000,12),objection:plain(input.objection,2000),
  title:plain(input.title,240),author:plain(input.author,240),edition:plain(input.edition,240),locator:plain(input.locator,240),
  url:sourceURL(input.url),excerpt,consent:true,requestId:uuid(input.requestId),attachment:attachment(input.attachment)};
 ensure(!Object.values(s).some(v=>typeof v==="string"&&/<[!/?a-z][^>]*>/i.test(v)),400,"Remove markup from submitted material.");
 ensure(Object.keys(input).length===Object.keys(s).length,400,"Unexpected submission field.");
 return s;
}
export function parseResearch(value:unknown):Research{
 object(value);
 const {category}=value;
 const model=plain(value.model,80);
 ensure(Object.keys(value).length===2&&typeof category==="string"&&Object.hasOwn(researchLabels,category));
 ensure(/^[a-z0-9][a-z0-9.: /_-]*$/i.test(model));
 return {category:category as Research["category"],model};
}
export function evidenceFor(s:Submission,method="community-2",research?:Research){
 ensure((method==="research-1")===!!research);
 if(research)ensure((research.category==="history")===(s.kind==="story")&&s.attachment===null&&s.excerpt.length>=12&&s.excerpt.length<=6000);
 const {study,kind,claim,objection,title,author,edition,locator,url,excerpt}=s;
 const doc={study,kind,claim,objection,title,author,edition,locator,url,excerpt,...(research?{research}:{})};
 const file=s.attachment?Buffer.from(s.attachment.data,"base64"):null;
 const mime=s.attachment?.type??null;
 const evidence=hash(JSON.stringify([method,"CC BY 4.0",doc,mime,file?hash(file):null]));
 return {doc,file,mime,evidence};
}
export function revision(evidence:string,ai:Finding|null){
 if(!ai)return hash(JSON.stringify([evidence,null]));
 const editor=[ai.model,ai.verdict,ai.summary,ai.evidence,ai.checks,ai.concerns];
 if(ai.version!==2)return hash(JSON.stringify([evidence,editor]));
 const h=ai.historian;
 return hash(JSON.stringify([evidence,"AI-review-2",editor,h?[h.verdict,h.summary,h.concerns]:null]));
}
