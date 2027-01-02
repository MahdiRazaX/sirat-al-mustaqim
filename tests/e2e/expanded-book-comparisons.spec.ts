import {test,expect} from "@playwright/test";
import originals from "../../apps/web/lib/turath-books.json";
import expanded from "../../apps/web/lib/phase2-books.json";
import comparisons from "../../apps/web/lib/passage-readings.json";

const cases=[
 ["saduq-one-god","https://sunnah.com/muslim:179a","independent eyewitnesses","2:255"],
 ["forty-repentance","https://sunnah.com/tirmidhi:3537","ḥasan gharīb","4:17"],
 ["risalat-al-huquq","https://sunnah.com/bukhari:6014","chain for the whole treatise","1:5"],
 ["hilli-imamate","https://sunnah.com/bukhari:7144","named weak judgment","4:59"],
 ["tabatabai-quran-islam","https://sunnah.com/bukhari:335","editorial connections","7:158"],
 ["subhani-hujurat","https://sunnah.com/bukhari:2704","not a fresh independent witness","49:9"],
 ["heart-yasin", "https://thaqalayn.com/hadith/1/3/14/3", "physical mechanism", "36:82"],
 ["qaraati-prayer-fatiha", "https://sunnah.com/bukhari:756", "different questions", "1:6"],
 ["sharaf-basmala", "https://sunnah.com/nasai:905", "textual alteration", "27:30"],
 ["khomeini-hamd", "https://thaqalayn.com/hadith/29/1/33/1", "different wording", "1:5"],
 ["tabatabai-separate-letters", "https://sunnah.com/tirmidhi:2910", "ḥasan ṣaḥīḥ gharīb", "29:1"],
 ["sobhanie-letters", "https://quran.com/3:1/tafsirs/en-tafisr-ibn-kathir", "argument from silence", "3:2"],
 ["leghaei-clear", "https://thaqalayn.com/hadith/1/4/22/3", "not a second explicit grade", "3:7"],
 ["pooya-baqarah", "https://sunnah.com/bukhari:4986", "post-Prophetic collection", "2:282"],
 ["howard-irshad", "https://thaqalayn.com/hadith/1/4/126/1", "not another historical eyewitness", "4:59"],
 ["howard-martyrdom", "https://al-islam.org/al-serat/vol-12-no-1-spring-1986/arabic-accounts-al-husayns-martyrdom-howard/arabic-accounts-al-husayns-martyrdom", "Shared underlying transmission", "49:6"],
 ["golpaygani-fadak", "https://sunnah.com/bukhari:4240", "distinct legal claims", "27:16"],
 ["khetia-fatima", "https://thaqalayn.com/hadith/1/4/130/5", "does not transmit each sentence", "49:6"],
 ["thaqalayn-versions", "https://sunnah.com/tirmidhi:3788", "not a second Companion witness", "3:103"],
 ["qurashi-hasan", "https://babelmadina.com/livre/irshad/124", "not the wording of the actual agreement", "49:9"],
 ["qurashi-zayn", "https://thaqalayn.com/hadith/2/1/32/2", "does not identify the audience or date", "16:125"],
 ["nahj-sermon-three", "https://sunnah.com/muslim:1823a", "not proof that everyone accepted", "42:38"],
 ["kermani-light", "https://thaqalayn.com/hadith/1/4/13/1", "one exclusive mapping", "64:8"],
 ["pooya-revelation", "https://sunnah.com/bukhari:2", "A shared verb does not equal a shared office", "16:68"],
 ["foroutan-prophethood", "https://thaqalayn.com/hadith/1/4/3/2", "majhūl", "42:51"],
 ["jafri-reason", "https://sunnah.com/bukhari:2", "not empirical proof", "2:3"],
 ["haqq-knowledge", "https://quran.com/26:193/tafsirs/en-tafisr-ibn-kathir", "without specifying a physical mechanism", "26:193"],
 ["pooya-unseen", "https://sunnah.com/bukhari:50", "not possession", "6:59"],
 ["golpaygani-unseen", "https://thaqalayn.com/hadith/39/2/31/19", "not two independent witnesses", "2:3"],
 ["mutahhari-unseen", "https://thaqalayn.com/hadith/2/1/14/5", "does not establish identical doctrines", "49:14"],
 ["bashvi-mubahalah", "https://sunnah.com/tirmidhi:2999", "selection in the encounter", "3:61"],
 ["qazwini-household", "https://sunnah.com/tirmidhi:3787", "contrary exegetical witness", "33:33"],
 ["rizvi-vicegerency", "https://thaqalayn.com/hadith/1/4/2/2", "theological necessity argument", "2:124"],
 ["jalali-household", "https://quran.com/33:33/tafsirs/en-tafisr-ibn-kathir", "shared tradition", "11:73"],
 ["masoud-cloak", "https://sunnah.com/tirmidhi:3787", "expanded wording", "33:33"],
 ["shahba-cloak", "https://sunnah.com/tirmidhi:3787", "complete compiler-to-Jābir chain", "33:33"],
 ["encyclopedia-household", "https://sunnah.com/muslim:2408a", "Zayd’s subsequent definition", "33:33"],
 ["tijani-imamate", "https://thaqalayn.com/hadith/1/4/2/2", "unnamed link", "2:124"],
 ["jafariyan-tahrif", "https://sunnah.com/bukhari:4987", "particular verse was deliberately altered", "4:46"],
 ["enquiries-transmission", "https://sunnah.com/bukhari:4986", "different immediate witnesses", "15:9"],
 ["ordoni-fadak", "https://thaqalayn.com/hadith/1/4/130/5", "same legal title", "59:6"],
 ["qurashi-baqir", "https://sunnah.com/muslim:1218a", "The two men named Jābir are different", "16:43"],
 ["qurashi-rida", "https://al-islam.org/sw/node/39221", "2 or 5 Ramaḍān", "12:55"],
 ["mutahhari-hudaybiyyah", "https://thaqalayn.com/hadith/8/1/503/1", "not independent Companion witnesses", "48:18"],
 ["azadari-forty", "https://sunnah.com/bukhari:1303", "not corroboration", "3:169"],
 ["qurashi-sadiq", "https://thaqalayn.com/hadith/7/6/1/1", "weak according to the prevalent opinion", "4:58"],
 ["qurashi-yazid", "https://sunnah.com/bukhari:7111", "not the Prophet personally naming Yazīd", "48:10"],
 ["amini-kazim", "https://thaqalayn.com/hadith/1/4/71/12", "not an independent witness", "2:124"],
 ["jawad-newborn", "https://thaqalayn.com/hadith/1/4/122/3", "not two independent witnesses", "19:12"],
 ["qurashi-hadi", "https://thaqalayn.com/hadith/1/4/123/7", "not necessarily the date of arrival", "49:6"],
 ["qurashi-askari", "https://najafdesertlibrary.com/book/تحف-العقول-عن-آل-الرسول-صلى-الله-عليه-وآله/v/1/p/497", "digital reference discrepancy", "4:58"],
 ["wofis-jawad", "https://thaqalayn.com/hadith/1/4/73/13", "confessional enumeration", "19:12"],
 ["rizvi-prophet", "https://sunnah.com/bukhari:3", "not sermon 192", "33:21"],
 ["sabouri-medina", "https://sunnah.com/bukhari:3698", "does not present a complete roster", "3:155"],
 ["light-within-practice","https://sunnah.com/bukhari:2620","not two chains of a single event","2:170"],
 ["makarem-belief","https://thaqalayn.com/hadith/2/1/51/1","does not itself provide a roster","9:119"],
 ["amini-just-leader","https://thaqalayn.com/hadith/1/1/0/21","not a demonstrated manuscript change","13:11"],
 ["amini-accounting","https://thaqalayn.com/hadith/2/1/203/2","not an independent immediate route","84:7"],
 ["shining-sun-abasa","https://sunnah.com/tirmidhi:3331","cannot establish ʿUthmān’s identity","80:1"],
 ["shomali-wilayah-witness","https://thaqalayn.com/hadith/1/4/9/4","not an exhaustive roster","4:41"],
 ["khalfan-physicians","https://sunnah.com/bukhari:5678","not a clinical trial","2:3"],
 ["nuri-names","https://sunnah.com/abudawud:4282","not a compilation of 182 independent chains","19:7"],

 ["bhanji-bees","https://sunnah.com/bukhari:5684","not automatically an exclusive biological classification","16:68"],
 ["leghaei-fingerprints","https://sunnah.com/bukhari:5684","not an empirical test","16:69"],
 ["sadr-mahdi","https://thaqalayn.com/hadith/27/1/28/14","locator discrepancy between editions","28:5"],
 ["yazdi-recognition","https://sunnah.com/muslim:1821a","not all twelve names","4:59"],
 ["hayat-light","https://thaqalayn.com/hadith/14/2/15/5","do not establish one exclusive mapping","24:35"],
 ["ayoub-husayn","https://sunnah.com/bukhari:4818","contrary exegetical witness","42:23"],
 ["hayat-mubahilah-days","https://sunnah.com/muslim:2404d","not a verified duration of the whole debate","3:61"],
 ["taff-ibn-sad","https://thaqalayn.com/hadith/2/1/72/3","not automatically provide three independent witnesses","49:6"],
 ["qazwini-ghadir","https://sunnah.com/tirmidhi:3713","not two independent Companion witnesses","5:67"],
 ["tawhid-speeches","https://sunnah.com/muslim:395a","different transmission and wording","10:31"],
 ["haqq-yaqin-routes","https://thaqalayn.com/hadith/1/4/64/3","not a demonstrated textual alteration","5:55"],
 ["qurashi-ali","https://sunnah.com/bukhari:4498","not independent eyewitness reports","2:178"],
 ["mutahhari-nahj","https://sunnah.com/muslim:1827","not a verified pre-Raḍī witness","4:58"],
 ["vittor-batin","https://thaqalayn.com/hadith/1/4/32/1","not identical to a report that names all twelve","35:32"],
] as const;

for(const width of [390,1440]){
 test("expanded book close readings, cited reports and reader backlinks at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  test.setTimeout(400000);
  await page.goto("/turath/books/?review=compared");
  await expect(page.getByLabel("Book comparison coverage")).toContainText("100 of 100 original and expanded book guides");
  await expect(page.locator(".tc-card")).toHaveCount(100);
  for(const [id,url,phrase,verse] of cases){
   await page.goto("/turath/reading/"+id+"/");
   const c=page.locator(".passage-comparison");
   await c.locator("summary").click();
   await expect(c.locator('a[href="'+url+'"]')).toBeVisible();
   await expect(c).toContainText(phrase);
   await expect(c).toContainText("Independent review pending");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await page.goto("/quran/"+verse.replace(":","/")+"/");
    await expect(page.locator('.ve-note a[href="/turath/reading/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}

for(const width of [390,1440]){
 test("Completed book comparison filter shows the exact empty state at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/books/");
  const nav=page.getByLabel("Filter book comparisons");
  await nav.getByRole("link",{name:"Without passage comparisons · 0"}).click();
  await expect(nav.getByRole("link",{name:"Without passage comparisons · 0"})).toHaveAttribute("aria-current","page");
  await expect(page.locator(".tc-card")).toHaveCount(0);
  const expected=[...originals,...expanded].filter(x=>!Object.hasOwn(comparisons.guides,x.id)).map(x=>x.id).sort();
  expect((await page.locator(".tc-card").evaluateAll(cards=>cards.map(c=>c.id))).sort()).toEqual(expected);
  await page.locator("#tc-lookup").fill("Ultimate Questions in Philosophy of Religion");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page).toHaveURL(/review=uncompared/);
  await expect(page.locator(".tc-card")).toHaveCount(0);
  await expect(page.getByText("Every original and expanded book guide now has a selected passage comparison.",{exact:false})).toBeVisible();
  await page.getByRole("link",{name:"Clear search"}).click();
  await expect(page.locator(".tc-card")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.getByRole("link",{name:"Browse all book comparisons"}).click();
  await expect(page.locator(".tc-card")).toHaveCount(100);
  await page.locator("#tc-lookup").fill("Ultimate Questions in Philosophy of Religion");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await page.locator("#leghaei-fingerprints").getByRole("link",{name:"Read alongside the Quran"}).click();
  await expect(page).toHaveURL(/turath\/reading\/leghaei-fingerprints/);
  await expect(page.locator(".passage-comparison")).toHaveCount(1);
 });
}
