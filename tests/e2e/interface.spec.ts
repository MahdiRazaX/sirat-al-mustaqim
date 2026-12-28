import {test,expect} from "@playwright/test";
import {mkdirSync,writeFileSync} from "node:fs";

const routes={
  home:"/",chapter:"/quran/1/",quran:"/quran/",verse:"/quran/?ref=2:255",search:"/search/?q=slumber",
  study:"/mizan/imamate/",debates:"/mizan/",findings:"/mizan/review/",word:"/dalalah/mubahilah/",
  words:"/dalalah/",archive:"/turath/",books:"/turath/books/",hadith:"/turath/hadith/",library:"/turath/library/",
  dossier:"/turath/dossiers/imamate/",chains:"/turath/chains/",reports:"/turath/reports/",stories:"/turath/stories/karbala/",
  history:"/timeline/",person:"/people/husayn/",research:"/research/",comparison:"/research/?view=compare&study=imamate",
  empty:"/research/?q=unmatched123456",saved:"/research/?view=path",index:"/explore/",
  review:"/scholarship/",brief:"/scholarship/imamate/",correction:"/contribute/",
  stale:"/scholarship/imamate/?rev=old",method:"/methodology/",about:"/about/",license:"/licenses/"
};
const samples=["home","chapter","debates","study","archive","research","comparison","dossier"];
test.beforeEach(async({page})=>{
  page.setDefaultTimeout(12000);
  await page.route("**/*",route=>{
    const request=route.request();
    if(new URL(request.url()).hostname!=="127.0.0.1"||request.headers()["next-router-prefetch"])return route.abort();
    return route.continue();
  });
});
for(const width of [390,1440])test("public screens at "+width,async({page})=>{
  test.setTimeout(145000);
  await page.setViewportSize({width,height:width===390?844:900});
  for(const [name,path] of Object.entries(routes)){
    const status=(await page.goto(path,{waitUntil:"load"}))?.status();
    await page.evaluate(()=>document.fonts.ready);
    const row=await page.evaluate(()=>{
      const main=document.querySelector("main");
      const all=Array.from(document.querySelectorAll<HTMLElement>("main a, main button, main summary, main input, main select"))
        .filter(t=>t.checkVisibility({contentVisibilityAuto:true})&&t.getClientRects().length);
      const tiny=all.filter(t=>Math.min(t.offsetWidth,t.offsetHeight)<44&&!t.closest("p,small,li[role=option]"));
      const over=document.documentElement.scrollWidth-innerWidth;
      const h=main?.querySelector("h1")?.getBoundingClientRect();
      const label=(t:HTMLElement)=>t.className||t.getAttribute("aria-label")||t.innerText?.trim().slice(0,20);
      const outside=over>1?Array.from(document.querySelectorAll<HTMLElement>("main *")).filter(t=>t.getBoundingClientRect().right>innerWidth+2).slice(0,4).map(label):[];
      return {over,height:Math.round(document.documentElement.scrollHeight/innerHeight*10)/10,heading:h&&Math.round(h.y),small:tiny.length,example:tiny[0]?label(tiny[0]):"",outside};
    });
    console.log("SCREEN",width,name,status,JSON.stringify(row));
    if(process.env.SIRAT_VISUAL_SAMPLE==="1"&&process.env.VERCEL_ENV==="preview"&&samples.includes(name)){
      // Only the top of selected public pages in a fresh, unsigned browser. No private forms or user data.
      const dir="apps/web/public/reading-samples";
      mkdirSync(dir,{recursive:true});
      const shot=await page.screenshot({type:"jpeg",quality:70,animations:"disabled"});
      writeFileSync(dir+"/"+name+"-"+width+".txt",shot.toString("base64"));
    }
    expect.soft(status,path).toBe(200);
  }
});
