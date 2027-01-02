import {test,expect} from "@playwright/test";
const cases=[
 ["letters","49:6","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/38","conditional"],
 ["pledge","48:10","https://najafdesertlibrary.com/book/تاريخ-الطبري-تاريخ-الأمم-والملوك-دار-المعارف/v/5/p/411","independent letters"],
 ["kufa","33:33","https://sunnah.com/bukhari:3748","not one combined speech"],
 ["zaynab","33:33","https://sunnah.com/muslim:2424","not a witness"],
 ["memory","33:21","https://thaqalayn.com/hadith/29/1/17/4","not three independent witnesses"],
 ["mecca","49:6","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/66","separate questions"],
 ["halt","4:97","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/84","different verse"],
 ["return","39:53","https://najafdesertlibrary.com/book/تاريخ-الطبري/v/4/p/325","not a witness"],
 ["martyrdom","3:169","https://sunnah.com/bukhari:3748","not a verse naming him"],
 ["tents","4:135","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/113","not Ḥumayd’s claimed intervention"],
] as const;
for(const width of [390,1440])test("All sixteen Karbala episodes and the ten new comparisons at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:855});
 await page.goto("/turath/stories/karbala/");
 await expect(page.getByLabel("Karbala comparison coverage")).toContainText("16 of 16 episodes");
 await expect(page.locator(".chronicle-passage .passage-comparison")).toHaveCount(16);
 for(const [id,ref,url,phrase] of cases){
  const episode=page.locator("#"+id),comparison=episode.locator(".passage-comparison");
  await comparison.locator("summary").click();
  await expect(comparison).toContainText(phrase);
  await expect(comparison).toContainText("Independent review pending");
  await expect(comparison.locator('a[href="'+url+'"]').first()).toBeVisible();
  await expect(episode.locator('a[href="/quran/'+ref.replace(":","/")+'/"]').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
