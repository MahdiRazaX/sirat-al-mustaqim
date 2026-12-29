import {expect,test} from "@playwright/test";
import {AxeBuilder} from "@axe-core/playwright";

test("filter the story index in Arabic and separate the invitation from its reports",async({page})=>{
 await page.setViewportSize({width:360,height:820});
 await page.goto("/quran/stories/");
 await expect(page.locator(".qs-list li")).toHaveCount(39);
 await page.getByLabel("Search the stories").fill("٣:٦١");
 await page.getByRole("button",{name:/^Ahlul Bayt /}).click();
 await expect(page.locator(".qs-list li")).toHaveCount(1);
 await expect(page.locator(".qs-title")).toContainText("Mubāhalah");
 await expect(page.locator(".qs-reference")).toHaveAttribute("href","/quran/3/61/");
 await page.reload();
 await expect(page.locator(".qs-list li")).toHaveCount(1);
 await page.locator(".qs-title").click();
 await expect(page).toHaveURL(/\/quran\/stories\/mubahilah\/$/);
 await expect(page.locator('.qs a[href="/quran/3/61/#tafsir"]').first()).toBeVisible();
 await expect(page.locator('.qs a[href="/turath/reading/hayat-mubahilah-days/"]')).toBeVisible();
 await expect(page.locator('.qs a[href="https://sunnah.com/muslim:2404d"]')).toBeVisible();
 await expect(page.locator(".qs-sequence li")).toHaveCount(3);
 await page.locator(".qs-dates summary").click();
 await expect(page.locator('.qs-dates a[href="/calendar/mubahilah/"]')).toBeVisible();
 await page.goBack();
 await expect(page.locator(".qs-list li")).toHaveCount(1);
 await page.locator(".qs-find button").click();
 await expect(page.locator(".qs-list li")).toHaveCount(39);
 await page.getByLabel("Search the stories").fill("يوسف");
 await page.locator(".qs-title").click();
 await expect(page.locator(".qs-sequence li")).toHaveCount(7);
 await expect(page.locator('.qs a[href="/quran/12/#verse-12-23"]')).toBeVisible();
});

test("story pages reflow with the collection rail and support keyboard reading",async({page})=>{
 test.setTimeout(60000);
 for(const path of ["/quran/stories/","/quran/stories/mother-of-musa/"]){
   await page.goto(path);
   for(const width of [320,768,1024,1440]){
    await page.setViewportSize({width,height:810});
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),path+" at "+width).toBeLessThanOrEqual(1);
   }
   const audit=await new AxeBuilder({page}).include(".qs").withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
   expect(audit.violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
 }
});
