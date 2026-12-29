import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for(const width of [390,1440])test("calendar connects the day to a verse, a prophetic life and a study at "+width,async({page})=>{
 test.setTimeout(95000);
 await page.setViewportSize({width,height:880});
 const problems:string[]=[];
 page.on("pageerror",err=>problems.push(err.message));
 const audit=async()=>{
  const check=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
  expect(check.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
 };
 const fit=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.goto("/");
 await page.locator(".encyclopedia-search a[href='/calendar/']").click();
 await page.getByRole("link",{name:"Explore connected calendar readings →"}).click();
 await expect(page.locator(".hc-day").first()).toBeVisible();
 await page.goto("/calendar/readings/?year=1447&event=mubahalah");
 await expect(page.locator(".hc-panel")).toContainText("10 June 2026");
 await expect(page.locator(".hc-reading a[href='/quran/3/61/']")).toBeVisible();
 await expect(page.locator(".hc-reading a[href='/mizan/mubahilah/']")).toBeVisible();
 await fit();await audit();
 await page.locator(".hc-reading a[href='/prophets/muhammad/']").click();
 await expect(page.locator("#chapter-4")).toContainText("Mubāhalah");
 await page.locator("#chapter-4 .prophet-verses summary").first().click();
 await expect(page.locator("#chapter-4 a[href='/quran/3/61/']")).toBeVisible();
 await fit();await audit();
 await page.locator("header .collection-return").click();
 await expect(page.locator(".hc-panel")).toContainText("10 June 2026");
 await page.getByRole("button",{name:"All dates"}).click();
 await page.getByRole("searchbox").fill("Ashura");
 await page.locator(".hc-list .hc-entry").first().click();
 await expect(page.locator(".hc-panel")).toContainText("Karbala");
 await page.getByRole("button",{name:"Next month"}).click();
 await page.locator(".hc-day").nth(6).click();
 await expect(page.locator(".hc-reading")).toHaveCount(2);
 await page.locator(".hc-alternate button").first().click();
 await expect(page.locator(".hc-panel")).toContainText("28 Ṣafar");
 await page.reload();
 await expect(page.locator(".hc-panel")).toContainText("28 Ṣafar");
 await page.goto("/prophets/");
 await expect(page.locator(".prophet-row")).toHaveCount(25);
 await page.locator("#prophet-search").fill("٣:٦١");
 await expect(page.locator("#life-muhammad a")).toHaveAttribute("href","/prophets/muhammad/#chapter-4");
 await page.locator("#prophet-search").fill("Moses");
 await page.locator("#life-musa a").click();
 await expect(page.locator(".prophet-chapter")).toHaveCount(5);
 await fit();
 await page.goto("/explore/?q=Yusuf");
 await expect(page.locator("main .cross-dates a[href='/prophets/yusuf/']")).toBeVisible();
 expect(problems).toEqual([]);
});

test("month grid, list, Arabic names and biography links fit small displays",async({page})=>{
 test.setTimeout(90000);
 for(const path of ["/calendar/readings/?event=ashura","/calendar/readings/?view=list","/prophets/","/prophets/ibrahim/","/timeline/household/ali/"]){
  await page.goto(path);
  for(const width of [320,768,1024,1440]){
   await page.setViewportSize({width,height:850});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+" at "+width).toBeLessThanOrEqual(width);
  }
 }
 await page.goto("/calendar/readings/?year=1447&month=12");
 await page.getByRole("button",{name:"Next month"}).click();
 await expect(page.getByRole("combobox",{name:"Hijri year",exact:true})).toHaveValue("1448");
 await expect(page.getByRole("combobox",{name:"Hijri month",exact:true})).toHaveValue("1");
 await page.getByRole("combobox",{name:"Time zone"}).selectOption("America/Vancouver");
 await page.reload();
 await expect(page.getByRole("combobox",{name:"Time zone"})).toHaveValue("America/Vancouver");
});

for(const width of [320,1366])test("Karbala connections and Quran links at "+width,async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width,height:800});
 const failures:string[]=[];
 page.on("pageerror",error=>failures.push(error.message));
 await page.goto("/calendar/readings/?event=ashura");
 await page.locator('.hc-reading a[href="/prophets/husayn/"]').click();
 await expect(page.locator(".hg-item")).toHaveCount(14);
 const fit=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await fit();
 const paths=page.getByRole("combobox",{name:"Reading path"});
 const kind=page.getByRole("combobox",{name:"Connection"});
 await kind.selectOption({label:"Identification"});
 await expect(page.locator(".hg-item")).toHaveCount(1);
 await expect(page.locator('.hg-item a[href="/quran/3/61/"]')).toBeVisible();
 await paths.selectOption("shith");
 await expect(page.locator(".hg-pending")).toBeVisible();
 await expect(page.locator(".hg-item")).toHaveCount(0);
 await fit();
 await paths.selectOption("pregnancy");
 await page.reload();
 await expect(page.locator(".hg-item")).toContainText("note 9");
 await expect(page.locator(".hg-item a[href*='page=505']")).toBeVisible();
 await paths.selectOption("yusuf");
 await page.locator(".hg-ranges > summary").click();
 await expect(page.locator(".hg-ranges .prophet-passage")).toHaveCount(5);
 await page.locator(".hg-ranges .prophet-verses").first().locator("summary").click();
 await expect(page.locator('.hg-ranges a[href="/quran/12/27/"]')).toBeVisible();
 await fit();
 const scan=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
 expect(scan.violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])).toEqual([]);
 await page.locator(".hg-start a[href='/prophets/yusuf/']").click();
 await expect(page.locator('.cross-dates a[href="/prophets/husayn/?path=yusuf"]')).toBeVisible();
 expect(failures).toEqual([]);
});
