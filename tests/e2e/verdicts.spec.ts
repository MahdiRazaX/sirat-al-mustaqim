import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import { additionalAssessments, groups } from "../../apps/web/lib/expanded";
import assessments from "../../apps/web/lib/assessments.json";
import reviews from "../../apps/web/lib/comparisons.json";
import { validUpdates } from "../../apps/web/lib/research-updates";

const changes = validUpdates(updates,catalogue);
const editions = catalogue.map(row=>{
  const u = changes.find(item=>item.id===row.id);
  return u ? {...row,issued:u.issued,analysis:{...row.analysis,...u.analysis},
    digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")} : row;
});
const active=[...assessments,...additionalAssessments].filter(a=>editions.some(e=>e.id===a.id&&e.digest===a.digest));
const studies = editions.map(e=>{
  const [surah,ayah] = e.verse.split(":").map(Number);
  return {id:e.id,surah,ayah,title:e.question,scope:e.claim,review:"pending",method:e.method,
    references:e.citations.map(r=>({...r,question:r.work}))};
});

test.use({viewport:{width:320,height:760},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
test("the 16 verdicts, two readings and three tests are accessible from the phone directory", async ({page})=>{
  test.setTimeout(75000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/verdicts/");
  await expect(page.locator(".study-directory li")).toHaveCount(16);
  const problems:string[]=[];
  page.on("pageerror",e=>problems.push(e.message));
  const verify=async()=>{
    const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect(a.violations).toEqual([]);
  };
  await verify();
  await page.locator(".directory-search input").fill("Ghadir");
  await page.locator(".study-directory li h3 a").first().tap();
  await expect(page.locator(".verdict")).toBeVisible();
  for (const item of reviews) {
    await page.goto("/mizan/"+item.id+"/");
    const edition=editions.find(e=>e.id===item.id)!;
    if(edition.digest!==item.digest) {
      await expect(page.getByText(/Verdict pending for this edition/)).toBeVisible();
      await expect(page.locator(".outcome")).toHaveCount(0);
      continue;
    }
    await expect(page.locator(".outcome dd")).toHaveText([item.winner,item.loser]);
    await expect(page.locator(".verdict .position-note")).toHaveText(item.alignment);
    await page.locator(".evidence-review summary").tap();
    await expect(page.locator(".evidence-review dt")).toHaveCount(5);
    await expect(page.locator(".two-readings section")).toHaveCount(2);
    await expect(page.locator(".comparison-panel h3")).toHaveCount(3);
    await expect(page.locator(".proof-list li")).toHaveCount(item.refs.length+1);
    await expect(page.locator(".comparison-links a")).toHaveCount(item.links.length);
    await expect(page.locator(".verdict")).toContainText(edition.analysis.challenge);
    await expect(page.locator(".verdict")).toContainText(edition.analysis.test);
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),item.id).toBeLessThanOrEqual(1);
    if(item.id==="succession")await verify();
  }
  await page.getByRole("link",{name:"All 16 verdicts",exact:true}).tap();
  await expect(page.locator(".study-directory li")).toHaveCount(16);
  expect(problems).toEqual([]);
});

test("a revised study loses the former verdict until reviewed",async({page})=>{
  const changed=editions.map(e=>e.id==="thaqalayn"?{...e,digest:"b".repeat(64)}:e);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions:changed,heritage:[]}}));
  await page.goto("/mizan/thaqalayn/#thaqalayn-view-shia");
  await expect(page.getByText(/Verdict pending for this edition/)).toBeVisible();
  await expect(page.locator("#thaqalayn-sources")).toBeVisible();
  await expect(page.locator(".outcome,.comparison-panel,.evidence-review")).toHaveCount(0);
});

test("phone filters open a scoped finding and connect both traditions to people and dates",async({page})=>{
  test.setTimeout(75000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/");
  await expect(page.locator(".verdict-confidence")).toHaveCount(active.length);
  await page.getByLabel("Verdict confidence").selectOption("Limited");
  await expect(page.locator(".verdict-confidence")).toHaveCount(active.filter(a=>a.confidence==="Limited").length);
  await page.locator('a[href="/mizan/fadak/#fadak-criteria"]').tap();
  await expect(page.locator(".evidence-review dd").first()).toBeVisible();
  await expect(page.locator(".prior-title")).toContainText("Unresolved");
  const audit=async()=>{
    await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
    const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect(a.violations).toEqual([]);
  };
  await audit();
  await page.locator(".prior-title a").first().tap();
  await expect(page).toHaveURL(/turath\/history\/#fadak/);
  await expect(page.locator(".historical-account")).toHaveCount(5);
  await expect(page.locator(".history-readings section")).toHaveCount(10);
  await expect(page.locator("#fadak .history-variants a")).toHaveCount(2);
  await audit();
  await page.locator('#fadak a[href="/people/fatima/"]').tap();
  await expect(page.locator("h1")).toContainText("Fāṭimah");
  await page.getByText("632 · The dispute over Fadak").tap();
  await expect(page).toHaveURL(/timeline\/#event-fadak/);
  await expect(page.locator(".timeline article")).toHaveCount(12);
  await audit();
});

test("all related verse findings open individually at phone width",async({page})=>{
  test.setTimeout(120000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  for(const item of assessments.filter(a=>a.id.startsWith("context-"))){
    await page.goto("/mizan/"+item.id+"/#"+item.id+"-criteria");
    if(!active.some(a=>a.id===item.id)){
      await expect(page.locator(".pending-label")).toBeVisible();
      await expect(page.locator(".outcome,.evidence-review")).toHaveCount(0);
      continue;
    }
    await expect(page.locator(".evidence-review summary")).toContainText(item.confidence);
    await expect(page.locator(".evidence-review dd").last()).toBeVisible();
    await expect(page.locator(".tafsir > div")).toHaveCount(2);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),item.id).toBeLessThanOrEqual(1);
  }
});

test("five study areas and every succession evidence view work by touch",async({page})=>{
  test.setTimeout(90000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  const fits=async()=>expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  for(const section of ["turath","mizan"]){
    await page.goto("/"+section+"/");
    for(const group of groups){
      await page.getByLabel("Study area").selectOption(group);
      await expect(page.locator(".study-directory li")).toHaveCount(10);
      await fits();
    }
  }
  await page.getByLabel("Study area").selectOption(groups[0]);
  await page.locator('.study-directory h3 a[href="/mizan/prophetic-choice/"]').tap();
  await expect(page.locator(".succession-path h4 a")).toHaveCount(10);
  await expect(page.locator(".evidence-review")).toContainText("Limited confidence");
  await fits();
  for(const [label,state] of [["Quran only","open"],["Sunni sources","same"],["Twelver Shia sources","reversed"],["Authenticated reports","open"]]){
    await page.getByLabel("Evidence to consider",{exact:true}).filter({visible:true}).selectOption({label});
    await expect(page.locator(".subset-result")).toHaveAttribute("data-outcome",state);
    await expect(page.locator(".scope-buttons [aria-pressed=true]")).toHaveText(label);
    await expect(page.locator(".comparison-panel,.study-columns,.evidence-review")).toHaveCount(0);
    await expect(page.locator(".outcome dt").first()).toHaveText(state==="open"?"Argument A":state==="same"?"Winner":"Loser");
    const sources=page.locator(".filtered-sources");
    if(label==="Quran only")await expect(sources.getByRole("link")).toHaveCount(8);
    if(state==="reversed")await expect(sources.locator("li > span").first()).toHaveText("Twelver Shia");
    if(label==="Authenticated reports")await expect(sources).toContainText("Al-Majlisī");
    await fits();
  }
  const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(a.violations).toEqual([]);
  await page.getByRole("button",{name:"Return to all evidence"}).tap();
  await expect(page.locator(".outcome dt").first()).toHaveText("Winner");
  await expect(page.locator(".scope-select select")).toBeFocused();
  await page.goto("/mizan/negotiation-terms/");
  await expect(page.locator(".two-readings h4")).toHaveCount(2);
  await expect(page.locator('a[href="/turath/history/#karbala"]')).toBeVisible();
  await fits();
});

test("mobile readers save, share, restore and clear a scoped debate",async({page,context})=>{
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button",{name:"Reading settings"}).tap();
  await page.getByRole("button",{name:"Dark",exact:true}).tap();
  await page.keyboard.press("Escape");
  await page.locator(".spotlight a").tap();
  await page.locator(".scope-select select").selectOption("shia");
  await expect(page.locator(".outcome dt").last()).toHaveText("Winner");
  await page.getByRole("button",{name:"Save debate"}).tap();
  await page.getByRole("button",{name:"Share",exact:true}).tap();
  await expect(page.getByText("Summary and link copied.")).toBeVisible();
  const summary=await page.evaluate(()=>navigator.clipboard.readText());
  expect(summary).toContain("Filtered result · Twelver Shia sources");
  expect(summary).toContain("All evidence — The community retained a choice of ruler");
  expect(summary).toContain("#prophetic-choice-view-shia");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-appearance","Dark");
  await expect(page.locator(".subset-result")).toHaveAttribute("data-outcome","reversed");
  await page.locator(".desktop-nav a[href='/saved/']").tap();
  await expect(page.locator(".shelf-list a")).toHaveCount(2);
  await page.getByText("Clear reading history").tap();
  await expect(page.locator(".shelf-list a")).toHaveCount(1);
  await page.getByRole("button",{name:"Unsave debate"}).tap();
  await expect(page.locator(".shelf-list a")).toHaveCount(0);
  await page.getByRole("button",{name:"Sepia",exact:true}).tap();
  await expect(page.locator("html")).toHaveAttribute("data-appearance","Sepia");
  await page.getByRole("checkbox").uncheck();
  await page.goto("/mizan/ghadir-khumm/");
  await expect(page.locator(".verdict")).toBeVisible();
  await page.goto("/saved/");
  await expect(page.locator(".shelf-list a")).toHaveCount(0);
});

test("find a source by compiler, subject and grade, then follow people and events",async({page})=>{
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/turath/#archive");
  await page.getByLabel("Author or compiler").selectOption({label:"Al-Kulaynī"});
  await page.getByRole("combobox",{name:"Subject",exact:true}).selectOption("prophetic-choice");
  await page.getByRole("combobox",{name:"Assessment",exact:true}).selectOption("qualified");
  await expect(page.locator(".archive .report-list h3").first()).toContainText("Al-Kāfī");
  await page.getByRole("button",{name:"Clear filters"}).tap();
  const entries=page.locator(".archive .report-list > li");
  await expect(entries).toHaveCount(16);
  await page.getByRole("button",{name:/Show more records/}).tap();
  await expect(entries).toHaveCount(32);
  await page.goto("/search/?q=fadak");
  await page.locator(".search-discoveries a[href*='event-fadak']").tap();
  await page.getByRole("combobox",{name:"Year",exact:true}).selectOption("632");
  await page.getByRole("combobox",{name:"Person",exact:true}).selectOption("fatima");
  await expect(page.locator(".chronology article")).toHaveCount(1);
  await expect(page.locator("#event-fadak")).toBeVisible();
  await page.getByRole("button",{name:"Reset",exact:true}).tap();
  await expect(page.locator(".chronology article")).toHaveCount(12);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

test("an unavailable edition feed pauses the verdict until a successful retry",async({page})=>{
  let feedAvailable=false;
  await page.route("**/api/research/source-preview/**",route=>route.fulfill({
    json:{status:"staged",feedAvailable,studies,editions,heritage:[]}
  }));
  await page.goto("/mizan/");
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Verdicts are paused");
  await expect(page.locator(".outcome-preview")).toHaveCount(0);
  await expect(page.getByRole("link",{name:"Browse source records"})).toHaveAttribute("href","/turath/#archive");
  feedAvailable=true;
  await page.getByRole("button",{name:"Retry source index"}).tap();
  await expect(page.locator(".study-directory ol li")).toHaveCount(editions.length);
  await expect(page.locator(".outcome-preview")).toHaveCount(active.length);
});

test("compare both traditions under one control and suppress stale comparisons",async({page})=>{
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/");
  await expect(page.locator(".collection-count b")).toHaveText([String(editions.length),String(active.length),String(editions.length-active.length)]);
  await page.goto("/mizan/prophetic-choice/");
  await page.locator(".compare-launch").tap();
  const panel=page.locator(".parallel");
  await expect(panel.locator(".parallel-grid h4")).toHaveText(["Sunni","Twelver Shia"]);
  await panel.getByRole("button",{name:"Side by side"}).tap();
  await expect(panel.locator(".parallel-grid")).toHaveClass(/split/);
  const columns=await panel.locator(".parallel-grid section").evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().x));
  expect(columns[1]).toBeGreaterThan(columns[0]);
  await panel.getByRole("button",{name:"Commentary"}).tap();
  await expect(panel.locator(".parallel-grid section").first()).toContainText("Ibn Kathīr");
  await expect(panel.locator(".parallel-grid section").last()).toContainText("Nūr al-Qurʾān");
  await panel.getByRole("button",{name:"Grades"}).tap();
  await expect(panel.locator(".parallel-grid")).toContainText("Al-Majlisī");
  await expect(panel.locator(".parallel-grid")).toContainText("Darussalam");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await panel.getByRole("link",{name:"Close comparison"}).tap();
  await expect(panel).toHaveCount(0);
  const pending=editions.find(e=>!active.some(a=>a.id===e.id));
  if(pending){
    await page.goto("/mizan/"+pending.id+"/#"+pending.id+"-compare");
    await expect(page.locator(".pending-label")).toBeVisible();
    await expect(page.locator(".parallel,.compare-launch")).toHaveCount(0);
  }
});

test("a guided journey keeps explicit progress and opens the next study",async({page})=>{
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/journeys/");
  await expect(page.locator(".reading-route")).toHaveCount(3);
  await expect(page.locator(".reading-route li")).toHaveCount(18);
  await page.locator("#imamate .main-action").tap();
  await expect(page.locator(".paired-verse")).toHaveCount(9);
  await expect(page.locator(".paired-verse .parallel-grid a")).toHaveCount(18);
  await expect(page.locator(".report-group a")).toHaveCount(13);
  const controls=page.getByRole("navigation",{name:"Reading journey",exact:true});
  await controls.getByRole("checkbox").check();
  await controls.getByRole("link",{name:"Next →"}).tap();
  await expect(page.locator(".journey-step").first()).toContainText("2 of 6");
  await page.goto("/journeys/#imamate");
  await expect(page.locator("#imamate .credit")).toContainText("1 of 6 read");
  await expect(page.locator("#imamate .main-action")).toHaveAttribute("href","/mizan/context-2-30/?journey=imamate");
  await page.getByRole("button",{name:"Reset this journey"}).tap();
  await expect(page.locator("#imamate .credit")).toContainText("0 of 6 read");
});

test("the event selector connects its person, debate and source links",async({page})=>{
  await page.goto("/timeline/");
  const rail=page.locator(".time-explorer");
  await rail.getByRole("button",{name:/632 · Saqifah/}).tap();
  await expect(rail.locator(".event-question")).toHaveAttribute("href","/mizan/prophetic-choice/");
  await expect(rail.locator('a[href="/people/ali/"]')).toHaveCount(1);
  await rail.getByRole("button",{name:"Later →"}).tap();
  await expect(rail.locator("h2")).toContainText("Fadak");
  await rail.getByRole("link",{name:"Event sources"}).tap();
  await expect(page).toHaveURL(/#event-fadak$/);
  await expect(page.locator("#event-fadak")).toBeFocused();
  await page.getByRole("combobox",{name:"Person",exact:true}).selectOption("fatima");
  await expect(rail.locator(".time-rail button")).toHaveCount(1);
  await expect(rail.getByRole("button",{name:"Later →"})).toBeDisabled();
});
