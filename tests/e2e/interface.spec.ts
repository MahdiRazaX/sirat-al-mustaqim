import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {mkdirSync,writeFileSync} from "node:fs";

const routes={
  home:"/",chapter:"/quran/1/",quran:"/quran/",verse:"/quran/?ref=2:255",search:"/search/?q=slumber",
  study:"/mizan/imamate/",debates:"/mizan/",findings:"/mizan/review/",word:"/dalalah/mubahilah/",
  words:"/dalalah/",archive:"/turath/",books:"/turath/books/",hadith:"/turath/hadith/",library:"/turath/library/",
  dossier:"/turath/dossiers/imamate/",chains:"/turath/chains/",reports:"/turath/reports/",stories:"/turath/stories/karbala/",
  history:"/timeline/",person:"/people/husayn/",research:"/research/",comparison:"/research/?view=compare&study=imamate",
  empty:"/research/?q=unmatched123456",saved:"/research/?view=path",index:"/explore/",
  review:"/scholarship/",brief:"/scholarship/imamate/",correction:"/contribute/",
  wordsCompare:"/dalalah/compare/",originals:"/mizan/verdicts/",storyIndex:"/turath/stories/",duas:"/turath/duas/",visits:"/turath/ziyarat/",
  context:"/explore/light/",dossiers:"/turath/dossiers/",readings:"/turath/readings/",chronology:"/turath/history/",
  witnesses:"/turath/witnesses/",record:"/turath/reports/muslim-2404d/",event:"/research/?view=explore&event=event-9",
  contributorGate:"/review/",stale:"/scholarship/imamate/?rev=old",method:"/methodology/",about:"/about/",license:"/licenses/"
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
    if(["archive","debates"].includes(name))await page.locator("#directory").waitFor();
    if(name==="verse")await page.locator("#verse-2-255").waitFor();
    await page.evaluate(()=>document.fonts.ready);
    if(["home","chapter","comparison","research","reports","study"].includes(name)){
      const results=await new AxeBuilder({page}).setLegacyMode(true).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      console.log("AUDIT",width,name,JSON.stringify(results.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target[0]])));
      expect.soft(results.violations.map(v=>v.id),name+" at "+width).toEqual([]);
    }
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
    expect.soft(row.over,path).toBeLessThanOrEqual(1);
  }
});

test("study selector, both readings, local citations and keyboard return",async({page})=>{
  test.setTimeout(90000);
  for(const [width,height] of [[320,700],[360,800],[390,844],[430,870],[844,390],[768,1024],[1024,768],[1280,800],[1440,900],[1920,1080]]){
    await page.setViewportSize({width,height});
    await page.goto("/research/?view=compare&study=imamate");
    const search=page.locator(".rp-picker input[type=search]");
    const bar=page.locator(".rp-mast button");
    if(width<=680){
      await expect(search).toBeHidden();
      await page.getByRole("button",{name:"Change study"}).click();
      await expect(search).toBeVisible();
    }
    expect((await search.boundingBox())!.width,String(width)).toBeGreaterThan(143);
    expect((await bar.boundingBox())!.height).toBeLessThan(55);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
    if(width===390){
      await page.locator(".rc-switch button").nth(1).click();
      await expect(page.locator(".rp-pair section:visible")).toHaveCount(1);
      await page.locator(".rc-switch button").nth(0).click();
      await expect(page.locator(".rp-pair section:visible")).toHaveCount(2);
    }
    if(width<=680)await page.getByRole("button",{name:"Close study selector"}).click();
    const trigger=page.getByRole("button",{name:/^\d+ sources? · Sunni$/});
    await trigger.focus();await page.keyboard.press("Enter");
    const area=width<=920?page.locator("dialog[open]"):page.locator(".rc-records");
    await expect(area.locator("li a").first()).toBeVisible();
    await area.getByRole("button",{name:"Twelver Shia",exact:true}).click();
    await expect(area.locator("li a").first()).toBeVisible();
    if(width<=920)await page.keyboard.press("Escape");
    else await area.getByRole("button",{name:"Back to evidence map"}).click();
    await expect(trigger).toBeFocused();
  }
});
test("report pagination keeps filters, mobile Quran controls preserve the Arabic",async({page})=>{
  test.setTimeout(50000);
  await page.setViewportSize({width:390,height:844});
  await page.goto("/turath/reports/?tradition=Sunni");
  await expect(page.locator(".report-library .rr-list a")).toHaveCount(12);
  const first=await page.locator(".rr-list a").first().getAttribute("href");
  await page.locator(".report-pages a[rel=next]").last().click();
  await expect(page).toHaveURL(/tradition=Sunni&page=2#reports-found/);
  await expect(page.locator(".rr-list a").first()).not.toHaveAttribute("href",first!);
  await page.locator(".report-pages a[rel=prev]").first().click();
  await expect(page.locator(".rr-list a").first()).toHaveAttribute("href",first!);
  await page.goto("/quran/1/");
  const text=page.locator(".quran-source-arabic").first();
  const original=await text.textContent();
  const size=await text.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  await page.getByRole("button",{name:"Large text",exact:true}).click();
  expect(await text.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThan(size);
  await page.getByRole("button",{name:"Reading mode",exact:true}).click();
  await page.getByRole("button",{name:"English",exact:true}).click();
  await expect(page.locator(".quran-source-english")).toHaveCount(0);
  expect(await text.textContent()).toEqual(original);
  await expect(page.locator(".quran-source-arabic")).toHaveCount(7);
  await expect(page.locator(".phone-links")).toBeVisible();
  await expect(page.locator(".phone-links a")).toHaveText(["Home","Quran","Mizan","Turath","Research"]);
  await page.locator(".phone-links a").last().click();
  await expect(page).toHaveURL(/\/research\/$/);
  await page.locator(".sirat-menu").click();
  await page.locator("#mobile-navigation").getByRole("link",{name:"My path & bookmarks",exact:true}).click();
  await expect(page).toHaveURL(/\/research\/\?view=path$/);
  await expect(page.locator(".rp-personal")).toBeVisible();
});
test("wide menu, short landscape and mobile focus",async({page})=>{
  test.setTimeout(45000);
  for(const [width,height] of [[320,680],[390,844],[667,375],[768,900],[1024,768],[1440,900]]){
    await page.setViewportSize({width,height});
    await page.goto("/");
    const toggle=page.locator(".sirat-menu");
    await toggle.click();
    await expect(page.locator("#mobile-navigation")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
    await page.keyboard.press("Escape");
    await expect(toggle).toBeFocused();
    await expect(page.locator("#mobile-navigation")).toBeHidden();
    await expect(page.getByRole("heading",{name:"Browse the encyclopedia"})).toBeVisible();
    const doors=page.locator(".home-doors a");
    await expect(doors).toHaveCount(4);
    for(const section of ["quran","mizan","turath","research"]){
      await expect(page.locator('.home-doors a[href="/'+section+'/"] > span:nth-child(2)')).toBeVisible();
    }
    const rail=page.locator(".collection-rail");
    if(width>=1024){
      await expect(rail).toBeVisible();
      await expect(rail.locator('a[href="/research/?view=path"]')).toBeVisible();
    }else await expect(rail).toBeHidden();
    await page.locator("#encyclopedia-query").focus();
    await expect(page.locator(".phone-links")).toBeHidden();
  }
});

test("long debate shortcuts and named steps return to a specific reading",async({page})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width:390,height:844});
  await page.goto("/mizan/imamate/");
  const jumps=page.locator(".desk-jump");
  await expect(jumps.locator("a")).toHaveText(["Question","Evidence","Finding","Compare"]);
  await expect(jumps.locator('[aria-current="location"]')).toHaveText("Evidence");
  const rows=await jumps.locator("a").evaluateAll(items=>items.map(b=>b.offsetTop));
  expect(new Set(rows).size).toEqual(1);
  const material=page.getByRole("combobox",{name:"Study material"});
  await expect(material).toBeVisible();
  expect((await material.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.locator(".desk-filter").getByRole("link",{name:/^All sources/}).click();
  await expect(page.locator("#imamate-sources")).toBeInViewport();
  for(const [label,id] of [["Finding","imamate-matrix"],["Question","imamate"],["Evidence","imamate-reading"]]){
    await jumps.getByText(label,{exact:true}).click();
    await expect(jumps.locator('[aria-current="location"]')).toHaveText(label);
    await expect(page.locator("#"+id)).toBeInViewport();
  }
  await material.selectOption("Quran");
  await expect(page).toHaveURL(/\/mizan\/imamate\/\?pane=quran#imamate-reading$/);
  await jumps.getByText("Compare",{exact:true}).click();
  await expect(page).toHaveURL(/\/research\/\?view=compare&study=imamate$/);
  await page.goBack();
  await expect(material).toHaveValue("Quran");
  await expect(page.locator("#desk-reading h2").first()).toContainText("Quran");
  await page.goto("/research/?path=karbala&step=1");
  await page.locator(".guided-outline summary").click();
  await page.locator(".guided-outline a").nth(2).click();
  await expect(page.locator(".rp-reading h2")).toContainText("Who controlled the water?");
  await expect(page.locator(".guided-outline a").nth(2)).not.toBeVisible();
});

test("a devotion index link opens the requested titles and both language choices",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/turath/duas/");
  await page.locator(".tc-jumps a[href^='#list-']").first().click();
  const item=page.locator("details.tc-group[open] .tc-index").first();
  await expect(item).toBeVisible();
  await expect(item.locator("li").first().locator('a[href^="https://thaqalayn.com/"]')).toHaveCount(2);
});
