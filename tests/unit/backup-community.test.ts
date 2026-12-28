import {test} from "node:test";
import assert from "node:assert/strict";
import {randomBytes} from "node:crypto";
import {mkdtemp,readFile,rm,stat,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {spawnSync} from "node:child_process";
// @ts-expect-error The standalone operator module is JavaScript.
import {fields,seal,tables,unseal} from "../../scripts/community/backup-format.mjs";

const privateText="Local-only synthetic evidence · اختبار";
const entries=Object.entries(fields as Record<string,string>).map(([table,columns])=>{
 const data:Record<string,unknown>=Object.fromEntries(columns.split(",").map(k=>[k,null]));
 if(table==="members")data.key_data="\\xdeadbeef";
 if(table==="submissions"){
  data.attachment="\\x"+"ee".repeat(150000);
  data.doc={title:privateText,excerpt:"A test with\nmultiple lines."};
 }
 const raw=JSON.stringify(data).replace('"entry":null','"entry":9223372036854775701');
 return {table,raw};
});

test("the community backup projection excludes sessions, invitations, challenges, leases and secrets",()=>{
 assert.deepEqual(tables,["members","submissions","decisions"]);
 assert.equal(fields.members,"id,role,credential,key_data,counter,created,disabled");
 assert.equal(fields.submissions,"id,author_id,request_id,doc,mime,attachment,evidence,digest,method,rights,created,changed,ai_state,finding,status,reason,published");
 assert.equal(fields.decisions,"entry,item,actor,role,digest,method,evidence,action,reason,created");
});

test("an encrypted round trip preserves multilingual JSON, binary evidence and exact integer text",async t=>{
 const root=await mkdtemp(join(tmpdir(),"sirat-synthetic-"));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const path=join(root,"archive"),second=join(root,"second"),key=randomBytes(32);
 const totals=await seal(path,key,"local",entries);
 assert.deepEqual(totals,{members:1,submissions:1,decisions:1});
 assert.equal((await stat(path)).mode&0o077,0);
 assert.ok(!(await readFile(path)).includes(privateText));
 const rows:{table:string;raw:string}[]=[];
 assert.deepEqual(await unseal(path,key,"local",async(table:string,raw:string)=>{rows.push({table,raw})}),totals);
 assert.deepEqual(rows,entries);
 await seal(second,key,"local",entries);
 assert.ok(!(await readFile(path)).equals(await readFile(second)));
 await assert.rejects(seal(path,key,"local",entries));
 await assert.rejects(seal(join(root,"invalid"),key,"local",[{table:"members",raw:'{"token":"unexpected"}'}]));
});

test("wrong key, changed context, modified ciphertext and truncated archives fail before exposing any record",async t=>{
 const root=await mkdtemp(join(tmpdir(),"sirat-synthetic-"));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const path=join(root,"archive"),key=randomBytes(32);
 await seal(path,key,"local",entries);
 let records=0;
 const onRow=async()=>{records++};
 await assert.rejects(unseal(path,randomBytes(32),"local",onRow));
 await assert.rejects(unseal(path,key,"production",onRow));
 const bytes=await readFile(path);
 const changed=Buffer.from(bytes);changed[128]^=1;
 for(const data of [changed,bytes.subarray(0,bytes.length-6),bytes.subarray(0,16)]){
  await writeFile(path,data);
  await assert.rejects(unseal(path,key,"local",onRow));
 }
 assert.equal(records,0);
});

test("the operator CLI protects keys, refuses path traversal and verifies an isolated archive offline",async t=>{
 const cwd=await mkdtemp(join(tmpdir(),"sirat-cli-synthetic-"));
 t.after(()=>rm(cwd,{recursive:true,force:true}));
 const script=resolve("scripts/community/backup.mjs");
 const run=(...args:string[])=>spawnSync(process.execPath,[script,...args],{cwd,env:{},encoding:"utf8"});
 assert.equal(run("init","local").status,0);
 const keyfile=join(cwd,"data/private/community-keys/local.key");
 const key=await readFile(keyfile);
 assert.equal(key.length,32);
 assert.equal((await stat(keyfile)).mode&0o077,0);
 assert.notEqual(run("init","local").status,0);
 assert.deepEqual(await readFile(keyfile),key);
 assert.notEqual(run("verify","local","../outside").status,0);
 assert.notEqual(run("drill","production","test").status,0);
 // The first verification has no file yet. It prepares an owner-only directory.
 assert.notEqual(run("verify","local","test").status,0);
 const file=join(cwd,"data/private/community-backups/local-test.sirat");
 await seal(file,key,"local",entries);
 const result=run("verify","local","test");
 assert.equal(result.status,0);
 assert.match(result.stdout,/Authenticated archive/);
 assert.ok(!result.stdout.includes(privateText));
});
