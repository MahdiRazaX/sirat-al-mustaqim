import {test,expect} from "@playwright/test";
const cases=["11:73","59:6","59:7","15:9","4:46","3:7","16:125","8:61","16:43","12:55","3:169","48:18"];
for(const width of [390,1440])test("Additional book-linked tafsir routes at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 await expect(page.locator(".taf-coverage")).toContainText("338 in-context close readings");
 await expect(page.getByRole("heading",{name:"Additional book guides · interpretation, kinship, property and stewardship"})).toBeVisible();
 for(const ref of cases){
  const path="/quran/"+ref.replace(":","/")+"/#tafsir";
  const query=width===390?ref.replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[Number(d)]):ref;
  await page.goto("/quran/tafsir/?q="+encodeURIComponent(query));
  const link=page.locator('ol a[href="'+path+'"]');
  await expect(link).toHaveCount(1);
  await expect(link).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await link.click();
   const n=page.locator(".ve-note");
   await expect(n.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
   const nur=ref==="48:18"?"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-17/surah-al-fath-verses-17-29":"https://thaqalayn.com/quran/"+ref.replace(":","/");
   await expect(n.locator('a[href="'+nur+'"]')).toBeVisible();
   await expect(n).toContainText("Independent review pending");
   await expect(n.locator('a[href^="/turath/reading/"]').first()).toBeVisible();
  }
 }
});
