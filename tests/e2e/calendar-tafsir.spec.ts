import {test,expect} from "@playwright/test";
const cases=[
 ["9:36","new-year","https://sunnah.com/bukhari:3197","civil epoch"],
 ["2:185","ramadan","https://thaqalayn.com/hadith/44/2/2/21","different propositions"],
 ["2:197","tarwiyah","https://thaqalayn.com/hadith/4/3/157/1","distinct route"],
 ["2:203","tashriq","https://sunnah.com/muslim:1141b","not a second Companion witness"],
 ["7:180","dua-jawshan","https://thaqalayn.com/hadith/1/3/23/4","not a direct Quranic identification"],
 ["59:24","dua-jawshan","https://thaqalayn.com/hadith/1/3/16/2","not independent witnesses"],
 ["15:49","dua-iftitah","https://thaqalayn.com/hadith/2/1/33/1","not itself a direct attribution"],
 ["15:50","dua-iftitah","https://thaqalayn.com/hadith/2/1/33/12","different chain"],
] as const;
for(const width of [390,1440])test("Eight exact calendar tafsir routes at "+width,async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width,height:855});
 await page.goto("/quran/tafsir/");
 await expect(page.locator(".taf-coverage")).toContainText("228 in-context close readings");
 for(const [ref,event,source,limit] of cases){
  await page.goto("/calendar/"+event+"/");
  const versePath="/quran/"+ref.replace(":","/")+"/";
  await expect(page.locator('main a[href*="event='+event+'"]').first()).toBeVisible();
  if(ref!=="2:185")await page.goto("/calendar/readings/?event="+event);
  await expect(page.locator('main a[href="'+versePath+'"]').first()).toBeVisible();
  if(process.env.SIRAT_EMPTY_EDITION==="1")continue;
  await page.goto(versePath+"#tafsir");
  const note=page.locator(".ve-note");
  await expect(note).toContainText(limit);
  await expect(note.locator('a[href="'+source+'"]')).toBeVisible();
  await expect(note.locator('a[href="/calendar/'+event+'/"]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
