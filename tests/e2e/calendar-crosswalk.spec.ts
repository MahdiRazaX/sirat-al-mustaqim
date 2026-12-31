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
