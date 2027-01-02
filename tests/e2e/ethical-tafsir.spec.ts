import {test,expect} from "@playwright/test";
const cases=[
 ["4:17","https://sunnah.com/tirmidhi:3537","not a second witness"],
 ["4:18","https://thaqalayn.com/hadith/2/1/191/1","not an alternate deadline"],
 ["4:36","https://thaqalayn.com/hadith/2/1/37/9","not itself an inheritance rule"],
 ["49:10","https://thaqalayn.com/hadith/2/1/72/8","not two independent direct witnesses"],
 ["49:11","https://sunnah.com/bukhari:48","broader than the English rendering"],
 ["49:12","https://thaqalayn.com/hadith/2/1/148/7","scope differs"],
 ["49:13","https://thaqalayn.com/hadith/2/1/134/3","0/287"],
] as const;
for(const width of [390,1440]){
 test("Seven ethical focal readings from the tafsir index to exact report locators at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("220 in-context close readings");
  for(const [ref,source,limit] of cases){
   if(process.env.SIRAT_EMPTY_EDITION==="1")continue;
   await page.goto("/quran/"+ref.replace(":","/")+"/#tafsir");
   const note=page.locator(".ve-note");
   await expect(note).toContainText(limit);
   await expect(note.locator('a[href="'+source+'"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}
