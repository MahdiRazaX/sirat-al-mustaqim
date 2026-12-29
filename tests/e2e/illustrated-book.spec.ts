import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {book,chapterPath} from "../../apps/web/lib/book";

for(const width of [320,390,768,1440])test("book reading, evidence and discovery at "+width,async({page})=>{
 test.setTimeout(120000);
 const errors:string[]=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.setViewportSize({width,height:875});
 const fit=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth),page.url()).toBeLessThanOrEqual(width);
 const audit=async()=>{
  if(width!==390&&width!==1440)return;
  const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
  expect(a.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
 };
 await page.goto("/");
 await page.locator('.encyclopedia-search a[href="/book/"]').click();
 await expect(page.locator(".fb-toc li")).toHaveCount(31);
 await page.locator(".fb-themes summary").click();
 await expect(page.locator(".fb-themes a")).toHaveCount(13);
 await fit();await audit();
 await page.locator(".fb-start").click();
 await expect(page.locator(".fb-left h1")).toContainText("The shirt");
 await fit();await audit();
 const btn=page.locator(".fb-bar .bookmark-button");
 await btn.click();
 await expect(btn).toHaveAttribute("aria-pressed","true");
 await page.reload();
 await expect(btn).toHaveAttribute("aria-pressed","true");
 const bigger=page.getByLabel("Larger type",{exact:true});
 await bigger.click();await bigger.click();
 await expect(bigger).toBeDisabled();await fit();
 const verses=page.locator('#passages .prophet-verses').first();
 await verses.locator("summary").click();
 await expect(verses.locator('a[href="/quran/12/93/"]')).toBeVisible();
 await page.locator(".fb-turn a").last().click();
 await expect(page.locator(".fb-left h1")).toContainText("road");
 await page.locator('.fb-first').click();
 await expect(page).toHaveURL(/quran\/28\/21\//);
 await page.locator("header .collection-return").click();
 await expect(page.locator(".fb-left h1")).toContainText("road");
 await page.goto("/book/stories/");
 await expect(page.locator(".fb-survey li")).toHaveCount(45);
 await page.locator(".fb-filters input").fill("١٢:٩٣");
 await expect(page.locator(".fb-survey li")).toHaveCount(1);
 await fit();await audit();
 await page.locator(".fb-filters select").selectOption("open");
 await expect(page.locator(".fb-survey li")).toHaveCount(0);
 await page.locator(".fb-filters button").click();
 await expect(page.locator(".fb-survey li")).toHaveCount(45);
 await page.goto("/timeline/household/jawad/");
 await expect(page.locator('.fb-related a[href="/book/jawad-and-the-child/"]')).toBeVisible();
 expect(errors).toEqual([]);
});

test("every chapter and its individual illustration renders at narrow and wide widths",async({page})=>{
 test.setTimeout(170000);
 for(const c of book){
  const res=await page.goto(chapterPath(c));
  expect(res?.status()).toBe(200);
  await expect(page.locator(".fb-left h1")).toHaveText(c.title);
  expect(await page.locator(".fb-left img").evaluate(el=>(el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  for(const width of [320,1024,1440]){
   await page.setViewportSize({width,height:850});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),c.title).toBeLessThanOrEqual(width);
  }
 }
});

for(const width of [320,390,768,1440])test("follow the three collections in both directions at "+width,async({page})=>{
 test.setTimeout(120000);
 await page.setViewportSize({width,height:875});
 const errors:string[]=[];
 page.on("pageerror",e=>errors.push(e.message));
 const check=async()=>{
  expect(await page.evaluate(()=>document.documentElement.scrollWidth),page.url()).toBeLessThanOrEqual(width);
  if(width===390||width===1440){
   const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
   expect(audit.violations.map(v=>[v.id,v.nodes[0]?.target,v.nodes[0]?.failureSummary]),page.url()).toEqual([]);
  }
 };
 await page.goto("/book/");
 await expect(page.locator(".fb-volumes a")).toHaveCount(3);
 await page.locator(".fb-volumes a").first().click();
 await expect(page.locator(".fb-lives li")).toHaveCount(25);
 await check();
 await page.locator('#salih a[href="/book/salih-and-the-calf/"]').click();
 await page.locator('a[href="#compare"]').click();
 await expect(page.locator("#compare summary")).toHaveCount(5);
 await page.locator("#compare summary").nth(1).click();
 await expect(page.locator("#compare details[open]")).toContainText("weak");
 await check();
 await page.locator('a[href="/turath/stories/karbala/#river"]').click();
 await expect(page.locator(".chronicle-plate img")).toHaveCount(16);
 await expect(page.locator('#river a[href="/book/salih-and-the-calf/"]')).toBeVisible();
 await check();
 await page.goto("/book/imams/");
 await expect(page.locator(".fb-imam")).toHaveCount(12);
 await page.locator('.fb-names a[href="#rida"]').click();
 await expect(page.locator('#rida a[href="/dalalah/mubahilah/"]')).toBeVisible();
 await check();
 await page.locator('#rida a[href="/turath/reports/muslim-2404d/"]').click();
 await page.locator('nav[aria-label="Readings that cite this report"] a[href="/book/imams/#rida"]').click();
 await expect(page).toHaveURL(/book\/imams\/#rida$/);
 await page.locator('#rida a[href="/dalalah/mubahilah/"]').click();
 await expect(page.locator('aside[aria-label="Connected studies"] a[href="/book/imams/#rida"]')).toBeVisible();
 await page.goto("/book/salih-and-the-calf/");
 await page.locator(".fb-first").click();
 await expect(page).toHaveURL(/quran\/26\/155\//);
 await page.locator('header .collection-return').click();
 await expect(page).toHaveURL(/book\/salih-and-the-calf\//);
 expect(errors).toEqual([]);
});
