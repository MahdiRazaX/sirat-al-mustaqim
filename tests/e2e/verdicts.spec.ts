import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import { additionalAssessments, groups } from "../../apps/web/lib/expanded";
import assessments from "../../apps/web/lib/assessments.json";
import reviews from "../../apps/web/lib/comparisons.json";
import { validUpdates } from "../../apps/web/lib/research-updates";

import {reassessments,works} from "../../apps/web/lib/reassessment";
const changes = validUpdates(updates,catalogue);
const editions = catalogue.map(row=>{
  const u = changes.find(item=>item.id===row.id);
  return u ? {...row,issued:u.issued,analysis:{...row.analysis,...u.analysis},
    digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")} : row;
});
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
  await page.getByRole("link",{name:"Original debates",exact:true}).tap();
  await expect(page.locator(".study-directory li")).toHaveCount(16);
  expect(problems).toEqual([]);
});

test("a revised study loses the former verdict until reviewed",async({page})=>{
  const changed=editions.map(e=>e.id==="thaqalayn"?{...e,digest:"b".repeat(64)}:e);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions:changed,heritage:[]}}));
  await page.goto("/mizan/thaqalayn/");
  await expect(page.getByText(/Verdict pending for this edition/)).toBeVisible();
  await expect(page.locator(".outcome,.comparison-panel,.evidence-review")).toHaveCount(0);
  await expect(page.locator(".evidence-desk")).toHaveCount(0);
});

test("phone filters open a scoped finding and connect both traditions to people and dates",async({page})=>{
  test.setTimeout(75000);
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/");
  await page.getByRole("button",{name:"Show all 100 studies"}).tap();
  const current=[...assessments,...additionalAssessments].filter(a=>editions.some(e=>e.id===a.id&&e.digest===a.digest));
  await expect(page.locator(".study-directory li")).toHaveCount(100);
  await expect(page.locator(".verdict-confidence")).toHaveCount(current.length);
  for(const edition of editions.filter(e=>!current.some(a=>a.id===e.id))){
    const row=page.locator(".study-directory li").filter({has:page.locator('h3 a[href="/mizan/'+edition.id+'/"]')});
    await expect(row).toContainText("Verdict pending for this edition.");
    await expect(row.locator(".verdict-confidence,.outcome-preview")).toHaveCount(0);
  }
  await page.locator(".dl-filter summary").tap();
  await page.getByLabel("Verdict confidence").selectOption("Limited");
  const limited=current.filter(a=>a.confidence==="Limited"||reassessments.get(a.id)?.outcome==="open").length;
  if(limited>20)await page.getByRole("button",{name:"Show all "+limited+" studies"}).tap();
  await expect(page.locator(".verdict-confidence")).toHaveCount(limited);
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
    await page.locator(".dl-filter summary").tap();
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
    await page.getByRole("button",{name:label,exact:true}).tap();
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
  await expect(page.locator(".outcome dt").first()).toHaveText("Argument A");
  await expect(page.locator(".scope-buttons button").first()).toBeFocused();
  await page.goto("/mizan/negotiation-terms/");
  await expect(page.locator(".two-readings h4")).toHaveCount(2);
  await expect(page.locator('a[href="/turath/history/#karbala"]')).toBeVisible();
  await fits();
});

test("phone users can narrow by subject, follow Husayn, and search the book index in both scripts",async({page})=>{
  await page.setViewportSize({width:360,height:800});
  await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/");
  await page.getByLabel("Subject",{exact:true}).selectOption("Karbala");
  await expect(page.locator(".study-directory li")).toHaveCount(10);
  await page.getByRole("button",{name:"Ashura and its aftermath"}).tap();
  await expect(page.locator(".study-directory li")).toHaveCount(5);
  await expect(page.locator(".outcome-preview").first()).toBeHidden();
  await page.getByRole("button",{name:"Show argument summaries"}).tap();
  await expect(page.locator(".outcome-preview").first()).toBeVisible();
  await page.locator('.study-directory h3 a[href="/mizan/water-order/"]').tap();
  await page.locator('.reassessment a[href="/turath/readings/#husayn"]').tap();
  await expect(page.locator('#husayn a[href="https://sunnah.com/tirmidhi:3775"]')).toBeVisible();
  await expect(page.locator('#husayn a[href="https://thaqalayn.com/hadith/24/2/14/11"]')).toBeVisible();
  const input=page.getByLabel("Book, topic or verse");
  await expect(page.locator("#books details")).toHaveCount(works.length);
  await input.fill("الميزان ٢:٢٥٥");
  await expect(page.locator("#books details")).toHaveCount(1);
  await expect(page.locator("#books article h3")).toHaveText(/2:255/);
  await input.fill("Tirmidhi 3775");
  await expect(page.locator("#books article")).toHaveCount(3);
  for(const url of ["https://sunnah.com/tirmidhi:3775","https://sunnah.com/ibnmajah:144","https://thaqalayn.com/hadith/24/2/14/11"]){
    await expect(page.locator('#books article a[href="'+url+'"]')).toBeVisible();
  }
  await expect(page.locator('#books article:has(a[href="https://sunnah.com/tirmidhi:3775"]) a[href="/mizan/kufa-court/"]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(a.violations).toEqual([]);
});

test("Mubahilah desk links both occasions, the four biographies and the verified assessment",async({page})=>{
  await page.route("**/api/research/source-preview/**",route=>route.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  await page.goto("/mizan/mubahilah/");
  const desk=page.locator(".evidence-desk");
  const material=desk.getByRole("combobox",{name:"Study material"});
  const reading=page.locator("#desk-reading");
  await expect(desk.getByRole("heading",{level:1})).toContainText("Mubāhalah");
  await expect(material).toHaveValue("Hadith");
  await expect(material.locator("option")).toHaveText(["Quran","Words","Tafsir","Hadith","Lives","Reasoning"]);
  await expect(page.locator(".site-header")).toBeVisible();
  await expect(page.locator(".collection-rail")).toBeHidden();
  await expect(reading.locator('a[href="https://sunnah.com/muslim/44/50"]')).toBeVisible();
  await expect(reading.locator('a[href="https://thaqalayn.com/hadith/1/4/64/1"]')).toBeVisible();
  await expect(desk.locator('.desk-credit a')).toHaveAttribute("href","/contribute/?study=mubahilah");
  await expect(desk.locator(".desk-insight")).toHaveAttribute("href","/turath/stories/mubahilah/#argument");
  await expect(desk.locator('a[href="/explore/cloak/"]')).toBeVisible();
  await material.selectOption("Tafsir");
  await expect(page).toHaveURL(/mubahilah\/\?pane=tafsir$/);
  await expect(reading).toContainText("Ibn Kathīr");
  await expect(reading).toContainText("An Enlightening Commentary");
  await material.selectOption("Lives");
  for(const id of ["muhammad","ali","fatima","hasan","husayn"]){
    await expect(reading.locator('a[href="/people/'+id+'/"]')).toBeVisible();
  }
  await expect(reading.locator('a[href="/turath/stories/mubahilah/"]')).toBeVisible();
  await material.selectOption("Quran");
  await expect(reading.locator('a[href="/explore/?ref=3:61"]')).toBeVisible();
  await material.selectOption({label:"Reasoning"});
  await reading.getByText("Test the evidence").tap();
  await expect(page).toHaveURL(/mubahilah\/\?pane=mizan#mubahilah-matrix$/);
  await expect(desk.locator(".verdict")).toBeInViewport();
  await page.setViewportSize({width:1180,height:880});
  await expect(page.locator(".site-header")).toBeVisible();
  const subjects=page.locator(".collection-rail .collection-subjects");
  await expect(subjects).toBeVisible();
  await expect(subjects.locator("details")).toHaveCount(7);
  await expect(subjects.locator("details a")).toHaveCount(100);
  const current=subjects.locator('details a[aria-current="page"]');
  await expect(current).toHaveAttribute("href","/mizan/mubahilah/");
  await expect(current).toBeHidden();
  await subjects.locator("summary.current-subject").tap();
  await expect(current).toBeVisible();
  const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(a.violations).toEqual([]);
});
