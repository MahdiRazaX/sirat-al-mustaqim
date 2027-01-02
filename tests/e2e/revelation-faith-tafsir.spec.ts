import {test,expect} from "@playwright/test";
const cases=["42:51","26:193","26:194","6:59","49:14","7:156","13:28","16:78","25:74","89:27","3:8","19:87"];
for(const width of [390,1440])test("Revelation and faith: direct commentary route at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 await expect(page.locator(".taf-coverage")).toContainText("358 in-context close readings");
 await expect(page.getByRole("heading",{name:"Revelation, faith, mercy and the serene soul"})).toBeVisible();
 for(const ref of cases){
  const path="/quran/"+ref.replace(":","/")+"/#tafsir";
  await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
  const link=page.locator('ol a[href="'+path+'"]');
  await expect(link).toHaveCount(1);
  await expect(link).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await link.click();
   const n=page.locator(".ve-note");
   await expect(n.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
   await expect(n.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]')).toBeVisible();
   await expect(n).toContainText("Independent review pending");
  }
 }
});
