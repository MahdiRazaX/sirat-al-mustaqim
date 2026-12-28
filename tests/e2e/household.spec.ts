import {test,expect} from "@playwright/test";
import {AxeBuilder} from "@axe-core/playwright";

test.use({viewport:{width:360,height:800}});

test("Arabic verse lookup distinguishes the later commentator from those at Mubāhalah",async({page})=>{
 await page.goto("/timeline/household/");
 const filter=page.getByLabel("Find a person, place or verse");
 await expect(page.locator("#hh-rows li")).toHaveCount(14);
 await filter.fill("٣:٦١");
 await expect(page.locator("#hh-rows li")).toHaveCount(6);
 await expect(page.locator("#life-rida")).toContainText("later commentator");
 await page.locator("#life-rida a").click();
 await expect(page.locator(".hh-body")).toContainText("lived generations after Mubāhalah");
 await expect(page.locator("#hh-study a[href='/explore/?ref=3:61']")).toHaveCount(1);
 await expect(page.locator("#hh-study a[href='/mizan/mubahilah/']")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
test("the timeline keeps disputed years visible with both language witnesses and connected lives",async({page})=>{
 await page.goto("/timeline/household/");
 const filter=page.getByLabel("Find a person, place or verse");
 await filter.fill("الهادي");
 await expect(page.locator("#hh-rows li")).toHaveCount(1);
 await page.locator("#life-hadi a").click();
 await expect(page.locator("#hh-dates")).toContainText(/254 AH.*252 AH.*254 AH/);
 await expect(page.locator('#hh-dates a[href="https://thaqalayn.com/ar/chapter/1/4/123"]')).toHaveCount(1);
 await expect(page.locator('#hh-dates a[href="https://thaqalayn.com/chapter/1/4/123"]')).toHaveCount(1);
 const checks=await new AxeBuilder({page}).include(".hh-page").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(checks.violations.map(v=>v.id)).toEqual([]);
 await page.getByRole("navigation",{name:"Linked lives"}).locator('a[href="/timeline/household/askari/"]').click();
 await page.getByRole("navigation",{name:"Continue the chronology"}).locator('a[href="/timeline/household/mahdi/"]').click();
 await expect(page.locator("#hh-dates")).toContainText(/255 AH.*256 AH/);
 await expect(page.locator("#hh-sources")).toContainText("Mirʾāt al-ʿuqūl 4/1");
});
