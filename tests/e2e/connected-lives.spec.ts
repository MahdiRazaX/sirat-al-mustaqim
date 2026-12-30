import {expect,test} from "@playwright/test";

for(const width of [320,390,768,1440]){
 test("Find a person and follow the evidence at "+width,async({page})=>{
  await page.setViewportSize({width,height:870});
  for(const url of ["/explore/?from=home&q=Qaim","/search/?q=Imam%20Mahdi"]){
   await page.goto(url);
   const people=page.getByRole("navigation",{name:"Matching biographies"});
   await expect(people.getByRole("link")).toHaveCount(1);
   await expect(people.getByRole("link")).toHaveAttribute("href","/timeline/household/mahdi/");
   await people.getByRole("link").click();
   await expect(page.locator("#hh-dates")).toContainText("255 AH");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}
test("timeline names the event and the person commemorated",async({page})=>{
 await page.goto("/timeline/imams/");
 for(const [id,occasion,text] of [["ali","ali-wounding","Wounding of Imam"],["ali","ali-passing","Passing of Imam"],["husayn","muslim-hani","Muslim ibn"],["husayn","habib-zuhayr","Ḥabīb and Zuhayr"],["sajjad","ashura","ʿĀshūrāʾ"]]){
  await expect(page.locator("#"+id+' a[href="/calendar/'+occasion+'/"]')).toContainText(text);
 }
});

for(const width of [320,390,768,1440]){
 test("Follow the verse, report and reading at "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  for(const path of ["/","/timeline/household/muhammad/","/book/imams/","/explore/awaited-sign/","/turath/reading/ziyarat-al-yasin/","/quran/67/30/","/turath/stories/karbala/","/turath/reading/report-24-2-71-1/"]){
   await page.goto(path);
   await page.evaluate(()=>document.fonts.ready);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(width);
  }
  // Public GitHub checkouts ship an empty edition. On a populated reader exercise the whole route.
  if(process.env.SIRAT_EMPTY_EDITION==="1"){
   await page.goto("/explore/awaited-sign/");
  }else{
   await page.goto("/quran/6/158/");
   await page.locator('main .vr-study a[href="/explore/awaited-sign/"]').first().click();
  }
  const back=page.locator('main a[href="/timeline/household/mahdi/#life-quran"]');
  await back.click();
  await expect(page.locator("#life-quran h2")).toContainText("Al-Qāʾim");
  await page.locator("#life-period-7 summary").click();
  await expect(page.locator('#life-period-7 a[href="https://thaqalayn.com/hadith/39/2/43/45"]')).toBeVisible();
 });
}

for(const width of [320,390,768,1440]){
 test("Find a commentary by verse at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".ve-groups a")).toHaveCount(9);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator("#taf-query").fill("٣:٦١");
  await page.locator(".ve-index form button").click();
  const item=page.locator(".ve-index ol li a");
  await expect(item).toHaveCount(1);
  await expect(item).toHaveAttribute("href","/quran/3/61/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await item.click();
   await expect(page.locator(".ve-note")).toBeVisible();
   await expect(page.locator(".ve-note")).toContainText("Nūr al-Qurʾān");
   await page.locator("button#hadith").click();
   await page.locator(".ve-tab:visible .ve-review").first().locator("summary").first().click();
   await expect(page.locator(".ve-tab:visible")).toContainText("Which witnesses overlap?");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}

for(const width of [320,390,768,1440]){
 test("Find a historical life in Arabic at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/people/");
  await expect(page.locator(".person-cards a")).toHaveCount(43);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator("#person-name").fill("عائشة");
  await page.locator(".person-index form button").click();
  await expect(page.locator(".person-cards a")).toHaveCount(1);
  await page.locator(".person-cards a").click();
  await page.locator("#period-3 summary").click();
  await expect(page.locator("#period-3")).toContainText("35:18");
  await expect(page.locator("#period-3 details a").first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}


for(const width of [320,390,768,1440]){
 test("Coverage panels stay readable on mobile and desktop at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  for(const [path,selector,terms] of [
   ["/book/stories/"," .fb-survey-summary",["shared a Quran verse","remain open questions"]],
   ["/turath/reports/"," .rr-audit",["close readings","selected transmission route"]],
   ["/calendar/"," .cal-audit",["linked citation","reported date variants"]]
  ] as const){
   await page.goto(path);
   const panel=page.locator(selector.trim());
   await expect(panel).toBeVisible();
   for(const term of terms)await expect(panel).toContainText(term);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}
