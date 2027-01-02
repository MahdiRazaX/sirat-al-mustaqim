import {test,expect} from "@playwright/test";
const cases=["2:45","2:153","2:286","4:1","16:90","17:23","20:114","21:107","29:45","41:34","59:18","67:2"];
for(const width of [390,1440])test("Ethical practice: direct commentary route at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 await expect(page.locator(".taf-coverage")).toContainText("242 in-context close readings");
 await expect(page.getByRole("heading",{name:"Ethical conduct · patience, prayer and responsibility"})).toBeVisible();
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
