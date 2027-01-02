import {expect,test} from "@playwright/test";
for(const width of [390,1440]){
 test("Separate the cited verse from related debate and shared witnesses at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٤٦٠٦")+"&level=notes");
  await page.locator('main a[href="/turath/reports/bukhari-4606/"]').first().click();
  await expect(page.locator(".rr-pair")).toContainText("not a quoted revelation of 5:67");
  for(const [id,ref,limit] of [
   ["bukhari-3706","20:29","not evidence of a different occasion"],
   ["bukhari-4350","5:67","distinct propositions"],
   ["bukhari-4606","5:3","not a quoted revelation of 5:67"],
   ["bukhari-45","5:3","rather than independent witnesses"],
   ["bukhari-4066","3:155","preserve the Quran's pardon clause"],
   ["muslim-810","2:255","not independent Companion witnesses"],
   ["abudawud-1460","2:255","named ṣaḥīḥ judgment"]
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
