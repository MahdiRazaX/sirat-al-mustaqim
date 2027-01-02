import {test,expect} from "@playwright/test";
const refs=["1:1","1:2","27:30","36:82","36:83","2:170","9:119","13:11","10:31","84:7","84:8","99:7","99:8","80:1","80:2","2:143","4:41","3:2","3:121","48:1","2:178","17:36","19:7"];
for(const width of [390,1440])test("Remaining book-linked tafsir routes at "+width,async({page})=>{
 test.setTimeout(250000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 const coverage=page.locator(".taf-coverage");
 await expect(coverage).toContainText("289 in-context close readings");
 await expect(coverage).toContainText("110 of 110 distinct book-linked verses");
 await expect(coverage).toContainText("289 of 6,236 Quran verses (4.63%)");
 await expect(coverage).toContainText("5,947 do not");
 await expect(page.getByRole("heading",{name:"Remaining book-linked verses · completed catalogue focal coverage"})).toBeVisible();
 for(const ref of refs){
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
   await expect(n.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]')).toBeVisible();
   await expect(n).toContainText("Independent review pending");
   await expect(n.locator('a[href^="/turath/reading/"]').first()).toBeVisible();
  }
 }
});
