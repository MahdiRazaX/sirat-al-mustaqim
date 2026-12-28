// Postgres serializes the selected fields as JSON text. Keep that text intact
// through restoration so bigint counters and microsecond timestamps survive.
import {createCipheriv,createDecipheriv,randomBytes} from "node:crypto";
import {open} from "node:fs/promises";
import {createInterface} from "node:readline";
import {Readable} from "node:stream";

export const fields={
 members:"id,role,credential,key_data,counter,created,disabled",
 submissions:"id,author_id,request_id,doc,mime,attachment,evidence,digest,method,rights,created,changed,ai_state,finding,status,reason,published",
 decisions:"entry,item,actor,role,digest,method,evidence,action,reason,created"
};
export const tables=Object.keys(fields);
const signature=Buffer.from("SIRAT-COMMUNITY-1\n");
const nonceBytes=12,tagBytes=16;
const counters=()=>({members:0,submissions:0,decisions:0});
function context(scope){
 if(scope!=="local"&&scope!=="production")throw Error("Invalid archive scope");
 return Buffer.concat([signature,Buffer.from(scope)]);
}
function checkRecord(table,raw){
 const row=JSON.parse(raw);
 if(!Object.hasOwn(fields,table)||!row||typeof row!=="object"||Array.isArray(row)
    ||Object.keys(row).sort().join()!==fields[table].split(",").sort().join())throw Error("Unexpected fields");
}
export async function seal(path,key,scope,rows){
 const aad=context(scope),nonce=randomBytes(nonceBytes);
 const cipher=createCipheriv("aes-256-gcm",key,nonce,{authTagLength:tagBytes});
 cipher.setAAD(aad);
 const file=await open(path,"wx",0o600);
 try{
  await file.writeFile(Buffer.concat([signature,nonce]));
  let last=0;
  const counts=counters();
  for await(const {table,raw} of rows){
   const index=tables.indexOf(table);
   if(index<last||raw.includes("\n"))throw Error("Unexpected row");
   last=index;
   checkRecord(table,raw);
   counts[table]++;
   await file.writeFile(cipher.update(table+"\t"+raw+"\n","utf8"));
  }
  await file.writeFile(cipher.update("counts\t"+JSON.stringify(counts)+"\n","utf8"));
  await file.writeFile(Buffer.concat([cipher.final(),cipher.getAuthTag()]));
  await file.sync();
  return counts;
 }finally{await file.close()}
}

async function exact(file,count,position){
 const bytes=Buffer.alloc(count);
 if((await file.read(bytes,0,count,position)).bytesRead!==count)throw Error("Unexpected length");
 return bytes;
}
export async function unseal(path,key,scope,onRow=async()=>{}){
 const file=await open(path,"r");
 try{
  const {size}=await file.stat();
  const start=signature.length+nonceBytes;
  if(size<=start+tagBytes||!(await exact(file,signature.length,0)).equals(signature))throw Error("Unknown backup format");
  const nonce=await exact(file,nonceBytes,signature.length);
  const tag=await exact(file,tagBytes,size-tagBytes);
  async function* decrypt(){
   const d=createDecipheriv("aes-256-gcm",key,nonce,{authTagLength:tagBytes});
   d.setAAD(context(scope));d.setAuthTag(tag);
   const input=file.createReadStream({autoClose:false,start,end:size-tagBytes-1,highWaterMark:256*1024});
   for await(const bytes of input)yield d.update(bytes);
   yield d.final();
  }
  // Authenticate the complete file before inspecting any records. The second
  // pass rechecks the tag before the caller may commit its transaction.
  for await(const chunk of decrypt())chunk.fill(0);
  let last=0,ended=false;
  const counts=counters();
  const lines=createInterface({input:Readable.from(decrypt(),{objectMode:false}),crlfDelay:Infinity});
  for await(const line of lines){
   const sep=line.indexOf("\t");
   const table=line.slice(0,sep),raw=line.slice(sep+1);
   if(ended||sep<1)throw Error("Unexpected data");
   if(table==="counts"){
    if(raw!==JSON.stringify(counts))throw Error("Unexpected count");
    ended=true;
    continue;
   }
   const index=tables.indexOf(table);
   if(index<last)throw Error("Unexpected order");
   last=index;
   checkRecord(table,raw);
   await onRow(table,raw);
   counts[table]++;
  }
  if(!ended)throw Error("Missing counts");
  return counts;
 }finally{await file.close()}
}
