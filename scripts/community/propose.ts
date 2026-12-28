// From the repository root: node --import tsx --env-file=.env.community.verify.local scripts/community/propose.ts local outputs/private-batch.json
// Only original, documented AI writing and rights-cleared evidence notes are permitted.
import {readFile,stat} from "node:fs/promises";
import {randomUUID} from "node:crypto";
import {Pool} from "pg";
import {parseProposal,propose,screen} from "../../apps/web/lib/community-research";
import {ensure} from "../../apps/web/lib/community-validation";

async function main(){
 const [, ,target,path,retry]=process.argv;
 ensure((process.argv.length===4||process.argv.length===5&&retry==="--retry-failed")&&path&&["production","local"].includes(target));
 const local=target==="local";
 const file=await stat(path);
 ensure(file.isFile()&&file.size<500000);
 const input:unknown=JSON.parse(await readFile(path,"utf8"));
 ensure(Array.isArray(input)&&input.length>=1&&input.length<=10);
 const batch=input.map(parseProposal);
 // Read only the limited application role. This command never loads bootstrap credentials.
 process.loadEnvFile(local?".env.community.test.local":".env.community.local");
 const {COMMUNITY_DATABASE_URL:cs,COMMUNITY_ORIGIN:origin,COMMUNITY_PEPPER:pepper,COMMUNITY_MODEL:model}=process.env;
 ensure(cs&&pepper&&pepper.length>=32&&model&&(process.env.VERCEL_OIDC_TOKEN||process.env.AI_GATEWAY_API_KEY));
 const url=new URL(cs);
 ensure(url.username==="sirat_intake"&&(local
  ?origin==="http://localhost:3011"&&url.hostname==="127.0.0.1"&&url.pathname==="/sirat_community_test"
  :origin==="https://sirat-al-mustaqim.vercel.app"&&url.hostname.endsWith(".neon.tech")&&url.searchParams.get("sslmode")==="verify-full"));
 const db=new Pool({connectionString:cs,connectionTimeoutMillis:10000,query_timeout:15000,max:1});
 db.on("error",()=>{process.exitCode=1});
 try{
  const counts={ready:0,unscreened:0,duplicate:0};
  for(const entry of batch){
   if(!retry){counts[await propose(db,entry)]++;continue}
   const lease=randomUUID();
   const {rows:[{id}]}=await db.query("SELECT community.retry_proposal($1,$2) AS id",[entry.evidence,lease]);
   if(!id){counts.duplicate++;continue}
   counts[await screen(db,id,lease,entry.proposal,entry.evidence)?"ready":"unscreened"]++;
  }
  console.log("Private AI proposal intake",counts);
  if(counts.unscreened)process.exitCode=2;
 }finally{await db.end()}
}
main().catch(()=>{console.error("Unable to process the proposal batch. Check its fields, database migration and environment. Existing drafts remain private.");process.exitCode=1});
