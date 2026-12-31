import {expect,test} from "@playwright/test";

test("calendar comparisons link both ways without merging dates",async({page})=>{
 test.setTimeout(60000);
 for(const width of [320,390,1280,1440]){
  await page.setViewportSize({width,height:820});
  await page.goto("/calendar/prophet-birth/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await expect(compare.getByRole("link",{name:/12 Rabīʿ I/})).toHaveCount(1);
  await expect(compare.getByRole("link",{name:/17 Rabīʿ I/})).toHaveCount(1);
  await compare.getByRole("link",{name:/12 Rabīʿ I/}).click();
  await expect(page).toHaveURL(/event=mawlid-12/);
  const annual=page.getByRole("region",{name:"Annual calendar comparison"}).filter({hasText:"The reading records 12 Rabīʿ I"});
  await expect(annual).toContainText("The reading records 12 Rabīʿ I");
  await expect(annual.getByRole("link",{name:/17 Rabi al-Awwal/})).toBeVisible();
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:/Ṣaḥīḥ Muslim 1162e/})).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.getByRole("link",{name:/17 Rabi al-Awwal/}).click();
  await expect(page).toHaveURL(/\/calendar\/prophet-birth\/$/);
 }
 await page.goto("/calendar/fatima-rabi/");
 await expect(page.getByRole("region",{name:"Connected calendar comparison"})).toContainText("8 Rabīʿ II");
 await page.goto("/calendar/tasua/");
 await expect(page.getByRole("region",{name:"Connected calendar comparison"})).toContainText("no corresponding dedicated reading");
});
for(const width of [320,390,1280,1440])test("new calendar evidence links and variants at "+width,async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width,height:820});
 for(const [id,phrase,source,verse] of [
  ["rajab-white-13","share this research","/4/2/13/6","/quran/6/160/"],
  ["first-revelation","distinct chronological proposition","bukhari:3","/quran/96/1/"],
  ["major-occultation","329 and 328 AH","/v/2/p/260","/quran/2/3/"]
 ]){
  await page.goto("/calendar/"+id+"/");
  const annual=page.getByRole("region",{name:"Connected calendar comparison"});
  await expect(annual).toContainText(phrase);
  await annual.locator('a[href*="event='+id+'"]').click();
  await expect(page).toHaveURL(new RegExp("event="+id));
  await expect(page.getByText("63 reading records linked to 61 of 89 annual occasions")).toBeVisible();
  const record=page.locator(".hc-reading").filter({has:page.locator('a[href="/calendar/'+id+'/"]')});
  await expect(record).toContainText(phrase);
  await record.getByText("Sources and limits").click();
  await expect(record.locator('a[href*="'+source+'"]')).toBeVisible();
  await expect(record.locator('a[href="'+verse+'"]')).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await record.locator('a[href="/calendar/'+id+'/"]').click();
  await expect(page).toHaveURL(new RegExp("/calendar/"+id+"/$"));
 }
});
