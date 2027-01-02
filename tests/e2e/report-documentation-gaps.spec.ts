import {test,expect} from "@playwright/test";
import {arabicReportChecks} from "../../apps/web/lib/arabic-report-checks";
const ids=["1-2-1-1","1-4-130-12","1-4-2-4","2-1-136-5","3-1-40-1","3-5-1-1","4-2-18-5","5-3-94-3","6-5-16-2","8-1-143-1","1-4-59-2","1-4-59-3","1-4-59-4","1-4-59-5","1-4-59-6","1-4-59-7"].map(x=>"thaqalayn-"+x);
for(const width of [390,1440])test("documentation gaps and new Arabic checks work at "+width,async({page})=>{
 test.setTimeout(190000);
 await page.setViewportSize({width,height:900});
 const path="/turath/reports/";
 await page.goto(path);
 const nav=page.getByRole("navigation",{name:"Documentation gaps"});
 await nav.getByRole("link",{name:"5 without mapped routes"}).click();
 await expect(page.locator("#reports-found")).toContainText("5 records");
 await expect(page.locator(".rr-list a")).toHaveCount(5);
 await page.locator('.rr-list a[href="/turath/reports/thaqalayn-32-1-156-3/"]').click();
 await expect(page.getByText("No chain has been mapped", {exact:false})).toBeVisible();
 await page.getByRole("link",{name:"Other records without mapped routes"}).click();
 await expect(page.locator("#reports-found")).toContainText("5 records");
 await nav.getByRole("link",{name:"0 without Arabic passage checks"}).click();
 await expect(page.locator("#reports-found")).toContainText("0 records");
 await expect(page.getByText("Every record in the current index has an Arabic passage check.")).toBeVisible();
 await nav.getByRole("link",{name:"46 without grade, chain-status or collection attribution"}).click();
 await expect(page.locator("#reports-found")).toContainText("46 records");
 await page.goto(path+"?q=4%3A58&tradition=Twelver+Shia&study=context-4-58");
 await expect(nav.getByRole("link",{name:"0 without Arabic passage checks"})).toHaveAttribute("href",/q=4%3A58&study=context-4-58&tradition=Twelver\+Shia&level=missing-passages/);
 for(const id of ids){
  const check=arabicReportChecks.get(id)!;
  await page.goto(path+"?q="+encodeURIComponent(check.locator)+"&level=passages");
  await page.locator('.rr-list a[href="'+path+id+'/"]').click();
  const panel=page.getByRole("region",{name:"Arabic wording check"});
  await expect(panel).toContainText(check.locator);
  await expect(panel).toContainText(check.finding);
  await expect(panel.getByRole("link",{name:"Checked source edition"})).toHaveAttribute("href",check.source);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});

const more=["bukhari-1","bukhari-1417","bukhari-338","bukhari-53","bukhari-5507","bukhari-6491","bukhari-7219","bukhari-4400","bukhari-4339","bukhari-3461","bukhari-2587","bukhari-3698","bukhari-3456","bukhari-4596","bukhari-4154","thaqalayn-2-1-72-3","thaqalayn-2-1-164-1","thaqalayn-8-1-66-1","thaqalayn-1-4-108-7","thaqalayn-2-2-34-1","thaqalayn-3-1-40-4","thaqalayn-1-3-23-6","thaqalayn-10-4-91-1","thaqalayn-3-4-2-15","thaqalayn-1-3-2-4","thaqalayn-1-3-10-9","thaqalayn-1-3-10-10","thaqalayn-2-1-139-9","thaqalayn-9-4-2-7","thaqalayn-29-1-32-8","thaqalayn-29-1-79-1","thaqalayn-29-1-26-2","thaqalayn-28-1-30-1","thaqalayn-12-1-1-270","thaqalayn-34-1-59-1","thaqalayn-43-2-7-12","muslim-1406d","muslim-1823","muslim-2404a","muslim-2404b","muslim-2699a","muslim-686a","muslim-193a","muslim-2704a","muslim-1827","muslim-2808a","abudawud-3646"];
for(const offset of [0,16,32])for(const width of [390,1440])test("new Arabic witness checks "+offset+" can be searched and opened at "+width,async({page})=>{
 test.setTimeout(190000);
 await page.setViewportSize({width,height:900});
 for(const id of more.slice(offset,offset+16)){
  const check=arabicReportChecks.get(id)!;
  await page.goto("/turath/reports/?q="+encodeURIComponent(check.locator)+"&level=passages");
  await page.locator('.rr-list a[href="/turath/reports/'+id+'/"]').click();
  const panel=page.getByRole("region",{name:"Arabic wording check"});
  await expect(panel).toContainText(check.locator);
  await expect(panel).toContainText(check.finding);
  await expect(panel.getByRole("link",{name:"Checked source edition"})).toHaveAttribute("href",check.source);
  if(check.alternate)await expect(panel.locator('a[href="'+check.alternate.url+'"]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});


for(const width of [390,1440])test("grading provenance and source-specific follow-through at "+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto("/turath/reports/");
 const nav=page.getByRole("navigation",{name:"Grading provenance"});
 for(const [label,count] of [["Named individual evaluation",97],["Collection attribution only",98],["Chain characterization only",3],["Non-selection only",3],["Narrator evaluation only",1],["No individual grade recorded",42]] as const){
  await nav.getByRole("link",{name:count+" · "+label,exact:true}).click();
  await expect(page.locator("#reports-found")).toContainText(count+(count===1?" record":" records"));
  await expect(page.locator(".rr-list a").first()).toContainText(label);
 }
 for(const [q,id,locator] of [["1/4/2/4","thaqalayn-1-4-2-4","p. 286"],["1/4/52/1","thaqalayn-1-4-52-1","p. 141"],["1/4/13/5","thaqalayn-1-4-13-5","p. 358"],["2/1/47/3","thaqalayn-2-1-47-3","p. 122"],["144","ibnmajah-144","no. 118"]]){
  await page.goto("/turath/reports/?level=named-grade&q="+encodeURIComponent(q));
  await page.locator('.rr-list a[href="/turath/reports/'+id+'/"]').click();
  const panel=page.getByRole("region",{name:"Grading provenance"});
  await expect(panel).toContainText("Named individual evaluation");
  await expect(panel.getByRole("link",{name:new RegExp(locator.replace(".","\\."))})).toBeVisible();
  await expect(panel).toContainText("not an independent authentication");
  await expect(panel.getByRole("link",{name:"Other records in this grading category"})).toHaveAttribute("href","/turath/reports/?level=named-grade#reports-found");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 }
});
