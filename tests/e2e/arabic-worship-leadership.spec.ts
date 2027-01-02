import {test,expect} from "@playwright/test";
import {arabicReportChecks} from "../../apps/web/lib/arabic-report-checks";
const ids=["thaqalayn-1-4-80-1","thaqalayn-1-4-80-5","thaqalayn-3-4-9-1","muslim-705d","bukhari-1916","thaqalayn-1-4-82-1","thaqalayn-1-4-82-2","thaqalayn-1-4-80-2","thaqalayn-1-4-80-4","thaqalayn-3-4-1-1","thaqalayn-34-1-30-1","muslim-1821d","bukhari-4782","thaqalayn-1-2-18-1","thaqalayn-1-2-18-2","thaqalayn-1-2-18-3","tirmidhi-3095"];
for(const width of [390,1440])test("Arabic report locators are searchable and edition-specific at "+width,async({page})=>{
 test.setTimeout(180000);
 await page.setViewportSize({width,height:900});
 for(const id of ids){
  const note=arabicReportChecks.get(id)!;
  await page.goto("/turath/reports/?q="+encodeURIComponent(note.locator)+"&level=passages");
  await page.locator('a[href="/turath/reports/'+id+'/"]').first().click();
  const panel=page.getByRole("region",{name:"Arabic wording check"});
  await expect(panel).toContainText(note.locator);
  await expect(panel).toContainText(note.finding);
  await expect(panel.getByRole("link",{name:"Checked source edition"})).toHaveAttribute("href",note.source);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
