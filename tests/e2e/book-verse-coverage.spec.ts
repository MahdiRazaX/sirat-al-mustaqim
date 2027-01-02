import {test,expect} from "@playwright/test";
const cases=[
 ["1:1","qaraati-prayer-fatiha"],["1:2","khomeini-hamd"],["27:30","sharaf-basmala"],
 ["36:82","heart-yasin"],["36:83","heart-yasin"],["2:170","light-within-practice"],
 ["9:119","makarem-belief"],["13:11","amini-just-leader"],["10:31","tawhid-speeches"],
 ["84:7","amini-accounting"],["84:8","amini-accounting"],["99:7","amini-accounting"],["99:8","amini-accounting"],
 ["80:1","shining-sun-abasa"],["80:2","shining-sun-abasa"],["2:143","shomali-wilayah-witness"],["4:41","shomali-wilayah-witness"],
 ["3:2","sobhanie-letters"],["3:121","sabouri-medina"],["48:1","mutahhari-hudaybiyyah"],["2:178","qurashi-ali"],
 ["17:36","khalfan-physicians"],["19:7","nuri-names"]
] as const;
for(const width of [390,1440])test("Every remaining book-linked verse has a distinct indexed note at "+width,async({page})=>{
 test.setTimeout(220000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 const coverage=page.getByLabel("Tafsir coverage");
 await expect(coverage).toContainText("338 in-context close readings");
 await expect(coverage).toContainText("78 of 78 expanded book guides also have notes at every linked verse (110 of 110 distinct book-linked verses)");
 await expect(coverage).toContainText("338 of 6,236 Quran verses (5.42%)");
 await expect(coverage).toContainText("5,898 do not");
 for(const [ref,id] of cases){
  const path="/quran/"+ref.replace(":","/")+"/#tafsir";
  const q=width===390?ref.replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[Number(d)]):ref;
  await page.goto("/quran/tafsir/?q="+encodeURIComponent(q));
  const link=page.locator('ol a[href="'+path+'"]');
  await expect(link).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await link.click();
   const n=page.locator(".ve-note");
   await expect(n.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]').first()).toBeVisible();
   await expect(n.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]').first()).toBeVisible();
   await expect(n.locator('a[href="/turath/reading/'+id+'/"]').first()).toBeVisible();
   await expect(n).toContainText("Independent review pending");
  }
 }
});
