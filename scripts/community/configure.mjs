// Operator-only bootstrap. Do not include these scripts or any local files in the deployment.
import {Client} from "pg";
import {randomBytes,createHash} from "node:crypto";
import {mkdir,readFile,writeFile} from "node:fs/promises";
import {existsSync} from "node:fs";

const local=process.argv[2]==="local";
if(!local && process.argv[2]!=="production")throw Error("Specify local or production.");
process.loadEnvFile(local?".env.community.testdb.local":".env.community.bootstrap.local");
const admin=new URL(local?process.env.DATABASE_URL_TEST:process.env.INTAKE_DATABASE_URL_UNPOOLED);
if(local ? admin.hostname!=="127.0.0.1"||admin.pathname!=="/sirat_community_test" : !admin.hostname.endsWith(".neon.tech"))throw Error("Unexpected database.");
if(!local)admin.searchParams.set("sslmode","verify-full");
const path=local?".env.community.test.local":".env.community.local";
const origin=local?"http://localhost:3011":"https://sirat-al-mustaqim.vercel.app";
const db=new Client({connectionString:admin.href,connectionTimeoutMillis:15000});
const token=()=>randomBytes(32).toString("base64url");
const roles=["publisher"];
const invite=process.argv[3];
try{
 await db.connect();
 await db.query("BEGIN");
 if(invite==="migrate"){
   await db.query(await readFile("scripts/community/owner-review.sql","utf8"));
 }else if(!invite){
   if(existsSync(path))throw Error("Configuration already exists.");
   const password=token();
   const cmd=await db.query("SELECT format('CREATE ROLE sirat_intake LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT PASSWORD %L',$1::text) AS cmd",[password]);
   await db.query(cmd.rows[0].cmd);
   await db.query(await readFile("scripts/community/schema.sql","utf8"));
   await db.query(await readFile("scripts/community/owner-review.sql","utf8"));
   const url=new URL(local?admin.href:process.env.INTAKE_DATABASE_URL);
   if(!local){
    if(!url.hostname.endsWith(".neon.tech")||url.hostname.replace("-pooler.","." )!==admin.hostname)throw Error("Incorrect endpoint.");
    url.searchParams.set("sslmode","verify-full");
   }
   url.username="sirat_intake";url.password=password;
   await writeFile(path,"COMMUNITY_DATABASE_URL="+url.href+"\nCOMMUNITY_ORIGIN="+origin+"\nCOMMUNITY_MODEL=openai/gpt-5-nano\nCOMMUNITY_PEPPER="+token()+"\n",{flag:"wx",mode:0o600});
 }else{
   const wanted=invite==="all"?roles:[invite];
   const lines=[];
   await mkdir("data/private/community",{recursive:true,mode:0o700});
   const batch=Date.now();
   for(const role of wanted){
     if(!roles.includes(role))throw Error("Unknown role");
     const key=token();
     const {rows}=await db.query("INSERT INTO community.invitations (digest,role,expires) VALUES ($1,$2,now()+interval '7 days') RETURNING expires",[createHash('sha256').update(key).digest("hex"),role]);
     if(local)lines.push("SIRAT_TEST_"+role.toUpperCase()+"="+key);
     else{
       const name="data/private/community/"+role+"-"+batch+".txt";
       await writeFile(name,["Ṣirāṭ al-Mustaqīm · "+role,"Private single-use invitation · expires "+rows[0].expires.toISOString(),"Only for the assigned "+role+". Never review your own contribution. Never share passkeys.","Open "+origin+"/review/ on your own device. Choose Accept a publisher invitation and register your passkey with this code.",key,""].join("\n"),{mode:0o600,flag:"wx"});
       console.log(name);
     }
   }
   if(local)await writeFile(".env.community.invites.local",lines.join("\n")+"\n",{mode:0o600});
 }
 if(!invite||invite==="migrate")await db.query(await readFile("scripts/community/research.sql","utf8"));
 if(!local&&(!invite||invite==="migrate"))await db.query("CREATE UNIQUE INDEX IF NOT EXISTS one_active_publisher ON community.members(role) WHERE role='publisher' AND NOT disabled");
 await db.query("COMMIT");
 console.log(local?"Local test database ready":"Production setup complete");
}catch(e){await db.query("ROLLBACK").catch(()=>{});console.error("Configuration failed",e.code??e.message,e.routine??"",e.position??"");process.exitCode=1}
finally{await db.end()}
