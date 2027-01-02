import {expect,test} from "@playwright/test";
for(const width of [390,1440])test("Full report reading coverage and exact Quran contexts at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:855});
 await page.goto("/turath/reports/?q="+encodeURIComponent("٦٥٣٠")+"&level=notes");
 await page.locator('main a[href="/turath/reports/bukhari-6530/"]').first().click();
 await expect(page.locator(".rr-pair")).toContainText("not a quotation of 27:83");
 for(const [id,ref,phrase] of [
  ["thaqalayn-2-1-148-7","59:10","extra transmitter"],
  ["bihar-43-261","33:33","registered Misbah locator was unavailable"],
  ["thaqalayn-29-1-30-1","4:102","does not quote 4:102"],
  ["thaqalayn-27-1-30-6","4:159","neither names that imam"],
  ["thaqalayn-34-1-22-1","5:6","compiler-side chain is not displayed"],
  ["thaqalayn-9-3-40-1","3:155","a named individual grade"],
  ["bukhari-1393","59:10","not separately named Companion witnesses"],
  ["bukhari-50","31:34","not the quoted verse"],
  ["bukhari-6013","4:40","a distinct attributed proposition"],
  ["bukhari-6530","22:2","not a quotation of 27:83"],
  ["bukhari-6565","20:109","unrestricted intercession"],
  ["muslim-2907a","9:33","does not name the Mahdī"],
  ["thaqalayn-11-2-6-10","5:12","302 AH"]
 ] as const){
  await page.goto("/turath/reports/"+id+"/");
  await expect(page.locator(".rr-pair")).toContainText(phrase);
  const verse=page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]');
  await expect(verse).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await verse.click();
   await expect(page.locator('.ve-note a[href="/turath/reports/'+id+'/"]').first()).toBeVisible();
  }
 }
});
