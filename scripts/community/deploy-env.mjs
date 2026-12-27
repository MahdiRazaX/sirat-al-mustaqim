import {readFile} from "node:fs/promises";
import {spawnSync} from "node:child_process";
const project=JSON.parse(await readFile(".vercel/project.json","utf8"));
if(project.projectId!=="prj_TD1z11kVWEwmtQ7wcf7MC4ftestX"||project.orgId!=="team_Nh8hN83q3yzGcGWZi07ki4jI")throw Error("Wrong project");
process.loadEnvFile(".env.community.local");
const url=new URL(process.env.COMMUNITY_DATABASE_URL);
if(url.username!=="sirat_intake"||!url.hostname.endsWith(".neon.tech")||url.searchParams.get("sslmode")!=="verify-full" ||
 process.env.COMMUNITY_ORIGIN!=="https://sirat-al-mustaqim.vercel.app")throw Error("Not a scoped production connection");
for(const key of ["COMMUNITY_DATABASE_URL","COMMUNITY_PEPPER","COMMUNITY_MODEL","COMMUNITY_ORIGIN"]){
 const input=JSON.stringify({key,value:process.env[key],type:["COMMUNITY_DATABASE_URL","COMMUNITY_PEPPER"].includes(key)?"sensitive":"encrypted",target:["production"]});
 const response=spawnSync("vercel",["api","/v10/projects/"+project.projectId+"/env?upsert=true","--method","POST","--input","-","--scope","mahdi-7611s-projects"],{input,encoding:"utf8",timeout:60000});
 if(response.status!==0||JSON.parse(response.stdout).failed?.length)throw Error("Environment request failed for "+key);
 console.log(key,"configured");
}
