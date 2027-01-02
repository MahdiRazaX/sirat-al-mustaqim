import {test,expect} from "@playwright/test";
import {arabicReportChecks} from "../../apps/web/lib/arabic-report-checks";
const ids=["1-2-1-1","1-4-130-12","1-4-2-4","2-1-136-5","3-1-40-1","3-5-1-1","4-2-18-5","5-3-94-3","6-5-16-2","8-1-143-1","1-4-59-2","1-4-59-3","1-4-59-4","1-4-59-5","1-4-59-6","1-4-59-7"].map(x=>"thaqalayn-"+x);
for(const width of [390,1440])test("documentation gaps and new Arabic checks work at "+width,async({page})=>{
 test.setTimeout(190000);
 await page.setViewportSize({width,height:900});
 const path="/turath/reports/";
 await page.goto(path);
 const nav=page.getByRole("navigation",{name:"Documentation gaps"});
 await nav.getByRole("link",{name:"5 without mapped routes"}).click();
 await expect(page.locator("#reports-found")).toContainText("5 records");
 await expect(page.locator(".rr-list a")).toHaveCount(5);
 await page.locator('.rr-list a[href="/turath/reports/thaqalayn-32-1-156-3/"]').click();
 await expect(page.getByText("No chain has been mapped", {exact:false})).toBeVisible();
 await page.getByRole("link",{name:"Other records without mapped routes"}).click();
 await expect(page.locator("#reports-found")).toContainText("5 records");
 await nav.getByRole("link",{name:"47 without Arabic passage checks"}).click();
 await expect(page.locator("#reports-found")).toContainText("47 records");
 await nav.getByRole("link",{name:"35 without named attribution"}).click();
 await expect(page.locator("#reports-found")).toContainText("35 records");
 await page.goto(path+"?q=4%3A58&tradition=Twelver+Shia&study=context-4-58");
 await expect(nav.getByRole("link",{name:"47 without Arabic passage checks"})).toHaveAttribute("href",/q=4%3A58&study=context-4-58&tradition=Twelver\+Shia&level=missing-passages/);
 for(const id of ids){
  const check=arabicReportChecks.get(id)!;
  await page.goto(path+"?q="+encodeURIComponent(check.locator)+"&level=passages");
  await page.locator('.rr-list a[href="'+path+id+'/"]').click();
  const panel=page.getByRole("region",{name:"Arabic wording check"});
  await expect(panel).toContainText(check.locator);
  await expect(panel).toContainText(check.finding);
  await expect(panel.getByRole("link",{name:"Checked source edition"})).toHaveAttribute("href",check.source);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
