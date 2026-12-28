// Operator only. No network destination for backup files, no secrets on argv.
// See docs/adr/0039-community-recovery.md for recovery boundaries.
import {randomBytes} from "node:crypto";
import {lstat,mkdir,open,readFile,link,unlink} from "node:fs/promises";
import {parseEnv} from "node:util";
import {Client} from "pg";
import {fields,tables,seal,unseal} from "./backup-format.mjs";

function requireOK(ok){if(!ok)throw Error("Backup check failed")}
const [action,scope,name,...extra]=process.argv.slice(2);
const keyDir="data/private/community-keys";
const archiveDir="data/private/community-backups";
const keyFile=keyDir+"/"+scope+".key";
const archive=archiveDir+"/"+scope+"-"+name+".sirat";
async function dir(path){
 await mkdir(path,{mode:0o700,recursive:true});
 const meta=await lstat(path);
 requireOK(meta.isDirectory()&&!(meta.mode&0o077));
}
async function privateFile(path){
 const meta=await lstat(path);
 requireOK(meta.isFile()&&!(meta.mode&0o077));
}
async function connect(mode){
 const local=scope==="local";
 const path=mode==="restore"?".env.community.recovery.local":mode==="drill"?".env.community.testdb.local":
   local?".env.community.test.local":".env.community.local";
 const config=parseEnv(await readFile(path,"utf8"));
 const url=new URL(mode==="restore"?config.DATABASE_URL_RECOVERY:mode==="drill"?config.DATABASE_URL_TEST:config.COMMUNITY_DATABASE_URL);
 if(mode==="restore")requireOK(url.hostname==="127.0.0.1"&&url.pathname==="/sirat_community_restore");
 else if(local)requireOK(url.hostname==="127.0.0.1"&&url.pathname==="/sirat_community_test");
 else requireOK(mode==="export"&&url.hostname.endsWith(".neon.tech")&&url.searchParams.get("sslmode")==="verify-full");
 if(mode==="export")requireOK(url.username==="sirat_intake");
 if(mode!=="export")requireOK(!url.search);
 const db=new Client({connectionString:url.href,connectionTimeoutMillis:12000});
 db.on("error",()=>{process.exitCode=1});
 await db.connect();
 return db;
}
async function* rows(db){
 for(const table of tables){
  const columns=fields[table],order=table==="decisions"?"entry":"id";
  await db.query(`DECLARE export_rows NO SCROLL CURSOR FOR
   SELECT row_to_json(r)::text AS raw FROM (SELECT ${columns} FROM community.${table} ORDER BY ${order}) AS r`);
  for(;;){
   const batch=await db.query("FETCH FORWARD 4 FROM export_rows");
   if(!batch.rowCount)break;
   for(const {raw} of batch.rows)yield {table,raw};
  }
  await db.query("CLOSE export_rows");
 }
}
async function snapshot(db,key){
 const tmp=archive+"."+randomBytes(12).toString("hex")+".part";
 await db.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
 await db.query("SET LOCAL TIME ZONE 'UTC'; SET LOCAL bytea_output TO 'hex'");
 const totals=await seal(tmp,key,scope,rows(db));
 await db.query("COMMIT");
 await unseal(tmp,key,scope);
 await link(tmp,archive); // Atomic exclusive publication, no overwrite.
 await unlink(tmp);
 return totals;
}

async function recover(db,key){
 const drill=action==="drill";
 await db.query("BEGIN");
 await db.query("SET LOCAL TIME ZONE 'UTC'; SET LOCAL bytea_output TO 'hex'");
 if(drill){
  for(const table of tables)await db.query(`CREATE TEMP TABLE ${table} (LIKE community.${table} INCLUDING ALL) ON COMMIT DROP`);
  await db.query(`ALTER TABLE pg_temp.submissions ADD FOREIGN KEY(author_id) REFERENCES pg_temp.members(id);
   ALTER TABLE pg_temp.decisions ADD FOREIGN KEY(item) REFERENCES pg_temp.submissions(id),
     ADD FOREIGN KEY(actor) REFERENCES pg_temp.members(id)`);
 }else{
  // Refuse to overwrite or merge into any existing installation.
  requireOK((await db.query("SELECT to_regnamespace('community') IS NULL AS fresh")).rows[0].fresh);
  for(const file of ["schema","owner-review","research"])await db.query(await readFile("scripts/community/"+file+".sql","utf8"));
  await db.query("REVOKE ALL ON SCHEMA community FROM sirat_intake");
  if(scope==="production")await db.query("CREATE UNIQUE INDEX one_active_publisher ON community.members(role) WHERE role='publisher' AND NOT disabled");
 }
 const ns=drill?"pg_temp":"community";
 const totals=await unseal(archive,key,scope,async(table,raw)=>{
  const target=ns+"."+table,lease=table==="submissions";
  const override=table==="decisions"?"OVERRIDING SYSTEM VALUE":"";
  // The current schema provisions a disabled, fixed research identity itself.
  const duplicate=!drill&&table==="members"
    ?" ON CONFLICT (id) DO UPDATE SET created=excluded.created WHERE members.role='research' AND excluded.role='research'":"";
  const result=await db.query(`INSERT INTO ${target} (${fields[table]}${lease?",lease":""}) ${override}
   SELECT ${fields[table]}${lease?",gen_random_uuid()":""}
   FROM json_populate_record(NULL::${target},$1::json)${duplicate}
   RETURNING (to_jsonb(${table}.*)-'lease')=($1::json)::jsonb AS exact`,[raw]);
  requireOK(result.rowCount===1&&result.rows[0].exact===true);
 });
 for(const table of tables)requireOK(Number((await db.query(`SELECT count(*) FROM ${ns}.${table}`)).rows[0].count)===totals[table]);
 const next=(await db.query(`SELECT COALESCE(max(entry),0)+1 AS id FROM ${ns}.decisions`)).rows[0].id;
 requireOK(/^\d+$/.test(next));
 await db.query(`ALTER TABLE ${ns}.decisions ALTER COLUMN entry RESTART WITH ${next}`);
 await db.query(drill?"ROLLBACK":"COMMIT");
 return totals;
}

async function main(){
 requireOK(["export","init","verify","drill","restore"].includes(action)&&!extra.length);
 requireOK(["local","production"].includes(scope)&&!(scope==="production"&&action==="drill"));
 requireOK(action==="init"?name===undefined:/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(name??""));
 await dir(keyDir);
 if(action==="init"){
  const fd=await open(keyFile,"wx",0o600);
  try{await fd.writeFile(randomBytes(32));await fd.sync()}finally{await fd.close()}
  console.log("Created a private recovery key. Keep a separate secure copy.");
  return;
 }
 await privateFile(keyFile);
 const key=await readFile(keyFile);
 try{
  requireOK(key.length===32);
  await dir(archiveDir);
  if(action!=="export")await privateFile(archive);
  if(action==="verify")return console.log("Authenticated archive",await unseal(archive,key,scope));
  if(action==="export")try{await lstat(archive);throw Error("Name already used")}catch(e){if(e.code!=="ENOENT")throw e}
  const db=await connect(action);
  try{
   const totals=action==="export"?await snapshot(db,key):await recover(db,key);
   console.log(action==="export"?"Verified encrypted snapshot":action==="drill"?"Recovery drill rolled back":"Isolated recovery complete",totals);
  }catch(e){await db.query("ROLLBACK").catch(()=>{});throw e}
  finally{await db.end()}
 }finally{key.fill(0)}
}
main().catch(e=>{
 const code=typeof e.code==="string"&&/^[A-Z0-9]{4,16}$/.test(e.code)?e.code:"STOP";
 console.error("Community backup operation failed.",code,"Check paths, permissions, target isolation and the recovery guide.");
 process.exitCode=1;
});
