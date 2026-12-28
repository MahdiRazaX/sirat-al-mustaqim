// Run from the repository root with node --import tsx scripts/report-register.mjs
import {readFile,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {validUpdates} from "../apps/web/lib/research-updates.ts";
import {register} from "../apps/web/lib/build-register.ts";
const read=async name=>JSON.parse(await readFile("research/editions/"+name+".json","utf8"));
const catalogue=await read("catalogue");
const changes=validUpdates(await read("updates"),catalogue);
const editions=catalogue.map(e=>{
  const u=changes.find(x=>x.id===e.id);
  return u?{...e,issued:u.issued,analysis:{...e.analysis,...u.analysis},
    digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")}:e;
});
const studies=editions.map(e=>{
  const [surah,ayah]=e.verse.split(":").map(Number);
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,method:e.method,review:"pending",
    references:e.citations.map(c=>({...c,question:c.work}))};
});
const rows=register({studies,editions});
await writeFile("apps/web/lib/report-register.json",JSON.stringify(rows,null,2)+"\n");
console.log(rows.length+" report locations");
