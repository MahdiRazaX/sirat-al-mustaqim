import {readFile,mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import pg from "pg";
import {draftHash, versionDraft} from "../apps/web/lib/draft-version.ts";

const base = new URL(process.argv[2]);
if (!/^https:\/\/sirat-al-mustaqim-[a-z0-9]+-mahdi-7611s-projects\.vercel\.app\/$/.test(base.href))
  throw new Error("Supply a protected Sirat preview URL.");
const url = new URL(process.env.SIRAT_DATABASE_URL);
if (url.username!=="sirat_api") throw new Error("Use the preview reader role.");
if (url.hostname.endsWith(".neon.tech")) url.searchParams.set("sslmode","verify-full");
const db = new pg.Client({connectionString:url.href});
const esc = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function link(url,label) {
  if (new URL(url).protocol!=="https:") throw new Error("Invalid source URL.");
  return '<a href="'+esc(url)+'">'+esc(label)+'</a>';
}
function section(name,text) {
  return '<h3>'+esc(name)+'</h3><p>'+esc(text)+'</p>';
}
const files=["docs/MIZAN-METHODOLOGY.md","docs/EDITORIAL-GOVERNANCE.md","research/SOURCE-REGISTER.csv","research/LICENSE-REGISTER.csv"];
const inputs={};
for(const file of files) inputs[file]=createHash("sha256").update(await readFile(file)).digest("hex");
try {
  await db.connect();
  const {rows:[data]}=await db.query("SELECT sirat_sources.verse_study_preview(NULL,NULL,NULL) AS studies, sirat_sources.heritage_preview() AS heritage");
  const records=[...data.studies,...data.heritage].map(versionDraft);
  if(!records.length) throw new Error();
  const snapshot=draftHash({inputs,records});
  const out="data/private/reviews/"+snapshot;
  await mkdir(out,{recursive:true,mode:0o700});
  let html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>Ṣirāṭ al-Mustaqīm · Review packet</title><style>body{max-width:68ch;margin:auto;padding:2rem;background:#faf6ed;color:#202921;font:19px/1.55 "Times New Roman",serif}a,h1,h2,h3{color:#064D32}code{overflow-wrap:anywhere;font-size:.8em}article{border-top:1px solid;padding-block:2em}h2,h3{break-after:avoid}@media print{article{break-before:page}}</style><body id="top"><h1>Ṣirāṭ al-Mustaqīm</h1><p lang="ar" dir="rtl">الصراط المستقيم</p><small>Guide us to the Straight Path. · Al-Fātiḥah · 1:6</small><h2>Private review packet</h2><p>Working notes for optional human review. AI editions are published separately. No institutional finding or approval. Check the current version before reviewing. External editions are linked and can change independently.</p><code>'+snapshot+'</code><p>Check the wording, source locator, permissions, shared routes and contrary evidence. Record corrections and dissent separately. A separately human-endorsed directional Mizan finding requires a ratified method, two independent qualified human reviewers and a separate human publisher.</p><ol>';
  for(const r of records) html+='<li><a href="#'+esc(r.references?r.id:"heritage-"+r.id)+'">'+esc(r.title)+'</a></li>';
  html+='</ol>';
  for(const r of records){
    const study=Array.isArray(r.references);
    if(!/^[a-z0-9-]+$/.test(r.id)) throw new Error();
    const id=study?r.id:"heritage-"+r.id;
    const check=pillar=>link(base.origin+"/"+pillar+"/#review~"+id+"~"+r.draftHash,"Check "+pillar+" version");
    html+='<article id="'+id+'"><p>Pending review · '+(study?check("mizan")+" · ":"")+check("turath")+'</p><h2>'+esc(r.title)+'</h2><code>'+r.draftHash+'</code>';
    if(study){
      const d=r.guide.dossier;
      html+=section("Proposition",d.proposition)+section("Scope",r.scope)+section("Working method",r.method)
        +link(base.origin+"/quran/?surah="+r.surah+"&ayah="+r.ayah,"Quran "+r.surah+":"+r.ayah)
        +section("Objection",d.objection)+section("What would clarify it?",d.test)+section("Dependency",d.dependence)
        +section("Chronology",d.chronology);
      for(const entry of [...r.guide.compare,...r.guide.transmission]){
        html+=section(entry.heading,entry.body)+entry.sources.map(source=>{
          if(!r.references.some(ref=>ref.id===source))throw new Error();
          return '<a href="#'+esc(id+"--"+source)+'">'+esc(source)+'</a>';
        }).join(" · ");
      }
      for(const ref of r.references){
        const w=d.witnesses.find(x=>x.id===ref.id);
        html+='<h3 id="'+esc(id+"--"+ref.id)+'">'+link(ref.url,ref.work)+'</h3><p>'+esc(ref.edition+" · "+ref.locator+" · "+ref.checked)+'</p><p>'+esc(ref.note??ref.question)+'</p><p>'+esc(w.relation+" · "+w.reason)+'</p><p>'+esc(w.assessment??"No attributed assessment recorded here.")+'</p>';
        const t=ref.transmission;
        if(t) html+=section("Draft transmission · "+t.checked,[...t.routes.map(route=>route.join(" → ")),t.note].join("\n"));
      }
    }else html+=section(r.collection,r.narrative)+section("Limits",r.limits)+link(r.url,r.edition)+" · "+esc(r.locator+" · "+r.checked);
    html+='<p><a href="#top">Return to index</a></p></article>';
  }
  const options={mode:0o600,flag:"wx"};
  const packet=out+"/"+base.hostname.split(".")[0];
  await writeFile(packet+".json",JSON.stringify({snapshot,inputs,records},null,2),options);
  await writeFile(packet+".html",html+"</body></html>",options);
  console.log({packet,records:records.length});
} catch (error) {console.error("Review export failed",error.code??error.name);process.exitCode=1;}
finally {await db.end();}
