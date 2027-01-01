import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {mainWords} from "../../apps/web/lib/words";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import {validUpdates} from "../../apps/web/lib/research-updates";
import {createHash} from "node:crypto";

const changes=validUpdates(updates,catalogue);
const editions=catalogue.map(e=>{
 const u=changes.find(x=>x.id===e.id);
 return u?{...e,digest:createHash("sha256").update(JSON.stringify(u)).digest("hex"),issued:u.issued,analysis:{...e.analysis,...u.analysis}}:e;
});
const studies=editions.map(e=>{
 const [surah,ayah]=e.verse.split(":").map(Number);
 return {id:e.id,surah,ayah,scope:e.claim,title:e.question,review:"pending",method:e.method,
   references:e.citations.map(r=>({...r,question:r.work}))};
});
test.use({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
test("all word studies, both directions of text and the paired reading work on phone and desktop",async({page})=>{
 test.setTimeout(300000);
 const errors:string[]=[];
 page.on("pageerror",e=>errors.push(e.message));
 await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
 const audit=async()=>{
   const a=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
   expect(a.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([]);
 };
 await page.goto("/mizan/");
 await expect(page.locator(".dl-counts")).toContainText("95 Findings");
 await page.locator(".dl-scope summary").tap();
 await expect(page.locator(".dl-scope")).toContainText("34 verse studies and 50 further questions");
 await page.locator(".dl-filter summary").tap();
 for(const [name,count] of [["Original debates",16],["Verse studies",34],["Additional questions",50]] as const){
   await page.getByLabel("Study area").selectOption(name);
   await expect(page.locator(".directory-actions")).toContainText("of "+count+" studies");
 }
 await page.getByRole("button",{name:"Clear filters"}).tap();
 await page.getByRole("button",{name:"5 Open"}).tap();
 await expect(page.locator(".study-directory li")).toHaveCount(5);
 await page.reload();
 await expect(page.locator(".study-directory li")).toHaveCount(5);
 await page.getByRole("button",{name:"Clear filters"}).tap();
 await page.getByLabel("Find a topic or verse").fill("anfusana");
 await page.locator('.study-directory h3 a[href="/mizan/mubahilah/"]').tap();
 await page.getByRole("combobox",{name:"Study material"}).selectOption("Words");
 await expect(page.locator(".dl-pane")).toContainText("ن ف س");
 await page.locator(".dl-pane summary").tap();
 await expect(page.locator(".dl-pane section")).toHaveCount(2);
 await audit();
 await page.getByRole("link",{name:"Open word study →"}).tap();
 await page.getByRole("button",{name:/^Bookmark Dalālah/}).tap();
 await expect(page.getByRole("button",{name:/^Bookmark Dalālah/})).toHaveAttribute("aria-pressed","true");
 await expect(page.locator(".dl-context > div")).toHaveCount(5);
 await expect(page.locator('.dl-context a[href*="wordmorphology"]')).toHaveCount(3);
 await page.locator(".dl-article .dl-way a").last().tap();
 await expect(page.locator("#weigh")).toBeInViewport();
 await audit();
 await page.goto("/dalalah/");
 await expect(page.locator(".dl-index a")).toHaveCount(mainWords.length);
 await page.getByRole("searchbox").fill("نَفْس");
 await expect(page.locator(".dl-index a")).toHaveCount(2);
 await page.getByRole("searchbox").fill("٣:٦١");
 await expect(page.locator(".dl-index a")).toHaveCount(2);
 await page.getByRole("button",{name:"Clear",exact:true}).tap();
 await expect(page.locator(".dl-groups a")).toHaveCount(100);
 await audit();
 for(const [id] of mainWords){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await page.locator("main details").evaluateAll(items=>items.forEach(item=>item.setAttribute("open","")));
   for(const width of [320,390,768,1440]){
     await page.setViewportSize({width,height:840});
     await page.evaluate(async()=>{await document.fonts.ready;await new Promise<void>(r=>requestAnimationFrame(()=>r()));});
     await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth),{message:id+" "+width}).toBeLessThanOrEqual(width);
   }
 }
 for(const [id,heading,source] of [
   ["fadak","What did Solomon inherit from David?","https://thaqalayn.com/hadith/7/2/12/1"],
   ["context-19-6","Could the two clauses of Zechariah's prayer mean different kinds of inheritance?","https://quran.ksu.edu.sa/tafseer/tabary/sura19-aya6.html"],
   ["manzilah","Does a supporting minister also become a successor?","https://thaqalayn.com/hadith/28/1/30/1"],
   ["twelve-successors","What does the Quran's rare title naqīb add to the comparison?","https://thaqalayn.com/hadith/1/4/126/18"]
 ]){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByRole("heading",{name:heading,exact:true})).toBeVisible();
   await expect(page.locator(`.dl-witnesses a[href="${source}"]`)).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
 }
 for(const [id,heading,source,verse,word] of [
   ["kufa-letters","What must be verified before a consequential report is accepted?","https://quran.ksu.edu.sa/tafseer/tabary/sura49-aya6.html","49:6",8],
   ["siffin-responsibility","Does the word for transgression assign responsibility to every individual?","https://thaqalayn.com/hadith/12/1/1/270","49:9",9],
   ["selective-return","Does a gathered group imply a separate return before Resurrection?","https://quran.ksu.edu.sa/tafseer/katheer/sura27-aya83.html","27:83",6],
   ["companions-choice","Is covenant fidelity an identity, an action, or an unconditional guarantee?","https://sunnah.com/bukhari/56/22","33:23",4],
 ] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByRole("heading",{name:heading,exact:true})).toBeVisible();
   await expect(page.locator(`.dl-witnesses a[href="${source}"]`)).toBeVisible();
   await expect(page.locator(`.dl-context a[href*="location=(${verse}:${word})"]`)).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.getByRole("link",{name:/Close reading/})).toHaveAttribute("href","/quran/"+verse.replace(":","/")+"/#tafsir");
 }
 await page.goto("/dalalah/fadak/");
 await page.getByText("Further sources and challenges",{exact:true}).click();
 await page.getByRole("link",{name:/Compare Zechariah/}).click();
 await expect(page.getByRole("heading",{level:1})).toContainText("Zechariah");
 await page.goto("/explore/?word=وانفسنا");
 await expect(page.locator('nav[aria-label="Matching word studies"] a[href="/dalalah/mubahilah/"]')).toBeVisible();
 await page.goto("/mizan/occultation/");
 await expect(page.getByRole("link",{name:/^Next debate/}).first()).toHaveAttribute("href","/mizan/prophetic-choice/");
 expect(errors).toEqual([]);
});



test("scope word guides connect exact grammar, contrary witnesses and their original research questions",async({page})=>{
 for(const [id,verse,word,locator,claim] of [
  ["last-document","2:282",10,"https://sunnah.com/bukhari:4431","not an eyewitness"],
  ["temporary-marriage","4:24",23,"https://thaqalayn.com/hadith/5/3/94/3","anomalous 0/227"],
  ["divorce-home","65:1",14,"https://thaqalayn.com/hadith/6/2/28/5","revocable and irrevocable"],
  ["jesus-sign","43:61",3,"https://sunnah.com/muslim:156","unnamed commander"],
  ["route-blocked","4:97",12,"https://thaqalayn.com/hadith/2/1/164/1","reversed against the Arabic"],
 ] as const){
  await page.goto("/dalalah/"+id+"/");
  await expect(page.getByText("Extended word study · "+verse,{exact:true})).toBeVisible();
  await expect(page.locator('.dl-context a[href*="location=('+verse+':'+word+')"]')).toBeVisible();
  await expect(page.locator('.dl-witnesses a[href="'+locator+'"]')).toBeVisible();
  await expect(page.locator(".dl-witnesses")).toContainText(claim);
  await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
  await page.getByText("Further sources and challenges",{exact:true}).click();
  await expect(page.getByRole("link",{name:"Close reading · "+verse+" ↗"})).toHaveAttribute("href","/quran/"+verse.replace(":","/")+"/#tafsir");
 }
 await page.goto("/dalalah/hour-knowledge/");
 await page.getByText("Further sources and challenges",{exact:true}).click();
 await page.getByRole("link",{name:/Compare sudden arrival/}).click();
 await expect(page.getByRole("heading",{level:1})).toContainText("sudden arrival");
});

test("opening prayer and authority word guides lead to exact grammar and research",async({page})=>{
 test.setTimeout(120000);
 for(const [id,verse,word,heading] of [["straight-path", "1:6", 3, "What makes the path straight?"], ["context-1-5", "1:5", 4, "Does seeking help identify the source or exclude all means?"], ["context-1-7", "1:7", 3, "Does the verb of favour name its recipients?"], ["context-2-177", "2:177", 2, "How does the abstract noun become an ethical description?"], ["context-2-186", "2:186", 6, "What sort of nearness does the answer describe?"], ["context-3-159", "3:159", 19, "Who consults, who decides, and what is the subject?"], ["context-4-58", "4:58", 14, "Does the command to judge identify a specific officeholder?"], ["context-4-83", "4:83", 20, "What is being inferred and who can infer it?"], ["context-24-55", "24:55", 8, "What does the emphasized promise establish about its beneficiaries?"], ["succession", "26:214", 1, "Does a command to warn kin also confer an office?"], ["context-26-215", "26:215", 1, "What does lowering the wing say about leadership?"], ["context-53-4", "53:4", 5, "What does the passive verb qualify?"]] as const){
  await page.goto("/dalalah/"+id+"/");
  await expect(page.getByRole("heading",{name:heading,exact:true})).toBeVisible();
  await expect(page.locator('.dl-context a[href*="location=('+verse+':'+word+')"]')).toBeVisible();
  await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
  await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
  await page.getByText("Further sources and challenges",{exact:true}).click();
  await expect(page.getByRole("link",{name:"Close reading · "+verse+" ↗"})).toHaveAttribute("href","/quran/"+verse.replace(":","/")+"/#tafsir");
 }
});

