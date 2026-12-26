import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import reviews from "../../apps/web/lib/comparisons.json";
import { validUpdates } from "../../apps/web/lib/research-updates";

const changes = validUpdates(updates,catalogue);
const editions = catalogue.map(row=>{
  const u = changes.find(item=>item.id===row.id);
  return u ? {...row,issued:u.issued,analysis:{...row.analysis,...u.analysis},
    digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")} : row;
});
const studies = editions.map(e=>{
  const [surah,ayah] = e.verse.split(":").map(Number);
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,review:"pending",method:e.method,
    references:e.citations.map(r=>({...r,question:r.work}))};
});

test.use({viewport:{width:320,height:760},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
test("the 16 verdicts, two readings and three tests are accessible from the phone directory", async ({page})=>{
  test.setTimeout(75000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/verdicts/");
  await expect(page.locator(".study-directory li")).toHaveCount(16);
  const problems:string[]=[];
  page.on("pageerror",e=>problems.push(e.message));
  const verify=async()=>{
    const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect(a.violations).toEqual([]);
  };
  await verify();
  await page.locator(".directory-search input").fill("Ghadir");
  await page.locator(".study-directory li h3 a").first().tap();
  await expect(page.locator(".verdict")).toBeVisible();
  for (const item of reviews) {
    await page.goto("/mizan/"+item.id+"/");
    const edition=editions.find(e=>e.id===item.id)!;
    if(edition.digest!==item.digest) {
      await expect(page.getByText(/Verdict pending for this edition/)).toBeVisible();
      await expect(page.locator(".outcome")).toHaveCount(0);
      continue;
    }
    await expect(page.locator(".outcome dd")).toHaveText([item.winner,item.loser]);
    await expect(page.locator(".verdict .position-note")).toHaveText(item.alignment);
    await expect(page.locator(".two-readings section")).toHaveCount(2);
    await expect(page.locator(".comparison-panel h3")).toHaveCount(3);
    await expect(page.locator(".proof-list li")).toHaveCount(item.refs.length+1);
    await expect(page.locator(".comparison-links a")).toHaveCount(item.links.length);
    await expect(page.locator(".verdict")).toContainText(edition.analysis.challenge);
    await expect(page.locator(".verdict")).toContainText(edition.analysis.test);
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),item.id).toBeLessThanOrEqual(1);
    if(item.id==="succession")await verify();
  }
  await page.getByRole("link",{name:"All 16 verdicts",exact:true}).tap();
  await expect(page.locator(".study-directory li")).toHaveCount(16);
  expect(problems).toEqual([]);
});

test("a revised study loses the former verdict until reviewed",async({page})=>{
  const changed=editions.map(e=>e.id==="thaqalayn"?{...e,digest:"b".repeat(64)}:e);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions:changed,heritage:[]}}));
  await page.goto("/mizan/thaqalayn/");
  await expect(page.getByText(/Verdict pending for this edition/)).toBeVisible();
  await expect(page.locator(".outcome,.comparison-panel")).toHaveCount(0);
});
