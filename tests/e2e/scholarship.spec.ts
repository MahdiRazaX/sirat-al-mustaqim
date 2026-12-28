import {test,expect,type Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {readFile} from "node:fs/promises";

const root="/scholarship/";
async function visit(page:Page,path:string){
  expect((await page.goto(path,{waitUntil:"load"}))?.status(),path).toBe(200);
  await page.evaluate(()=>document.fonts.ready);
}
test.beforeEach(async({page})=>{
  page.setDefaultTimeout(8500);
  await page.route("**/*",route=>new URL(route.request().url()).hostname==="127.0.0.1"?route.continue():route.abort());
  await visit(page,root);
  test.skip(!await page.locator("[data-brief]").count()&&!process.env.SIRAT_RELEASE_CHECK,"Needs the reading edition");
});

test("all published questions have an independent review brief with two readings and exact correction links",async({page,request})=>{
  test.setTimeout(90000);
  const links=await page.locator("[data-brief]").evaluateAll(elements=>elements.map(e=>e.getAttribute("href")!));
  expect(new Set(links).size).toBe(100);
  await expect(page.locator(".sr-list").first().locator("[data-brief]")).toHaveCount(5);
  for(let i=0;i<links.length;i+=4)await Promise.all(links.slice(i,i+4).map(async path=>{
    const res=await request.get(path);
    expect(res.status(),path).toBe(200);
    const html=await res.text();
    for(const label of ["Sunni reading","Twelver Shia reading","Independent review pending","Suggest a correction"])expect(html.includes(label),path+label).toBe(true);
    expect(/review=[a-f0-9]{64}&amp;cite=/.test(html),path).toBe(true);
    await res.dispose();
  }));
});

test("keyboard search, private worksheet and correction draft, mismatched links withheld",async({page,request})=>{
  test.setTimeout(45000);
  await page.setViewportSize({width:390,height:844});
  const input=page.locator('main input[name="q"]');
  await input.fill("٢:١٢٤");
  await input.press("Enter");
  await expect(page).toHaveURL(/\?q=/);
  const entry=page.locator('[data-brief="imamate"]');
  await entry.focus();await page.keyboard.press("Enter");
  await expect(page.locator(".sr-chain")).toBeVisible();
  const rev=(await page.locator("main code").innerText()).trim();
  const link=page.locator("main a[download]");
  const file=await link.getAttribute("href");
  const [download]=await Promise.all([page.waitForEvent("download"),link.click()]);
  const notes=await readFile(await download.path(),"utf8");
  expect(notes).toContain(rev);
  expect(notes).toContain("Your assessment");
  expect((await request.get(file!.replace(rev,"stale"))).status()).toBe(409);
  await page.locator('main a[href^="/contribute/"]').first().click();
  await expect(page.locator("#draft-study")).toHaveValue("imamate");
  await expect(page.locator("#draft-title")).not.toHaveValue("");
  await expect(page.locator("#draft-author")).toHaveValue("");
  await expect(page.locator("#draft-claim")).toHaveValue("");
  await expect(page.locator("main input[type=checkbox]:checked")).toHaveCount(0);
  await page.locator("#draft-author").fill("Test author");
  await page.locator("#draft-claim").fill("Local test of attribution");
  await page.locator("#draft-objection").fill("Check the printed edition");
  const [copy]=await Promise.all([page.waitForEvent("download"),page.locator("main .draft-buttons button[type=submit]").click()]);
  expect(await readFile(await copy.path(),"utf8")).toContain(rev);
  await visit(page,page.url().replace(rev,"wrong"));
  await expect(page.locator("#draft-claim")).toHaveCount(0);
  await expect(page.locator("main h1")).toContainText("Check the current citation");
  await visit(page,root+"imamate/?rev=stale");
  await expect(page.locator("main h1")).toHaveText("Revision unavailable");
  await expect(page.locator("main a[download]")).toHaveCount(0);
});

for(const width of [320,390,768,1440])test("reading, comparison, review and correction at "+width,async({page})=>{
  test.setTimeout(90000);
  await visit(page,root+"imamate/");
  const correct=await page.locator('main a[href^="/contribute/"]').first().getAttribute("href");
  await page.setViewportSize({width,height:width===320?700:width===390?844:900});
  for(const path of ["/","/quran/1/","/research/","/research/?view=compare&study=imamate",root,root+"imamate/",correct!]){
    await visit(page,path);
    const size=await page.evaluate(()=>{
      const visible=Array.from(document.querySelectorAll("main a,main button,main select,main input,main summary")).filter(e=>e.getClientRects().length&&e.checkVisibility({contentVisibilityAuto:true}));
      const small=visible.filter(e=>e.getBoundingClientRect().height<44||e.getBoundingClientRect().width<44);
      const screens=Math.round(document.documentElement.scrollHeight/innerHeight*10)/10;
      const nav=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      return {screens,controls:visible.length,under44:small.length,first:small[0]?.textContent?.trim().slice(0,24),overflow:document.documentElement.scrollWidth-innerWidth,htmlKB:Math.round(nav.decodedBodySize/1024)};
    });
    const name=path.split("?study=")[0];
    if(path.startsWith("/contribute/")||path.startsWith("/research/?view=compare")){
      const target=page.locator('main a[href^="/scholarship/imamate/"]').first();
      expect((await target.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }
    if(width===390||width===1440||size.overflow>1)console.log("VIEW",width,name,JSON.stringify(size));
    if(path.startsWith(root))expect.soft(size.overflow,path).toBeLessThanOrEqual(1);
    if((width===390||width===1440)&&path.startsWith(root)){
      // Run axe on the five visible priority entries, without scanning the 95 collapsed links.
      if(path===root)await visit(page,root+"?status=Open");
      const result=await new AxeBuilder({page}).setLegacyMode(true).include(".sr-desk").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      console.log("AXE",width,path===root?root+"?status=Open":name,result.violations.map(v=>[v.id,v.impact,v.nodes.length]));
      expect.soft(result.violations.filter(v=>["critical","serious"].includes(v.impact??"")).map(v=>v.id)).toEqual([]);
    }
  }
});
