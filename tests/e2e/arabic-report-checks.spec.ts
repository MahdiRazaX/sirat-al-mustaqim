import {test,expect} from "@playwright/test";
for (const width of [390,1440]){
 test(`Arabic wording route and edition attribution at ${width}`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto("/turath/reports/?q="+encodeURIComponent("ولي كل مؤمن من بعدي")+"&level=passages");
  await page.locator('a[href="/turath/reports/tirmidhi-3712/"]').click();
  const check=page.getByRole("region",{name:"Arabic wording check"});
  await expect(check).toContainText("ولي كل مؤمن من بعدي");
  await expect(check.getByRole("link",{name:"Checked source edition"})).toHaveAttribute("href","https://sunnah.com/tirmidhi:3712");
  await page.goto("/turath/reports/thaqalayn-24-2-14-13/");
  await expect(page.getByRole("region",{name:"Arabic wording check"})).toContainText("Naḍr");
  await expect(page.getByRole("link",{name:/Al-Qayyūmī and committee/})).toHaveAttribute("href",/p\/117$/);
 });
}
