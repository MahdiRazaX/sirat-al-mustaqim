import {expect,test} from "@playwright/test";
import {AxeBuilder} from "@axe-core/playwright";

test.beforeEach(async({page})=>{
 await page.clock.setFixedTime(new Date("2027-05-24T16:00:00Z"));
});

test("go from upcoming dates to the shared day, readings and other reported dates",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/");
 const dates=page.locator(".upcoming nav a");
 await expect(dates).toHaveCount(3);
 await expect(dates.first()).toHaveAttribute("href","/calendar/ghadir/?date=2027-05-25");
 await expect(dates.nth(1)).toHaveAttribute("href","/calendar/mubahilah/?date=2027-05-31");
 await page.locator(".up-top a").click();
 await page.locator(".cal-tabs").getByText("Month",{exact:true}).click();
 const month=page.getByLabel("Hijri month");
 await expect(month).toHaveValue("1448-12");
 await page.getByLabel("Next month",{exact:true}).click();
 await expect(month).toHaveValue("1449-01");
 await page.getByLabel("Previous month",{exact:true}).click();
 await page.locator('.cal-grid a[href="/calendar/?date=2027-05-31"]').click();
 await expect(page.locator(".cal-selected .cal-row")).toHaveCount(1);
 await page.locator(".cal-selected .cal-row").click();
 await expect(page.getByLabel("Occurrence date")).toHaveValue("2027-05-31");
 for(const dest of ["/quran/3/61/","/quran/stories/mubahilah/","/turath/reading/hayat-mubahilah-days/","/mizan/mubahilah/","/explore/cloak/"]){
  await expect(page.locator('.cal-read a[href="'+dest+'"]')).toBeVisible();
 }
 await expect(page.locator(".cal-source a").first()).toHaveAttribute("href",/^https:\/\//);
 await page.getByLabel("Occurrence date").selectOption({index:0});
 await expect(page).toHaveURL(/mubahilah\/\?date=2025-/);
 await page.locator(".cal-picked a").click();
 await expect(page.locator(".cal-selected .cal-row")).toHaveCount(1);
 await page.goto("/calendar/hadi-birth/");
 await page.getByRole("navigation",{name:"Other dates"}).getByRole("link").first().click();
 await expect(page).toHaveURL(/hadi-birth-dhul-hijjah\//);
});

test("calendar filters, named evenings and local time zones",async({page})=>{
 await page.goto("/calendar/?view=all");
 await page.locator(".cal-clock summary").click();
 await page.getByRole("combobox",{name:"Time zone",exact:true}).selectOption("Asia/Tokyo");
 await expect(page.locator(".cal-status")).toContainText("25 May 2027");
 await page.getByLabel("Find an occasion").fill("٢٤ Dhu al-Hijjah");
 await page.locator(".cal-form button").click();
 await expect(page.locator(".cal-row")).toHaveCount(1);
 await expect(page.locator(".cal-row")).toHaveAttribute("href","/calendar/mubahilah/");
 await expect(page.locator(".cal-clock summary")).toContainText("Asia/Tokyo");
 await page.goto("/calendar/?date=2027-02-25");
 await expect(page.locator(".cal-selected")).toContainText("From local sunset");
 await page.goto("/calendar/?date=2032-02-30");
 await expect(page.locator(".cal [role=status]")).toContainText("outside the calendar");
});

test("date and historical views fit narrow screens with accessible controls",async({page})=>{
 test.setTimeout(75000);
 for(const [path,selector] of [["/",".upcoming"],["/calendar/?month=1448-12",".cal"],["/calendar/?view=all",".cal"],["/calendar/mubahilah/",".cal"],["/timeline/prophets/",".era"],["/timeline/imams/",".era"]]){
  await page.goto(path);
  await expect(page.locator(selector+" a").first()).toBeVisible();
  if(path.startsWith("/timeline/"))await expect(page.locator(".era-lives > li")).toHaveCount(path.includes("imams")?12:25);
  for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:844});
   await page.evaluate(()=>document.fonts.ready);
   expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),path+" at "+width).toBeLessThanOrEqual(1);
   if(width===390||width===1440){
    const scan=await new AxeBuilder({page}).include(selector).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect.soft(scan.violations.map(v=>[v.id,v.nodes[0].target]),path+" at "+width).toEqual([]);
   }
  }
 }
});
