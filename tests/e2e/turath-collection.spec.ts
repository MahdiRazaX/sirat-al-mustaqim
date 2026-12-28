import {test,expect} from "@playwright/test";
import {AxeBuilder} from "@axe-core/playwright";

test.use({viewport:{width:375,height:820}});
test("read Kumayl in Arabic or follow a study, even with alternative spellings",async({page})=>{
 await page.goto("/turath/");
 await page.getByText("More reading collections",{exact:true}).click();
 await page.locator('[aria-label="Reading collections"] a[href="/turath/duas/"]').click();
 const input=page.getByLabel("Search duas by title");
 await input.fill("Kumail");
 await input.press("Enter");
 await expect(page.locator(".tc-index li")).toHaveCount(1);
 await expect(page.locator("#text-dua-kumayl")).toContainText("كُميل");
 await expect(page.locator("#text-dua-kumayl a").nth(1)).toHaveAttribute("href","https://thaqalayn.com/ar/duas/dua-kumayl");
 await page.locator("#dua-kumayl .tc-related summary").click();
 await expect(page.locator("#dua-kumayl")).toContainText("Quran 39:53");
 await expect(page.locator("#dua-kumayl a[href='/mizan/context-2-186/']")).toHaveCount(1);
 await expect(page.locator(".tc-card")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
 const axe=await new AxeBuilder({page}).include(".tc").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(axe.violations.map(v=>v.id)).toEqual([]);
 await page.getByText("Use this citation in a contribution").click();
 await expect(page.locator("#draft-study")).toHaveValue("context-2-186");
 await expect(page.locator("#draft-url")).toHaveValue(/^https:\/\/al-islam.org\/commentary-kumayl/);
 await expect(page.locator("#draft-locator")).toHaveValue(/Complete text/);
 await expect(page.locator("#draft-claim")).toHaveValue("");
});
test("the shared search leads to Ziyarat and hadith links point back to the guides",async({page})=>{
 await page.goto("/search/?q="+encodeURIComponent("عاشوراء"));
 await page.locator('a[href="/turath/ziyarat/#text-ziyarat-ashura"]').first().click();
 await expect(page.locator("#text-ziyarat-ashura")).toBeVisible();
 await expect(page.locator(".tc-index li")).toHaveCount(5);
 await expect(page.locator(".tc-card")).toHaveCount(53);
 await page.locator("#report-24-2-71-1").getByText("View in report index").click();
 await expect(page.locator('a[href="/turath/ziyarat/#report-24-2-71-1"]')).toHaveCount(1);
});
test("a Shia book passage connects to Mubahilah",async({page})=>{
 await page.goto("/turath/books/");
 expect(await page.locator(".tc-card").count()).toBe(200);
 await expect(page.locator("#uyun-akhbar-al-rida a[href='/mizan/mubahilah/']")).toHaveCount(1);
 await expect(page.locator("#uyun-akhbar-al-rida a[href='/explore/?ref=3:61']")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
