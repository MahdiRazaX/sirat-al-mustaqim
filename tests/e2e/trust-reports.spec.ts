import {test,expect} from "@playwright/test";

for(const width of [320,390,1280,1440]){
 test("Trust report reader, exact Arabic locator and contrary witness at "+width,async({page})=>{
  await page.setViewportSize({width,height:880});
  await page.goto("/turath/reports/?study=context-4-58&level=notes");
  await expect(page.locator('.rr-list a[href="/turath/reports/thaqalayn-1-4-59-7/"]')).toBeVisible();
  await page.getByRole("searchbox",{name:"Search reports"}).fill("١/٤/٥٩/٧");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator(".rr-list a").click();
  await expect(page.locator(".rr h1")).toContainText("Who gives the knowledge");
  await expect(page.locator(".rr-pair")).toContainText("not imām");
  await expect(page.locator(".rr")).toContainText("al-Behbūdī · ṣaḥīḥ");
  await expect(page.locator("#transmission-audit a[href='/quran/4/58/#tafsir']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/people/sadiq/']")).toBeVisible();
  await expect(page.locator("#transmission-audit")).not.toContainText("Israelite covenant");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  const other=page.locator(".rr details").filter({hasText:"Ṣaḥīḥ al-Bukhārī · 4400"});
  await other.locator("summary").click();
  await other.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("neither narrates handing the key back nor quotes 4:58");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_RELEASE_CHECK){
    await page.locator("#transmission-audit a[href='/quran/4/58/#tafsir']").click();
    await expect(page.locator(".ve-note")).toBeVisible();
    await page.locator('.ve-note a[href="/turath/reports/?study=context-4-58&level=notes"]').click();
    await expect(page.locator('.rr-list a[href="/turath/reports/bukhari-4400/"]')).toBeVisible();
  }
 });
}
