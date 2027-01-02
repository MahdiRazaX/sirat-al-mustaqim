import {expect,test} from "@playwright/test";

for(const width of [390,1440]){
 test("Read early historical reports and Quran context at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٢٧٠٤")+"&level=notes");
  await page.locator('main a[href="/turath/reports/bukhari-2704/"]').first().click();
  await expect(page.locator(".rr-pair")).toContainText("Abū Bakrah");
  for(const [id,ref,limit] of [
   ["bukhari-2704","49:9","is a complete treaty document"],
   ["bukhari-3181","49:9","not a judgment that both political positions were equally correct"],
   ["bukhari-3748","33:33","separate cloak narration"],
   ["bukhari-447","49:9","not evidence of deliberate alteration"],
   ["bukhari-7100","33:6","both respect and disagreement"],
   ["thaqalayn-32-1-156-3","33:6","No connected chain or individual grade"],
   ["thaqalayn-32-2-58-362","49:9","No connected chain or individual grade"]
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
