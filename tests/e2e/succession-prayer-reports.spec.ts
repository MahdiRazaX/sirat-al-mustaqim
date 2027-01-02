import {expect,test} from "@playwright/test";

for(const width of [390,1440]){
 test("Differentiate prayer, writing and family warning transmission at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٦٨٧")+"&level=notes");
  await page.locator('main a[href="/turath/reports/bukhari-687/"]').first().click();
  await expect(page.locator(".rr-pair")).toContainText("not independent corroboration");
  for(const [id,ref,limit] of [
   ["bukhari-678","4:59","prayer leadership during the Prophet's lifetime"],
   ["muslim-418a","4:59","not create two independent primary witnesses"],
   ["thaqalayn-3-4-56-7","4:59","legal analogy"],
   ["muslim-2387","53:3","not the completed text of a document"],
   ["bukhari-4431","53:3","third instruction is not recoverable"],
   ["ahmad-1371","26:214","unknown standing of Rabīʿah"],
   ["ahmad-883","26:214","qualifier fī ahlī"]
  ] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator(".rr-pair")).toContainText(limit);
   const verse=page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]');
   await expect(verse).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await verse.click();
    await expect(page.locator('.ve-note a[href="/turath/reports/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}
