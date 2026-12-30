import {test,expect} from "@playwright/test";

test.skip(process.env.SIRAT_PUBLIC_CHECK!=="1","Opt in to public read-only checks");
test.use({baseURL:"https://sirat-al-mustaqim.vercel.app"});
for(const width of [320,390,768,1440]){
 test("Check the populated public Quran and linked evidence at "+width,async({page})=>{
  test.setTimeout(65000);
  await page.setViewportSize({width,height:880});
  const fit=async()=>{
   await page.evaluate(()=>document.fonts.ready);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  };
  await page.goto("/quran/3/61/#tafsir");
  const note=page.locator(".ve-note");
  await expect(note).toBeVisible({timeout:14000});
  await expect(note).toContainText("Nūr al-Qurʾān");
  await fit();
  await page.locator("button#hadith").click();
  const first=page.locator(".ve-tab:visible .ve-review").first();
  await first.locator("summary").first().click();
  await expect(first).toContainText("Which witnesses overlap?");
  await first.locator(".ve-route summary").first().click();
  await expect(first.locator(".ve-route[open]")).toContainText("Grading");
  await fit();
  await page.goto("/quran/6/158/");
  await page.locator('main .vr-study a[href="/explore/awaited-sign/"]').first().click();
  await page.locator('main a[href="/timeline/household/mahdi/#life-quran"]').first().click();
  await expect(page.locator("#life-quran h2")).toContainText("Al-Qāʾim");
  await fit();
 });
}
