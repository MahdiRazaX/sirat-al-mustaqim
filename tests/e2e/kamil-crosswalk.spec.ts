import {expect,test} from "@playwright/test";
for(const width of [390,1280]){
 test("Kāmil alternate edition preserves both digital source and translation credit at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:850});
  await page.goto("/turath/reports/thaqalayn-24-2-14-12/");
  await expect(page.getByRole("link",{name:"Open source edition"})).toHaveAttribute("href","https://thaqalayn.com/hadith/24/2/14/12");
  await page.getByRole("link",{name:"Compare the printed Arabic locator"}).click();
  await expect(page.getByText("Translation credited to Sayyid Mohsen Al-Husayni Al-Milani",{exact:false})).toBeVisible();
  await page.getByText("Arabic comparison · pp. 116–117",{exact:false}).click();
  await expect(page.getByRole("link",{name:"p. 117 · conclusion"})).toBeVisible();
  await expect(page.locator(".fw-reports").getByRole("link",{name:"English",exact:false})).toHaveAttribute("href","https://thaqalayn.com/hadith/24/2/14/12");
  await expect(page.locator('.fw-reports a[href="/quran/42/23/#tafsir"]')).toBeVisible();
  await expect(page.locator('.fw-reports a[href="/turath/reports/thaqalayn-24-2-14-12/"]')).toBeVisible();
  await page.getByText("Browse matched passages (22)").click();
  await page.getByRole("link",{name:/24\/2\/106\/2 · p\. 536/}).click();
  await page.getByText("Arabic comparison · p. 536",{exact:false}).click();
  await expect(page.getByText("unnamed intermediary",{exact:false})).toBeVisible();
  await expect(page.locator(".fw-reports").getByRole("link",{name:"English",exact:false})).toHaveAttribute("href","https://thaqalayn.com/hadith/24/2/106/2");
 });
}
