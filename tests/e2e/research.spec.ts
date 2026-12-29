import {expect,test,type Page} from "@playwright/test";

const route="/research/";
async function open(page:Page,path:string){
  const response=await page.goto(path,{waitUntil:"domcontentloaded"});
  expect(response?.status(),path).toBe(200);
  await page.locator("main").waitFor();
}
async function fits(page:Page){
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth),page.url()).toBeLessThanOrEqual(1);
}

test.beforeEach(async({page})=>{
  page.setDefaultTimeout(9000);
  await page.route("**/*",r=>new URL(r.request().url()).hostname==="127.0.0.1"?r.continue():r.abort());
});

test("research layout, chronology and filtered links",async({page})=>{
  test.setTimeout(90000);
  await open(page,route);
  test.skip(!await page.locator(".rp-reading article").count()&&!process.env.SIRAT_RELEASE_CHECK,"Needs the licensed reading edition");
  for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:880});
    for(const path of ["?path=household&step=1","?view=compare&study=ghadir-khumm","?view=explore&event=event-9","?view=path","?q=٣:٦١"]){
      await open(page,route+path);
      await expect(page.locator(".rp h1")).toBeVisible();
      await fits(page);
    }
  }
  await open(page,route+"?view=explore");
  await page.getByRole("combobox",{name:"Follow a person",exact:true}).selectOption("husayn");
  await page.getByRole("button",{name:"Show events"}).click();
  await expect(page.getByRole("heading",{name:"Karbala",exact:true})).toBeVisible();
  await expect(page.locator('.rp-timeline nav[aria-label="Select an event"] a')).toHaveCount(1);
  await open(page,route+"?view=compare&study=mubahilah");
  await page.getByRole("searchbox",{name:"Find a study"}).fill("٣:١٥٩");
  await expect(page.locator('.rp-picker select')).toHaveValue("context-3-159");
  await page.getByRole("button",{name:"Compare",exact:true}).click();
  await expect(page).toHaveURL(/study=context-3-159/);
  await page.getByRole("link",{name:"Quran only",exact:true}).click();
  await expect(page.locator("#weigh .rp-overline")).toContainText("Filtered view");
  await expect(page.locator(".rp-pair section")).toHaveCount(2);
  await page.reload();
  await expect(page.locator("#weigh .rp-overline")).toContainText("Quran only");
});

test("browser-only history, bookmarks and notes",async({page})=>{
  test.setTimeout(60000);
  await page.setViewportSize({width:390,height:844});
  await open(page,route+"?path=household&step=1");
  test.skip(!await page.locator(".rp-reading article").count()&&!process.env.SIRAT_RELEASE_CHECK,"Needs the licensed reading edition");
  expect(await page.evaluate(()=>localStorage.getItem("sirat:recent:v1"))).toBeNull();
  await page.getByRole("link",{name:"My path",exact:true}).first().click();
  await page.getByRole("button",{name:"Remember my place"}).click();
  await expect(page.getByText("Reading history is on for this browser.")).toBeVisible();
  await open(page,route+"?path=household&step=1");
  await page.locator(".rp-next a").last().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".rp-reading h2")).toHaveText("Who is addressed?");
  const mark=page.getByRole("button",{name:"Bookmark Quran 33:33"});
  await mark.click();
  await expect(mark).toHaveAttribute("aria-pressed","true");
  await open(page,route+"?view=path");
  await expect(page.getByRole("link",{name:/Resume · The Household · 2/})).toBeVisible();
  await page.getByText("Add a note",{exact:true}).click();
  await page.getByLabel("Private note").fill("Check the family report");
  await page.getByRole("button",{name:"Save note"}).click();
  await expect(page.getByText("Note saved in this browser.")).toBeVisible();
  await page.reload();
  await page.getByText("Read or edit note").click();
  await expect(page.getByLabel("Private note")).toHaveValue("Check the family report");
  await page.getByRole("link",{name:"Quran 33:33",exact:true}).click();
  await expect(page.locator("#verse-33-33")).toBeVisible();
  await fits(page);
  await open(page,"/quran/2/#verse-2-255");
  await page.evaluate(()=>document.fonts.ready);
  // The sticky collection bar and the reading controls both remain above the verse.
  const gap=()=>page.locator("#verse-2-255").evaluate(el=>{
    const controls=document.querySelector(".reader-settings")!;
    return el.getBoundingClientRect().top-controls.getBoundingClientRect().bottom;
  });
  await expect.poll(gap).toBeGreaterThanOrEqual(0);
  await expect.poll(gap).toBeLessThan(32);
  await expect.poll(()=>page.evaluate(()=>localStorage.getItem("sirat:recent:v1"))).toContain("surah=2&ayah=255");
  await page.keyboard.press("ArrowDown");
  await page.locator("#verse-2-256").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));
  await expect.poll(()=>page.evaluate(()=>localStorage.getItem("sirat:recent:v1"))).toContain("surah=2&ayah=256");
  await open(page,route+"?view=path");
  await page.getByRole("button",{name:"Turn off and erase history"}).click();
  await expect(page.getByRole("button",{name:"Remember my place"})).toBeVisible();
  expect(await page.evaluate(()=>localStorage.getItem("sirat:recent:v1"))).toBeNull();
  await expect(page.locator("#bookmarks li")).toHaveCount(1);
  await page.getByRole("button",{name:"Remove Quran 33:33"}).click();
  await expect(page.locator("#bookmarks li")).toHaveCount(0);
});

test("disabled browser storage leaves navigation usable",async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,"localStorage",{get(){throw new Error("Disabled")}}));
  await open(page,route+"?view=path");
  await page.getByRole("button",{name:"Remember my place"}).click();
  await expect(page.getByText(/Storage is unavailable/)).toBeVisible();
  await page.locator(".rp-head nav a").first().click();
  await expect(page.locator(".rp-lead h1")).toBeVisible();
});

test("direct and shared report locators are distinct from Quran references",async({page})=>{
  await open(page,route+"?q="+encodeURIComponent("١١/٢/٢٠/١"));
  test.skip(!await page.locator(".rp-hit").count()&&!process.env.SIRAT_RELEASE_CHECK,"Needs the licensed reading edition");
  await expect(page.locator('.rp-hit a[href="https://thaqalayn.com/hadith/11/2/20/1"]')).toHaveCount(1);
  await expect(page.locator('.rp-hit a[href*="study=context-2-30"]')).toHaveCount(1);
  await open(page,route+"?q=2404d");
  await expect(page.locator(".rp-hit a").first()).toHaveAttribute("href","/turath/reports/muslim-2404d/");
  await open(page,route+"?q=3:61");
  await expect(page.locator(".rp-hit a").first()).toHaveAttribute("href","/quran/?surah=3&ayah=61");
  await open(page,route+"?view=compare&study=missing");
  await expect(page.locator(".rp-pair")).toHaveCount(0);
  await expect(page.getByText(/This study is unavailable/)).toBeVisible();
});
