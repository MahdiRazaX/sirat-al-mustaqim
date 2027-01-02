import {paths,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";
import {expect,test} from "@playwright/test";
import {createHash} from "node:crypto";
import catalogue from "../../research/editions/catalogue.json";
import updates from "../../research/editions/updates.json";
import {validUpdates} from "../../apps/web/lib/research-updates";

for(const width of [320,390,1280,1440]){
 test("Read a dedicated prophetic comparison and preserve its limits at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/prophets/ishaq/");
  await page.locator('a[href="/prophets/husayn/?path=ishaq"]').click();
  const path=page.getByLabel("Reading path");
  await expect(path).toHaveValue("ishaq");
  await expect(page.getByRole("status")).toContainText("1 of 26 questions");
  await expect(page.locator(".hg-item")).toContainText("not two independent Companion witnesses");
  await expect(page.locator('.hg-item a[href="https://sunnah.com/ibnmajah:144"]')).toBeVisible();
  await expect(page.locator('.hg-item a[href="/quran/37/113/"]')).toBeVisible();
  await expect(page.locator('.hg-ranges')).toContainText("Quran passages");
  for(const [id,claim,href] of [
   ["adam","self-defence","https://thaqalayn.com/quran/5/28"],
   ["salih","not al-Ḥusayn","https://thaqalayn.com/quran/91/14"],
   ["lut","individual responsibility","https://quran.com/11:81/tafsirs/en-tafisr-ibn-kathir"],
   ["dhul-kifl","full page could not be opened","https://thaqalayn.com/quran/21/85"],
   ["alyasa","distinct from designation","https://thaqalayn.com/quran/6/86"]
  ] as const){
   await path.selectOption(id);
   await expect(page.locator(".hg-item")).toContainText(claim);
   await expect(page.locator('.hg-item a[href="'+href+'"]').first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await path.selectOption("shith");
  await expect(page.getByRole("status")).toContainText("0 of 26 questions");
  await expect(page.locator(".hg-pending")).toContainText("Open research question");
  await expect(page.locator('.hg-start a[href="/book/prophets/#shith"]')).toBeVisible();
  await page.getByRole("button",{name:"Show all"}).click();
  await expect(page.getByRole("status")).toContainText("26 of 26 questions");
  await expect(path.locator("option")).toHaveCount(32);
 });
}

for(const width of [320,390,768,1440]){
 test("Find a person and follow the evidence at "+width,async({page})=>{
  await page.setViewportSize({width,height:870});
  for(const url of ["/explore/?from=home&q=Qaim","/search/?q=Imam%20Mahdi"]){
   await page.goto(url);
   const people=page.getByRole("navigation",{name:"Matching biographies"});
   await expect(people.getByRole("link")).toHaveCount(1);
   await expect(people.getByRole("link")).toHaveAttribute("href","/timeline/household/mahdi/");
   await people.getByRole("link").click();
   await expect(page.locator("#hh-dates")).toContainText("255 AH");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}
test("timeline names the event and the person commemorated",async({page})=>{
 await page.goto("/timeline/imams/");
 for(const [id,occasion,text] of [["ali","ali-wounding","Wounding of Imam"],["ali","ali-passing","Passing of Imam"],["husayn","muslim-hani","Muslim ibn"],["husayn","habib-zuhayr","Ḥabīb and Zuhayr"],["sajjad","ashura","ʿĀshūrāʾ"]]){
  await expect(page.locator("#"+id+' a[href="/calendar/'+occasion+'/"]')).toContainText(text);
 }
});

for(const width of [320,390,768,1440]){
 test("Follow the verse, report and reading at "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  for(const path of ["/","/timeline/household/muhammad/","/book/imams/","/explore/awaited-sign/","/turath/reading/ziyarat-al-yasin/","/quran/67/30/","/turath/stories/karbala/","/turath/reading/report-24-2-71-1/"]){
   await page.goto(path);
   await page.evaluate(()=>document.fonts.ready);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(width);
  }
  // Public GitHub checkouts ship an empty edition. On a populated reader exercise the whole route.
  if(process.env.SIRAT_EMPTY_EDITION==="1"){
   await page.goto("/explore/awaited-sign/");
  }else{
   await page.goto("/quran/6/158/");
   await page.locator('main .vr-study a[href="/explore/awaited-sign/"]').first().click();
  }
  const back=page.locator('main a[href="/timeline/household/mahdi/#life-quran"]');
  await back.click();
  await expect(page.locator("#life-quran h2")).toContainText("Al-Qāʾim");
  await page.locator("#life-period-7 summary").click();
  await expect(page.locator('#life-period-7 a[href="https://thaqalayn.com/hadith/39/2/43/45"]')).toBeVisible();
 });
}

for(const width of [320,390,768,1440]){
 test("Find a commentary by verse at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".ve-groups a")).toHaveCount(448);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator("#taf-query").fill("٣:٦١");
  await page.locator(".ve-index form button").click();
  const item=page.locator(".ve-index ol li a");
  await expect(item).toHaveCount(1);
  await expect(item).toHaveAttribute("href","/quran/3/61/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await item.click();
   await expect(page.locator(".ve-note")).toBeVisible();
   await expect(page.locator(".ve-note")).toContainText("Nūr al-Qurʾān");
   await page.locator("button#hadith").click();
   await page.locator(".ve-tab:visible .ve-review").first().locator("summary").first().click();
   await expect(page.locator(".ve-tab:visible")).toContainText("Which witnesses overlap?");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}

for(const width of [320,390,768,1440]){
 test("Find a historical life in Arabic at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/people/");
  await expect(page.locator(".person-cards a")).toHaveCount(43);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator("#person-name").fill("عائشة");
  await page.locator(".person-index form button").click();
  await expect(page.locator(".person-cards a")).toHaveCount(1);
  await page.locator(".person-cards a").click();
  await page.locator("#period-3 summary").click();
  await expect(page.locator("#period-3")).toContainText("35:18");
  await expect(page.locator("#period-3 details a").first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}


for(const width of [320,390,768,1440]){
 test("Coverage panels stay readable on mobile and desktop at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  for(const [path,selector,terms] of [
   ["/book/stories/"," .fb-survey-summary",["share a Quran verse","proposals do not yet have an illustrated chapter","chapter overlaps still need a source-specific review"]],
   ["/turath/reports/"," .rr-audit",["close readings","selected transmission route"]],
   ["/calendar/"," .cal-audit",["linked citation","reported date variants"]]
  ] as const){
   await page.goto(path);
   const panel=page.locator(selector.trim());
   await expect(panel).toBeVisible();
   for(const term of terms)await expect(panel).toContainText(term);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Search the collection by topic, locator and Arabic at "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  await page.goto("/");
  const home=page.getByRole("search",{name:"Search the Quran research index"});
  await home.getByRole("searchbox").fill("Ghadir Khumm");
  await home.getByRole("searchbox").press("Enter");
  const records=page.getByRole("region",{name:"Matching collection records"});
  const study=records.getByRole("region",{name:"Mizan studies"});
  await expect(study.getByRole("link").first()).toHaveAttribute("href","/mizan/ghadir-khumm/");
  const input=page.locator("#verse-query");
  for(const [query,group,href] of [
   ["غدير خم","Mizan studies","/mizan/ghadir-khumm/"],
   ["2404d","Reports","/turath/reports/muslim-2404d/"],
   ["٢٤/٢/١٤/١٠","Reports","/turath/reports/thaqalayn-24-2-14-10/"]]){
   await input.fill(query);
   await input.press("Enter");
   await expect(records.getByRole("region",{name:group}).locator('a[href="'+href+'"]').first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await input.fill("Kamil al-Ziyarat");
  await page.locator(".fw-input button").click();
  await expect(records.getByRole("region",{name:"Books and works"}).getByRole("link")).toHaveCount(1);
  await expect(records.getByRole("region",{name:"Books and works"}).getByRole("link")).toContainText("Kāmil");
  await input.fill("999:999");
  await input.press("Enter");
  await expect(page.getByRole("status").filter({hasText:"Invalid Quran verse reference"})).toBeVisible();
  await expect(records).toHaveCount(0);
  await input.fill("zzzzzxqjqr");
  await input.press("Enter");
  await expect(records).toHaveCount(0);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await expect(page.getByText("0 matching verses across 0 surahs",{exact:false})).toBeVisible();
   await input.fill("نور");
   await input.press("Enter");
   await expect(page.getByText("36 matching verses across 23 surahs",{exact:false})).toBeVisible();
   await page.getByRole("navigation",{name:"Result pages"}).getByRole("link",{name:"Next →"}).click();
   await expect(page.getByRole("navigation",{name:"Result pages"})).toContainText("Page 2 of 6");
   await input.fill("٣:٦١");
   await input.press("Enter");
   await expect(page).toHaveURL(/\/quran\/3\/61\/$/);
  }
 });
}

for(const width of [320,1440]){
 test("Find the in-context guidance reading at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/?q=21%3A73");
  const result=page.locator(".ve-index ol li a");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href","/quran/21/73/#tafsir");
  await expect(result).toContainText("What does guidance by God’s command entail?");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await result.click();
   await expect(page.locator(".ve-note")).toContainText("marfūʿ");
   await expect(page.locator(".ve-note a[href='https://thaqalayn.com/hadith/1/4/15/1']")).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
 });
}

for(const width of [320,1440]){
 test("Follow an audited open story proposal at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/book/stories/");
  await page.locator(".fb-filters select").selectOption("audited");
  await expect(page.locator(".fb-survey ol>li")).toHaveCount(15);
  const row=page.locator("#garden");
  await expect(row).toContainText("Open proposal");
  await row.locator("summary").click();
  await expect(row).toContainText("Al-Majlisī calls it weak");
  await expect(row.locator("a[href='https://thaqalayn.com/hadith/3/5/45/3']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await row.locator("a[href='/quran/stories/garden-harvest/']").click();
  await expect(page.locator(".qs h1")).toContainText("The owners of the garden");
  await expect(page.locator(".qs a[href='/quran/68/24/#tafsir']")).toBeVisible();
  await page.locator(".qs a[href='/book/stories/#garden']").click();
  await expect(page).toHaveURL(/\/book\/stories\/#garden$/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}

for(const width of [320,390,1280,1440]){
 test("Compare calendar dates and source-specific language guides at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/calendar/prophet-birth/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await expect(compare.getByRole("link",{name:/12 Rabīʿ I/})).toHaveCount(1);
  await compare.getByRole("link",{name:/12 Rabīʿ I/}).click();
  await expect(page).toHaveURL(/event=mawlid-12/);
  const annual=page.getByRole("region",{name:"Annual calendar comparison"}).filter({hasText:"The reading records 12 Rabīʿ I"});
  await expect(annual).toContainText("The reading records 12 Rabīʿ I");
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:/Ṣaḥīḥ Muslim 1162e/})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await annual.getByRole("link",{name:/17 Rabi al-Awwal/}).click();
  await expect(page).toHaveURL(/\/calendar\/prophet-birth\/$/);
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("32:24");
  await page.locator('.dl-index a[href="/dalalah/context-32-24/"]').click();
  await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
  await expect(page.locator("main")).toContainText("recitation distinction, not a digital alteration");
  await expect(page.locator("main a[href='https://quran.ksu.edu.sa/tafseer/qortobi/sura32-aya24.html']")).toBeVisible();
  await expect(page.locator("#weigh")).toContainText("sufficient condition");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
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
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.goto("/dalalah/fadak/");
  await page.getByText("Further sources and challenges",{exact:true}).click();
  await page.getByRole("link",{name:/Compare Zechariah/}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("Zechariah");
  await page.goto("/dalalah/context-20-30/");
  await expect(page.locator('aside a[href="/dalalah/manzilah/"]')).toBeVisible();
  await page.locator('aside a[href="/dalalah/manzilah/"]').click();
  await expect(page.locator('aside a[href="/dalalah/context-20-30/"]')).toBeVisible();
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow the twelve-leader transmission comparison at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?study=twelve-successors&level=notes");
  const item=page.locator('a[href="/turath/reports/muslim-1821a/"]');
  await expect(item).toBeVisible();
  await item.click();
  await expect(page.locator(".rr-routes ol").first()).toContainText("Jābir ibn Samura");
  await expect(page.getByRole("region",{name:"Transmission audit"})).toContainText("later interpretation");
  // The comparison labels are rendered by the report's exact locator.
  const next=page.locator('details').filter({has:page.locator('a[href="/turath/reports/thaqalayn-1-4-126-18/"]')});
  await next.locator("summary").click();
  await next.locator('a[href="/turath/reports/thaqalayn-1-4-126-18/"]').click();
  await expect(page.locator("main")).toContainText("Unspecified link(s): marfūʿ");
  await expect(page.locator("main")).toContainText("Mirʾāt al-ʿuqūl 6/233");
  await expect(page.locator('a[href="https://thaqalayn.com/hadith/1/4/126/17"]')).toBeVisible();
  await expect(page.locator('#transmission-audit a[href="/quran/5/12/#tafsir"]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}

for(const width of [320,390,1280,1440]){
 test("Trace the Ghadīr and covenant source comparisons at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/?q=5%3A67");
  const item=page.locator(".ve-index ol li a");
  await expect(item).toHaveCount(1);
  await expect(item).toHaveAttribute("href","/quran/5/67/#tafsir");
  await expect(item).toContainText("general obligation or the Ghadīr announcement?");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await item.click();
   await expect(page.locator(".ve-note")).toContainText("does not cite 5:67");
   await expect(page.locator(".ve-note a[href='https://thaqalayn.com/hadith/1/4/64/4']")).toBeVisible();
   await expect(page.locator(".ve-note a[href='https://sunnah.com/bukhari:4612']")).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.goto("/quran/tafsir/?q=5%3A12");
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/5/12/#tafsir");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow the complaint and the separate Fadak evidence at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/book/stories/");
  await page.locator(".fb-filters select").selectOption("audited");
  const row=page.locator("#petition");
  await row.locator("summary").click();
  await expect(row).toContainText("majhūl (unknown)");
  await expect(row).toContainText("31 December 2026");
  await expect(row.locator("a[href='https://thaqalayn.com/hadith/1/4/130/5']")).toBeVisible();
  await expect(row.locator("a[href='https://sunnah.com/bukhari:3092']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await row.locator("a[href='/quran/stories/petition/']").click();
  await expect(page.locator(".qs h1")).toContainText("A woman brings her complaint");
  await expect(page.locator(".qs a[href='/quran/58/1/#tafsir']").first()).toBeVisible();
  await expect(page.locator(".qs a[href='/mizan/fadak/']")).toBeVisible();
  await page.locator(".qs a[href='/book/stories/#petition']").click();
  await expect(page).toHaveURL(/\/book\/stories\/#petition$/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 });
}

for(const width of [320,390,1280,1440]){
 test("Trace the trust, unity and Ghadīr comparison at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  for(const [ref,title,phrase,source] of [
   ["3:103","What is the rope of God","both converge at al-Aʿmash","https://sunnah.com/tirmidhi/49/187"],
   ["4:58","Returning trusts","does not expressly quote 4:58","https://thaqalayn.com/hadith/1/4/59/5"],
   ["5:3","The completion of religion","direct contrary evidence","https://sunnah.com/bukhari:45"],
   ["33:6","The Prophet’s precedence","Darussalam grades this route ḍaʿīf","https://sunnah.com/ibnmajah:116"]
  ]){
   await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
   const result=page.locator(".ve-index ol li a");
   await expect(result).toHaveCount(1);
   await expect(result).toContainText(title);
   await expect(result).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await result.click();
    await expect(page.locator(".ve-note")).toContainText(phrase);
    await expect(page.locator('.ve-note a[href="'+source+'"]')).toBeVisible();
    await expect(page.locator(".ve-note")).toContainText("Independent review pending");
    await expect(page.locator('.ve-note nav[aria-label="Continue this comparison"]')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   }
  }
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator('.ve-note a[href="/quran/5/3/#tafsir"]').click();
   await expect(page.locator(".ve-note h3")).toContainText("The completion of religion");
  }
 });
}


for(const width of [320,390,1280,1440]){
 test("Trust report reader, exact Arabic locator and contrary witness at "+width,async({page})=>{
  await page.setViewportSize({width,height:880});
  await page.goto("/turath/reports/?study=context-4-58&level=notes");
  await expect(page.locator('.rr-list a[href="/turath/reports/thaqalayn-1-4-59-7/"]')).toBeVisible();
  await page.getByRole("searchbox",{name:"Search reports"}).fill("١/٤/٥٩/٧");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator(".rr-list a").click();
  await expect(page.locator(".rr h1")).toContainText("Who gives the knowledge");
  await expect(page.locator(".rr-pair")).toContainText("not imām");
  await expect(page.locator(".rr")).toContainText("al-Behbūdī · ṣaḥīḥ");
  await expect(page.locator("#transmission-audit a[href='/quran/4/58/#tafsir']")).toBeVisible();
  const profile=page.locator("#transmission-audit a[href='/timeline/household/sadiq/']");
  await expect(profile).toBeVisible();
  await profile.click();
  await expect(page.locator(".hh-person h1")).toContainText("al-Ṣādiq");
  await page.goBack();
  await expect(page.locator(".rr h1")).toContainText("Who gives the knowledge");
  await expect(page.locator("#transmission-audit")).not.toContainText("Israelite covenant");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  const other=page.locator(".rr details").filter({hasText:"Ṣaḥīḥ al-Bukhārī · 4400"});
  await other.locator("summary").click();
  await other.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("neither narrates handing the key back nor quotes 4:58");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await page.locator("#transmission-audit a[href='/quran/4/58/#tafsir']").click();
    await expect(page.locator(".ve-note")).toBeVisible();
    await page.locator('.ve-note a[href="/turath/reports/?study=context-4-58&level=notes"]').click();
    await expect(page.locator('.rr-list a[href="/turath/reports/bukhari-4400/"]')).toBeVisible();
  }
 });
}


for(const width of [320,390,1280,1440]){
 test("Trace affection, conflicting exegesis and alternate Kamil witnesses at "+width,async({page})=>{
  await page.setViewportSize({width,height:870});
  await page.goto("/turath/reports/?q=42%3A23&level=notes");
  const record=page.locator('.rr-list a[href="/turath/reports/thaqalayn-8-1-66-1/"]');
  await expect(record).toBeVisible();
  await record.click();
  await expect(page.locator(".rr h1")).toContainText("four of the cloak");
  await expect(page.locator(".rr")).toContainText("15/221");
  await expect(page.locator("#transmission-audit a[href='/quran/42/23/#tafsir']")).toBeVisible();
  const rival=page.locator(".rr details").filter({hasText:"Ṣaḥīḥ al-Bukhārī · 4818"});
  await rival.locator("summary").click();
  await rival.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("contrary evidence");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator("#transmission-audit a[href='/quran/42/23/#tafsir']").click();
   await expect(page.locator(".ve-note")).toContainText("substantive contrary evidence");
   await expect(page.locator('.ve-note a[href="https://thaqalayn.com/hadith/8/1/66/1"]')).toBeVisible();
  }
  await page.goto("/turath/reports/");
  await page.getByRole("searchbox",{name:"Search reports"}).fill("٢٤/٢/١٤/١٢");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator(".rr-list a").click();
  await expect(page.locator(".rr-pair")).toContainText("No individual grade");
  await expect(page.locator("#transmission-audit a[href$='/p/117']")).toBeVisible();
  const family=page.locator(".rr details").filter({hasText:"Kāmil al-Ziyārāt · 24/2/14/13"});
  await family.locator("summary").click();
  await family.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("Naḍr ibn ʿAlī");
  const other=page.locator(".rr details").filter({hasText:"Tirmidhī · 3733"});
  await other.locator("summary").click();
  await other.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr")).toContainText("ḥasan gharīb; Darussalam · ḍaʿīf");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read four distinct narrative source comparisons at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/book/stories/");
  await page.locator(".fb-filters select").selectOption("audited");
  await expect(page.locator(".fb-survey ol>li")).toHaveCount(15);
  for(const [id,guide,phrase,source] of [
    ["two-gardens","two-gardens","dividing or sharing","https://thaqalayn.com/hadith/29/1/39/9"],
    ["qarun","qarun","family is adequately provided for","https://thaqalayn.com/hadith/4/1/7/2"],
    ["pharaoh-believer","pharaoh-believer","No direct quotation of 40:28 by Zaynab","https://sunnah.com/bukhari:3678"],
    ["pharaoh-wife","asiya","39:42, not 28:9 or 66:11","https://sunnah.com/bukhari:3433"],
  ]){
   const row=page.locator("#"+id);
   await row.locator("summary").click();
   await expect(row).toContainText(phrase);
   await expect(row.locator('a[href="'+source+'"]')).toBeVisible();
   await row.locator('a[href="/quran/stories/'+guide+'/"]').click();
   await expect(page.locator(".qs a[href='/book/stories/#"+id+"']")).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   await page.locator(".qs a[href='/book/stories/#"+id+"']").click();
   await expect(page).toHaveURL(new RegExp("/book/stories/#"+id+"$"));
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Distinguish base, filtered and cumulative assessments at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  // Public Git checkout has an empty licensed edition. Use its public research
  // catalogue and feed, not the licensed Quran snapshot, for the CI-only reader fixture.
  if(process.env.SIRAT_EMPTY_EDITION==="1"){
   const changes=validUpdates(updates,catalogue);
   const editions=catalogue.map(row=>{
    const u=changes.find(item=>item.id===row.id);
    return u?{...row,issued:u.issued,analysis:{...row.analysis,...u.analysis},
     digest:createHash("sha256").update(JSON.stringify(u)).digest("hex")}:row;
   });
   const studies=editions.map(e=>{
    const [surah,ayah]=e.verse.split(":").map(Number);
    return {id:e.id,surah,ayah,title:e.question,scope:e.claim,review:"pending",method:e.method,
     references:e.citations.map(r=>({...r,question:r.work}))};
   });
   await page.route("**/api/research/source-preview/**",r=>r.fulfill({json:{status:"staged",studies,editions,heritage:[]}}));
  }
  await page.goto("/mizan/");
  await expect(page.locator(".study-directory")).toContainText("edition-specific AI scale findings");
  await expect(page.locator(".study-directory").getByRole("link",{name:"Cumulative reviews",exact:true})).toHaveAttribute("href","/mizan/review/");
  await page.goto("/mizan/ghadir-khumm/");
  const matrix=page.locator("#ghadir-khumm-matrix");
  await expect(matrix).toContainText("Independent scholarly review pending");
  await expect(matrix.locator("[data-scale-scope]")).toContainText("Base scale · All evidence");
  await matrix.getByRole("button",{name:"Quran only",exact:true}).click();
  await expect(matrix.locator("[data-scale-scope=quran]")).toContainText("Filtered scale · Quran only");
  await expect(matrix.locator("[data-scale-scope=quran]")).toContainText("not the combined finding");
  await expect(matrix.locator(".subset-result")).toBeVisible();
  await matrix.getByRole("button",{name:"Return to all evidence"}).click();
  await expect(matrix.locator("[data-scale-scope=all]")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await expect(matrix.getByRole("link",{name:"Cumulative review of this question",exact:false})).toHaveAttribute("href","/turath/dossiers/ghadir-khumm/#review");
  await matrix.getByRole("link",{name:"Cumulative review of this question",exact:false}).click();
  await expect(page).toHaveURL(/\/turath\/dossiers\/ghadir-khumm\/#review$/);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await expect(page.locator("#review")).toContainText("Independent scholarly review pending");
   await expect(page.locator("#review")).toContainText("Cumulative AI review");
   await page.locator("#review").getByRole("link",{name:"Open the original scale and evidence filters",exact:false}).click();
   await expect(page).toHaveURL(/\/mizan\/ghadir-khumm\/#ghadir-khumm-matrix$/);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Read the Manzilah commentary in context at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Moses, Aaron and the Tradition of Rank"})});
  await expect(group.locator("a")).toHaveCount(4);
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  for(const [ref,phrase] of [
   ["7:142","Aaron’s deputyship"],["20:29","What does Moses request"],["20:30","A named brother"],["20:32","Sharing Moses’ affair"]
  ]){
   await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
   const result=page.locator(".ve-index ol li a");
   await expect(result).toHaveCount(1);
   await expect(result).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   await expect(result).toContainText(phrase);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await result.click();
    const note=page.locator(".ve-note");
    await expect(note).toBeVisible();
    await expect(note.getByRole("heading",{name:"Ibn Kathīr",exact:true})).toBeVisible();
    await expect(note.getByRole("heading",{name:"Nūr al-Qurʾān",exact:true})).toBeVisible();
    await note.locator("details summary").click();
    await expect(note.locator("details")).toContainText("almizan-"+ref.replace(":","-"));
    await expect(note.locator('a[href="/mizan/manzilah/"]')).toBeVisible();
    await expect(note).toContainText("Independent review pending");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Manzilah transmissions distinguish a common witness, the Jābir explanation and another claimed occasion at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?study=manzilah&level=notes");
  await expect(page.locator('.rr-list a[href="/turath/reports/thaqalayn-28-1-30-1/"]')).toBeVisible();
  await page.locator('.rr-list a[href="/turath/reports/thaqalayn-28-1-30-1/"]').click();
  await expect(page.locator(".rr h1")).toContainText("after death");
  await expect(page.locator(".rr")).toContainText("matrūk is a narrator assessment only");
  await expect(page.locator("#transmission-audit a[href='/quran/20/32/#tafsir']")).toBeVisible();
  const compare=page.locator(".rr details").filter({hasText:"Ṣaḥīḥ al-Bukhārī · Hadith 4416"});
  await compare.locator("summary").click();
  await compare.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr")).toContainText("Hearing confirmation; rest not repeated");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/turath/reports/");
  await page.getByRole("searchbox",{name:"Search reports"}).fill("٢٩/١/٣٢/٨");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator(".rr-list a").click();
  await expect(page.locator(".rr")).toContainText("Earlier event; witness not named");
  await expect(page.locator(".rr")).toContainText("No named individual hadith grade");
  const dissent=page.locator(".rr details").filter({hasText:"Ṣaḥīḥ al-Bukhārī · Hadith 4339"});
  await dissent.locator("summary").click();
  await dissent.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("does not mention ʿAlī’s restitution");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator("#transmission-audit a[href='/quran/7/142/#tafsir']").click();
   await expect(page.locator(".ve-note")).toContainText("Jābir’s attributed interpretation");
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Read inheritance evidence and separate title claims at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Inheritance and Fāṭimah’s Fadak claim"})});
  await expect(group.locator("a")).toHaveCount(3);
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  for(const [ref,id,phrase] of [["19:6","majma-19-6","Zechariah’s two inheritances"],["27:16","majma-27-16","What did Solomon inherit?"],["4:7","majma-4-7","Women’s shares"]]){
   await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
   const result=page.locator(".ve-index ol li a");
   await expect(result).toHaveCount(1);
   await expect(result).toContainText(phrase);
   await expect(result).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await result.click();
    const note=page.locator(".ve-note");
    await expect(note.getByRole("heading",{name:"Ibn Kathīr",exact:true})).toBeVisible();
    await expect(note.getByRole("heading",{name:"Nūr al-Qurʾān",exact:true})).toBeVisible();
    await note.locator("details summary").click();
    await expect(note.locator("details")).toContainText(id);
    await expect(note.locator('a[href="/timeline/household/fatima/"]')).toBeVisible();
    await expect(note.locator('a[href="/mizan/fadak/"]')).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow the remaining four open-proposal comparisons and exact verse anchors at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  for(const [id,ref,phrase,source] of [
   ["elephant","105:1","not automatically independent eyewitnesses","https://sunnah.com/bukhari:1832"],
   ["trench","85:7","not a complete allocation of responsibility","https://sunnah.com/muslim:49a"],
   ["runner","36:20","near-identical dialogue may reflect shared earlier material","https://sunnah.com/bukhari:6018"],
   ["coastal-town","7:164","report variant, not proof of deletion","https://sunnah.com/muslim:49a"],
  ]){
   await page.goto("/book/stories/");
   await page.locator(".fb-filters select").selectOption("open");
   await expect(page.locator(".fb-survey ol>li")).toHaveCount(15);
   const row=page.locator("#"+id);
   await row.locator("summary").click();
   await expect(row).toContainText(phrase);
   await expect(row.locator('a[href="'+source+'"]')).toBeVisible();
   await expect(row).toContainText("Independent review pending");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   await row.locator('a[href="/quran/stories/'+id+'/"]').click();
   await expect(page.locator('.qs a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]').first()).toBeVisible();
   await expect(page.locator(".qs a[href='/book/stories/#"+id+"']")).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await page.locator('.qs a[href="/quran/'+ref.replace(":","/")+'/"]').first().click();
    await expect(page.locator('a[href="/quran/stories/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Distinguish shared verses from chapter topical fit at "+width,async({page})=>{
  await page.setViewportSize({width,height:850});
  await page.goto("/book/stories/");
  await expect(page.locator(".fb-fit")).toHaveCount(38);
  await expect(page.locator(".fb-survey-summary")).toContainText("38 chapter links reviewed for topical fit");
  await page.getByLabel("Chapter links").selectOption("limited");
  await expect(page.locator(".fb-survey ol>li")).toHaveCount(10);
  await expect(page.locator("#ismail .fb-fit")).toContainText("Partial comparison");
  await expect(page.locator("#ismail .fb-fit")).toContainText("al-Ḥasan’s settlement");
  await expect(page.locator("#alyasa .fb-fit").filter({hasText:"Context only"})).toContainText("not al-Yasaʿ’s deeds");
  await expect(page.locator("#wall .fb-fit")).toContainText("minor’s property");
  await page.getByLabel("Search stories, people or verses").fill("38:48");
  await expect(page.locator(".fb-survey ol>li")).toHaveCount(2);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.locator("#alyasa .fb-fit").filter({hasText:"Directly relevant"}).locator("a").click();
  await expect(page).toHaveURL(/\/book\/alyasa-and-the-sign\/$/);
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow new promise, justice and future close readings at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  for(const [ref,phrase,link,id] of [
   ["49:6","Before accepting a report","https://sunnah.com/muslim:2771","almizan-49-6"],
   ["49:9","Reconciliation without erasing responsibility","https://sunnah.com/bukhari:2704","almizan-49-9"],
   ["19:54","Which Ismāʿīl","https://thaqalayn.com/ar/hadith/24/2/19/3",""],
   ["33:23","Covenant and conduct","https://najafdesertlibrary.com/tafsir/qummi/33/23","almizan-33-23"],
   ["27:83","A selective gathering","https://najafdesertlibrary.com/tafsir/qummi/27/83","almizan-27-83"],
   ["9:33","The mission’s promise","https://thaqalayn.com/hadith/39/2/55/16","almizan-9-33"],
  ]){
   await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
   const result=page.locator(".ve-index ol li a");
   await expect(result).toHaveCount(1);
   await expect(result).toContainText(phrase);
   await expect(result).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await result.click();
    const note=page.locator(".ve-note");
    await expect(note.getByRole("heading",{name:"Ibn Kathīr",exact:true})).toBeVisible();
    await expect(note.getByRole("heading",{name:"Nūr al-Qurʾān",exact:true})).toBeVisible();
    await expect(note.locator('a[href="'+link+'"]')).toBeVisible();
    if(id){
     await note.locator("details summary").click();
     await expect(note.locator("details")).toContainText(id);
    }
    await expect(note).toContainText("Independent review pending");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Justice and consultation: compare exact evidence and reciprocal verses at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  for(const group of ["Justice and impartial testimony","Consultation and authority"]){
   await expect(page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:group,exact:true})}).locator("a")).toHaveCount(2);
  }
  for(const [ref,phrase,link,related] of [
   ["4:135","Justice even against oneself","https://thaqalayn.com/hadith/2/1/66/9","/quran/5/8/#tafsir"],
   ["5:8","Justice despite hostility","https://sunnah.com/muslim:1623h","/quran/4/135/#tafsir"],
   ["3:159","Prophetic mercy and the scope of consultation","https://sunnah.com/tirmidhi:2822","/quran/42/38/#tafsir"],
   ["42:38","Mutual consultation and the question of succession","https://sunnah.com/bukhari:7207","/mizan/saqifah/"],
   ["2:30","Whom is God placing on earth?","https://thaqalayn.com/hadith/1/4/60/2","/quran/42/38/#tafsir"],
   ["24:55","When is the promise of security fulfilled?","https://thaqalayn.com/hadith/1/4/12/3","/quran/9/33/#tafsir"],
  ]){
   await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
   const result=page.locator(".ve-index ol li a");
   await expect(result).toHaveCount(1);
   await expect(result).toContainText(phrase);
   await expect(result).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await result.click();
    const note=page.locator(".ve-note");
    await expect(note.getByRole("heading",{name:"Ibn Kathīr",exact:true})).toBeVisible();
    await expect(note.getByRole("heading",{name:"Nūr al-Qurʾān",exact:true})).toBeVisible();
    await expect(note.locator('a[href="'+link+'"]')).toBeVisible();
    await note.locator("details summary").click();
    await expect(note.locator("details")).toContainText("almizan-"+ref.replace(":","-"));
    await expect(note.locator('a[href="'+related+'"]')).toBeVisible();
    await expect(note).toContainText("Independent review pending");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}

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
  await expect(page.getByText("91 reading records linked to 89 of 89 annual occasions")).toBeVisible();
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

for(const width of [320,390,1280,1440]){
 test("Compare the name variants and occultation reports at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/");
  await page.getByRole("searchbox",{name:"Search reports"}).fill("٢٢٣٠");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator('.rr-list a[href="/turath/reports/tirmidhi-2230/"]').click();
  await expect(page.locator(".rr-pair")).toContainText("does not contain the father's-name clause");
  const long=page.locator(".rr details").filter({hasText:"Sunan Abī Dāwūd · Hadith 4282"});
  await long.locator("summary").click();
  await long.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("material contrary evidence");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(5);
  await page.goto("/turath/reports/?q="+encodeURIComponent("١/٤/٨٠/٤")+"&level=notes");
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator('.rr-list a[href="/turath/reports/thaqalayn-1-4-80-4/"]').click();
  await expect(page.locator(".rr-pair")).toContainText("eighteen");
  await expect(page.locator(".rr-pair")).toContainText("twenty-eight");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/sadiq/']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/quran/12/90/#tafsir']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/turath/reports/thaqalayn-1-4-82-1/");
  await expect(page.locator(".rr-pair")).toContainText("not a directly attested separate route");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(4);
  await expect(page.locator("#transmission-audit a[href='/quran/13/39/#tafsir']")).toBeVisible();
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator("#transmission-audit a[href='/quran/13/39/#tafsir']").click();
   await expect(page.locator(".ve-note")).toContainText("duration of rule, not a date");
   await page.locator('.ve-note a[href="/turath/reports/abudawud-4285/"]').click();
   await expect(page.locator(".rr-pair")).toContainText("not the interval before the reappearance");
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow Najrān and religious authority comparisons at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Najrān, shared terms and the limits of obedience"})});
  await expect(group.locator("a")).toHaveCount(3);
  await page.locator("#taf-query").fill("٩:٣١");
  await page.locator(".ve-index form button").click();
  const match=page.locator(".ve-index ol li a");
  await expect(match).toHaveCount(1);
  await expect(match).toHaveAttribute("href","/quran/9/31/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await match.click();
   await expect(page.locator(".ve-note")).toContainText("verse itself names none");
   await page.locator('.ve-note a[href="/turath/reports/thaqalayn-1-2-18-3/"]').click();
  }else{
   await page.goto("/turath/reports/?q="+encodeURIComponent("١/٢/١٨/٣")+"&level=notes");
   await expect(page.locator("#reports-found")).toHaveText("1 record");
   await page.locator('.rr-list a[href="/turath/reports/thaqalayn-1-2-18-3/"]').click();
  }
  await expect(page.locator(".rr-pair")).toContainText("not a new immediate witness");
  await expect(page.locator("main")).toContainText("majhūl ka-l-ṣaḥīḥ");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/sadiq/']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/quran/9/31/#tafsir']")).toBeVisible();
  const other=page.locator(".rr details").filter({hasText:"Chapter 18 · Report 1"});await other.locator("summary").click();
  await other.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator(".rr-pair")).toContainText("not evidence of two independent immediate witnesses");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/turath/reports/muslim-2404d/");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(2);
  await expect(page.locator(".rr-pair")).toContainText("not independent Companion witnesses");
  await page.goto("/turath/reports/thaqalayn-29-1-79-1/");
  await expect(page.locator(".rr-pair")).toContainText("not another independent witness");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/rida/']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow conditional intercession and divine incomparability at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Intercession, divine incomparability and proclamation"})});
  await expect(group.locator("a")).toHaveCount(4);
  await page.locator("#taf-query").fill("٤٢:١١");
  await page.locator(".ve-index form button").click();
  const match=page.locator(".ve-index ol li a");
  await expect(match).toHaveCount(1);
  await expect(match).toHaveAttribute("href","/quran/42/11/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await match.click();
   await expect(page.locator(".ve-note")).toContainText("not an independent transmission");
   await page.locator('.ve-note a[href="/turath/reports/thaqalayn-9-4-2-7/"]').click();
  }else{
   await page.goto("/turath/reports/?q="+encodeURIComponent("٩/٤/٢/٧")+"&level=notes");
   await expect(page.locator("#reports-found")).toHaveText("1 record");
   await page.locator('.rr-list a[href="/turath/reports/thaqalayn-9-4-2-7/"]').click();
  }
  await expect(page.locator(".rr-pair")).toContainText("not an independent transmission");
  await expect(page.locator("main")).toContainText("muʿtabar");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/sadiq/']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/quran/42/11/#tafsir']")).toBeVisible();
  const other=page.locator(".rr details").filter({hasText:"Chapter 2 · Report 4"});
  await other.locator("summary").click();
  await other.getByRole("link",{name:"Read this record"}).click();
  await expect(page.locator("main")).toContainText("Mirʾāt 1/284");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/turath/reports/thaqalayn-1-3-10-10/");
  await expect(page.locator(".rr-pair")).toContainText("No autograph or independently dated letter");
  await expect(page.locator("main")).toContainText("ḍaʿīf");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/askari/']")).toBeVisible();
  await page.goto("/turath/reports/muslim-193a/");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(2);
  await expect(page.locator(".rr-pair")).toContainText("not two independent Companion witnesses");
  await page.goto("/turath/reports/thaqalayn-3-4-2-15/");
  await expect(page.locator("main")).toContainText("ṣaḥīḥ ʿalā al-ẓāhir");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/kazim/']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read six word studies through source, grammar and Mizan links at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  for(const [id,verse,pos,source,claim] of [
   ["context-4-135","4:135",6,"https://sunnah.com/muslim:1827","Root identity is not semantic identity"],
   ["context-5-8","5:8",15,"https://thaqalayn.com/hadith/2/1/136/5","Mirʾāt 10/298"],
   ["context-20-109","20:109",7,"https://thaqalayn.com/hadith/3/4/2/15","not a standing unconditional grant"],
   ["context-42-11","42:11",15,"https://thaqalayn.com/hadith/9/4/2/7","not a second independent transmission"],
   ["ayat-al-kursi","2:255",42,"https://quran.ksu.edu.sa/tafseer/tabary/sura2-aya255.html","unclear trailing text"],
   ["context-5-99","5:99",5,"https://sunnah.com/tirmidhi:3713","converge at Ibn Udhaynah"]
  ] as const){
   await page.locator('.dl-index a[href="/dalalah/'+id+'/"]').click();
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator('.dl-witnesses a[href="'+source+'"]')).toBeVisible();
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   await page.locator('.fw-back a[href="/dalalah/"]').click();
  }
  await page.locator('.dl-index a[href="/dalalah/context-5-8/"]').click();
  await page.getByText("Further sources and challenges",{exact:true}).click();
  await page.locator('details a[href="/turath/reports/thaqalayn-2-1-136-5/"]').click();
  await expect(page.locator("#transmission-audit")).toBeVisible();
  await expect(page.locator("main")).toContainText("Mirʾāt 10/298");
  await expect(page.locator("#transmission-audit a[href='/quran/5/8/#tafsir']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read the opening prayer in context and search exact word-note references at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"The opening prayer, righteousness and repentance"})});
  await expect(group.locator("a")).toHaveCount(6);
  for(const [ref,claim] of [["1:5","not identical wording"],["1:6","jary"],["1:7","not a change in Quran wording"],["2:177","one-third rule"],["2:186","marfūʿ"],["39:53","did not select"]] as const){
   const path="/quran/"+ref.replace(":","/")+"/#tafsir";
   await expect(group.locator('a[href="'+path+'"]')).toBeVisible();
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await group.locator('a[href="'+path+'"]').click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    await expect(page.locator('.ve-note a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.goto("/quran/tafsir/");
   }
  }
  await page.goto("/dalalah/");
  for(const q of ["5:8","٥:٨","۵/۸"]){
   await page.locator("#dl-q").fill(q);
   await expect(page.locator(".dl-index a")).toHaveCount(2);
   await expect(page.locator('.dl-index a[href="/dalalah/context-5-8/"]')).toBeVisible();
   await expect(page.locator('.dl-index a[href="/dalalah/water-order/"]')).toBeVisible();
   await expect(page.locator(".dl-groups a")).toHaveCount(2);
   await expect(page.locator('.dl-groups a[href="/dalalah/oath-expiation/"]')).toHaveCount(0);
  }
  await page.locator("#dl-q").fill("5:89");
  await expect(page.locator(".dl-index a")).toHaveCount(1);
  await expect(page.locator(".dl-index a")).toHaveAttribute("href","/dalalah/oath-expiation/");
  await expect(page.locator(".dl-groups a")).toHaveCount(1);
  await expect(page.locator(".dl-groups a")).toHaveAttribute("href","/dalalah/oath-expiation/");
  await page.getByRole("button",{name:"Clear",exact:true}).click();
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read worship comparisons, variant source and exact routes at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Purification, prayer and fasting"})});
  await expect(group.locator("a")).toHaveCount(7);
  for(const [ref,claim] of [["4:43","does not provide a continuous separate route"],["17:78","not three prayers"],["4:101","concession"],["4:102","not two routes to a single event"],["73:20","not a second direct testimony"],["2:187","not independent transmissions"]] as const){
   const path="/quran/"+ref.replace(":","/")+"/#tafsir";
   await expect(group.locator('a[href="'+path+'"]')).toBeVisible();
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await group.locator('a[href="'+path+'"]').click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    await expect(page.locator('.ve-note a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.goto("/quran/tafsir/");
   }
  }
  for(const [id,ref,claim,chainCount] of [
   ["thaqalayn-3-1-40-4","4:43","Mirʾāt 13/174",2],
   ["muslim-705d","17:78","not four independent Companion witnesses",4],
   ["thaqalayn-34-1-30-1","17:78","Collection-side route not displayed",1],
   ["muslim-686a","4:101","digital discrepancy is not evidence of deliberate alteration",4],
   ["thaqalayn-43-2-7-12","4:101","Tahdhīb 3/334",2]
  ] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(chainCount);
   await expect(page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]')).toBeVisible();
   await expect(page.locator("#transmission-audit")).toContainText("Independent review pending");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Read accountability and covenant comparisons with source routes at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Conduct, pardon and covenant"})});
  await expect(group.locator("a")).toHaveCount(6);
  for(const [ref,claim] of [["3:155","forgiveness for one act"],["9:101","access issue, not a textual variant"],["59:10","not a second eyewitness"],["60:1","narrator uncertainty"],["24:11","not a usable print volume"],["5:13","exact Arabic wording from identified editions"]] as const){
   const path="/quran/"+ref.replace(":","/")+"/#tafsir";
   await expect(group.locator('a[href="'+path+'"]')).toBeVisible();
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await group.locator('a[href="'+path+'"]').click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    await expect(page.locator('.ve-note a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.goto("/quran/tafsir/");
   }
  }
  for(const [id,ref,claim,chainCount] of [
   ["bukhari-3698","3:155","Pardon of a specific act",1],
   ["muslim-2779a","9:101","no individual names",1],
   ["muslim-3022a","59:10","not a second testimony",1],
   ["bukhari-4890","60:1","additional exchange",2],
   ["bukhari-4750","24:11","not four eyewitnesses",4],
   ["thaqalayn-2-1-148-2","24:11","invalid volume",1],
   ["bukhari-3456","5:13","does not cite 5:13",1],
   ["thaqalayn-10-4-91-1","5:13","no individual named grade established",1]
  ] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(chainCount);
   await expect(page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]')).toBeVisible();
   await expect(page.locator("#transmission-audit")).toContainText("Independent review pending");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Follow prophetic speech and household context with route scopes at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Prophetic speech, kin and household responsibilities"})});
  await expect(group.locator("a")).toHaveCount(7);
  await page.locator("#taf-query").fill("٥٣:٤");
  await page.locator(".ve-index form button").click();
  const result=page.locator(".ve-index ol li a");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href","/quran/53/4/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await result.click();
   await expect(page.locator(".ve-note")).toContainText("mistaken verse reference");
   await page.locator('.ve-note a[href="/turath/reports/thaqalayn-1-4-52-1/"]').click();
  }else{
   await page.goto("/turath/reports/thaqalayn-1-4-52-1/");
  }
  await expect(page.locator(".rr-pair")).toContainText("64:4 instead of 68:4");
  await expect(page.locator("#transmission-audit a[href='/quran/53/4/#tafsir']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/timeline/household/ali/']")).toBeVisible();
  await page.goto("/turath/reports/muslim-2363/");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(4);
  await expect(page.locator("main")).toContainText("do not produce four independent witnesses");
  await page.goto("/turath/reports/tirmidhi-3787/");
  await expect(page.locator("main")).toContainText("Darussalam");
  await expect(page.locator(".rr-pair")).toContainText("No direct exposition of 33:34");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read oppression, allegiance and capacity with exact report locators at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Oppression, justice, allegiance and lineage"})});
  await expect(group.locator("a")).toHaveCount(6);
  await page.locator("#taf-query").fill("٤:٩٧");
  await page.locator(".ve-index form button").click();
  const result=page.locator(".ve-index ol li a");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href","/quran/4/97/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await result.click();
   await expect(page.locator(".ve-note")).toContainText("digital translation discrepancy");
   await page.locator('.ve-note a[href="/turath/reports/thaqalayn-2-1-164-1/"]').click();
  }else{
   await page.goto("/turath/reports/thaqalayn-2-1-164-1/");
  }
  await expect(page.locator(".rr-pair")).toContainText("digital translation discrepancy");
  await expect(page.locator("main")).toContainText("Mirʾāt 11/100");
  await expect(page.locator("#transmission-audit a[href='/quran/4/97/#tafsir']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/timeline/household/sadiq/']")).toBeVisible();
  await page.goto("/turath/reports/bukhari-4596/");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(2);
  await expect(page.locator("main")).toContainText("Unnamed co-transmitter");
  await page.goto("/turath/reports/tirmidhi-3713/");
  await expect(page.locator(".rr-pair")).toContainText("not two independent Companion witnesses");
  await expect(page.locator("main")).toContainText("Darussalam");
  await page.goto("/turath/reports/thaqalayn-1-3-23-6/");
  await expect(page.locator("main")).toContainText("Mirʾāt 2/118");
  await expect(page.locator("#transmission-audit a[href='/quran/48/10/#tafsir']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Complete the supplemental reading index and distinguish the legal and eschatological routes at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("77 of those");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  for(const [label,count] of [["Debt, obligations and legal distinctions",6],["The Hour, Jesus and the Qāʾim",3]] as const){
   await expect(page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:label,exact:true})}).locator("a")).toHaveCount(count);
  }
  await page.locator("#taf-query").fill("٤٣:٦١");
  await page.locator(".ve-index form button").click();
  const result=page.locator(".ve-index ol li a");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href","/quran/43/61/#tafsir");
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await result.click();
   await expect(page.locator(".ve-note")).toContainText("commander is unnamed");
   await page.locator('.ve-note a[href="/turath/reports/muslim-156/"]').click();
  }else{
   await page.goto("/turath/reports/muslim-156/");
  }
  await expect(page.locator(".rr-pair")).toContainText("commander is unnamed");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(3);
  await expect(page.locator("#transmission-audit a[href='/quran/43/61/#tafsir']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/turath/reports/thaqalayn-5-3-94-3/");
  await expect(page.locator(".rr")).toContainText("invalid volume");
  await expect(page.locator(".rr-routes").first()).toContainText("Unnamed intermediary");
  await page.goto("/turath/reports/muslim-1480a/");
  await expect(page.locator(".rr-pair")).toContainText("Book 18 report 45");
  await expect(page.locator("#transmission-audit a[href='/quran/65/1/#tafsir']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Read the fifteen new lexical guides and follow precise research links at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("٧:١٨٧");
  await expect(page.locator(".dl-index a")).toHaveCount(2);
  for(const id of ["hour-knowledge","reappearance-date"])
    await expect(page.locator('.dl-index a[href="/dalalah/'+id+'/"]')).toBeVisible();
  for(const [id,verse,pos,source,claim] of [
   ["last-document","2:282",10,"https://sunnah.com/bukhari:4431","not an eyewitness"],
   ["temporary-marriage","4:24",23,"https://thaqalayn.com/hadith/5/3/94/3","anomalous 0/227"],
   ["khums-gains","8:41",3,"https://thaqalayn.com/hadith/1/4/130/12","majhūl"],
   ["food-scripture","5:5",5,"https://thaqalayn.com/hadith/6/5/16/2","weak according to the prevalent view"],
   ["divorce-home","65:1",14,"https://thaqalayn.com/hadith/6/2/28/5","revocable and irrevocable"],
   ["oath-expiation","5:89",28,"https://thaqalayn.com/hadith/7/7/16/8","not proof"],
   ["hour-knowledge","7:187",8,"https://thaqalayn.com/hadith/39/2/33/6","without an independently verified individual grade"],
   ["reappearance-date","7:187",23,"https://thaqalayn.com/hadith/1/4/82/1","different claims"],
   ["jesus-death","4:159",9,"https://sunnah.com/bukhari:3448","not the Prophet's reported speech"],
   ["jesus-sign","43:61",3,"https://sunnah.com/muslim:156","unnamed commander"],
   ["yazid-pledge","48:10",3,"https://sunnah.com/bukhari:4154","created agents"],
   ["mahdi-name","33:5",2,"https://sunnah.com/bukhari:4782","patronymic"],
   ["context-28-4","28:4",9,"https://thaqalayn.com/hadith/1/4/70/1","Mirʾāt 3/325"],
   ["route-blocked","4:97",12,"https://thaqalayn.com/hadith/2/1/164/1","reversed against the Arabic"],
   ["divine-justice","4:40",4,"https://sunnah.com/muslim:2808a","not independent Companion support"],
  ] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator('.dl-witnesses a[href="'+source+'"]')).toBeVisible();
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.goto("/dalalah/hour-knowledge/");
  await page.getByText("Further sources and challenges",{exact:true}).click();
  await page.getByRole("link",{name:/Compare sudden arrival/}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("sudden arrival");
 });
}

for(const width of [320,390,1280,1440]){
 test("Trace Imam focal passages to comparative tafsir and back at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("0 still lack one");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"The Quran and the Twelve Imams · focal passages",exact:true})});
  await expect(group.locator("a")).toHaveCount(32);
  await page.locator("#taf-query").fill("١٩:١٢");
  await page.locator(".ve-index form button").click();
  await expect(page.locator(".ve-index ol li a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/19/12/#tafsir");
  await page.goto("/book/imams/");
  const provenance=page.locator("#mahdi .imam-provenance");
  await expect(provenance.locator("li")).toHaveCount(12);
  await expect(provenance.locator("li").filter({hasText:"Reported analogy"})).toHaveCount(12);
  await expect(page.locator("#askari .imam-provenance li").filter({hasText:"Editorial comparison"})).toHaveCount(2);
  await expect(page.locator("#baqir .imam-provenance li").filter({hasText:"Attributed exegesis"})).toHaveCount(2);
  await expect(provenance.locator("a[href='https://thaqalayn.com/ar/hadith/39/2/43/4']").first()).toBeVisible();
  for(const [id,ref,claim,source] of [
   ["ali","58:12","neither proves the ten-dirham detail","https://sunnah.com/tirmidhi:3300"],
   ["sajjad","3:134","not independent corroboration","https://thaqalayn.com/ar/hadith/29/1/36/15"],
   ["kazim","39:18","mursal","https://thaqalayn.com/ar/hadith/1/1/0/12"],
   ["kazim","2:164","not separate witnesses","https://thaqalayn.com/ar/hadith/1/1/0/12"],
   ["jawad","19:12","two independent routes","https://thaqalayn.com/ar/hadith/1/4/91/7"],
   ["hadi","41:17","without a named transmission chain","https://thaqalayn.com/quran/41/17"],
   ["askari","18:19","letter does not cite 18:19","https://thaqalayn.com/ar/hadith/39/2/40/16"],
   ["mahdi","11:46","not a literal prediction","https://thaqalayn.com/ar/hadith/39/2/43/4"]
  ] as const){
   const route="/quran/"+ref.replace(":","/")+"/#tafsir";
   const link=page.locator("#"+id+" nav a[href='"+route+"']");
   await expect(link).toHaveText("Close reading · "+ref+" →");
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    await expect(page.locator(".ve-note a[href='"+source+"']").first()).toBeVisible();
    await expect(page.locator(".ve-note a[href='/book/imams/#"+id+"']")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.locator(".ve-note a[href='/book/imams/#"+id+"']").click();
   }
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.goto("/timeline/household/mahdi/#life-quran");
  await expect(page.locator("#life-quran .imam-provenance li")).toHaveCount(12);
  await expect(page.locator("#life-quran .imam-provenance").getByRole("link",{name:"Quran 12:92 · Reported analogy"})).toHaveAttribute("href","/quran/12/92/#tafsir");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [320,390,1280,1440]){
 test("Devotion report audits distinguish sources and link back to the Quran at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/thaqalayn-1-3-19-1/");
  await expect(page.locator(".rr-pair")).toContainText("weak grade");
  await expect(page.locator("#transmission-audit a[href='/quran/42/11/#tafsir']")).toBeVisible();
  await expect(page.locator("#transmission-audit a[href='/timeline/household/kazim/']")).toBeVisible();
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator("#transmission-audit a[href='/quran/42/11/#tafsir']").click();
   await expect(page.locator(".ve-note a[href='/turath/reports/bukhari-1145/']")).toBeVisible();
   await page.locator(".ve-note a[href='/turath/reports/bukhari-1145/']").click();
  }else await page.goto("/turath/reports/bukhari-1145/");
  await expect(page.locator(".rr-pair")).toContainText("does not define a body");
  await expect(page.locator(".rr-routes").first().locator("ol")).toHaveCount(2);
  await page.goto("/turath/reports/thaqalayn-2-2-59-2/");
  await expect(page.locator(".rr-routes").first()).toContainText("Unspecified link(s)");
  await expect(page.locator("#transmission-audit")).toContainText("Independent review pending");
  await page.goto("/turath/reports/thaqalayn-1-4-59-1/");
  await expect(page.locator(".rr-pair")).toContainText("Do not replace the Quran");
  await expect(page.locator("#transmission-audit a[href='/timeline/household/baqir/']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

test("each journey step exposes its actual contrasting sources and precise evidence routes",async({page})=>{
 test.setTimeout(240000);
 for(const path of paths){
  for(const [i,[id]] of path.steps.entries()){
   await page.goto(readAt(path.id,i+1));
   const panel=page.getByRole("region",{name:"Evidence checkpoint"});
   const g=guidedEvidence[id];
   await expect(panel).toContainText(g.quran);
   await expect(panel).toContainText(g.limit);
   await expect(panel).toContainText(g.test);
   await expect(panel.getByRole("link",{name:g.sunni.label+" ↗"})).toHaveAttribute("href",g.sunni.url);
   await expect(panel.getByRole("link",{name:g.shia.label+" ↗"})).toHaveAttribute("href",g.shia.url);
   await expect(panel.getByRole("link",{name:"Read the verse commentary →"})).toHaveAttribute("href",checkpointVersePath(g.verse));
   await expect(panel.getByRole("link",{name:"Inspect the source dossier →"})).toHaveAttribute("href","/turath/dossiers/"+id+"/");
   for(const width of [320,390,1280,1440]){
    await page.setViewportSize({width,height:880});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth),{message:id+" @ "+width}).toBeLessThanOrEqual(width+1);
   }
  }
 }
 await page.goto(readAt("appointment",3));
 await expect(page.getByRole("region",{name:"Evidence checkpoint"})).toContainText("weak resembling trustworthy");
 await page.getByRole("link",{name:"Read the verse commentary →"}).click();
 await expect(page).toHaveURL(/\/quran\/21\/73\/#tafsir$/);
 if(process.env.SIRAT_EMPTY_EDITION!=="1")await expect(page.locator(".ve-note")).toContainText("What does guidance by God’s command entail?");
});


for(const width of [320,390,1280,1440]){
 test("Read thematic focal comparisons in both directions at "+width,async({page})=>{
  test.setTimeout(150000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  const group=page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Light, the unseen, inspiration and the promised future",exact:true})});
  await expect(group.locator("a")).toHaveCount(10);
  await page.locator("#taf-query").fill("٢٤:٣٥");
  await page.locator("#taf-query").press("Enter");
  await expect(page.locator(".ve-index ol li a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/24/35/#tafsir");
  for(const [slug,ref,claim] of [
   ["light","24:35","different referents"],["light","24:36","rather than a fresh chain inspection"],["light","57:12","same long Kāfī entry"],
   ["bee","16:68","one transmission reference"],["bee","16:69","not independent support for the allegory"],["openings","2:1","not a way to derive prophecy dates"],
   ["unseen","2:3","Do not count it twice"],["awaited-sign","6:158","different sign"],["receding-water","67:30","Neither names the twelfth Imam"],["promise-of-guidance","61:9","counts once"]
  ] as const){
   await page.goto("/explore/"+slug+"/");
   const route="/quran/"+ref.replace(":","/")+"/#tafsir";
   const link=page.getByRole("navigation",{name:"Comparative tafsir"}).locator("a[href='"+route+"']");
   await expect(link).toHaveText("Close reading · "+ref+" →");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    await expect(page.locator(".ve-note a[href='https://thaqalayn.com/quran/"+ref.replace(":","/")+"']").first()).toBeVisible();
    await expect(page.locator(".ve-note a[href='/explore/"+slug+"/']")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Thematic hadith routes and source limits at "+width,async({page})=>{
  test.setTimeout(150000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٣٩/٢/٣١/١٩")+"&level=passages");
  await expect(page.locator("#reports-found")).toHaveText("1 record");
  await page.locator('.rr-list a[href="/turath/reports/thaqalayn-39-2-31-19/"]').click();
  await expect(page.locator(".rr-pair")).toContainText("last speaker");
  await expect(page.getByText("Find in Arabic",{exact:false})).toContainText("غير واحد من أصحابنا");
  await expect(page.getByRole("region",{name:"Transmission audit"})).toContainText("2:3");
  await expect(page.locator(".rr-pair")).toContainText("not an independent chain");
  for(const [id,ref,claim,locator] of [
   ["thaqalayn-1-4-13-5","24:35","does not reproduce the individual clauses","1/4/13/5"],
   ["thaqalayn-14-2-15-5","24:35","converge at Jābir","14/2/15/5"],
   ["thaqalayn-39-1-5-2","2:3","not two independent chains","39/1/5/2"],
   ["thaqalayn-39-1-5-3","2:3","wider unseen","39/1/5/3"],
   ["thaqalayn-39-1-5-4","6:158","different sign","39/1/5/4"],
   ["thaqalayn-27-1-27-3","67:30","unnamed group","27/1/27/3"],
   ["thaqalayn-27-1-27-5","67:30","not the detailed claim","27/1/27/5"],
   ["thaqalayn-39-2-55-16","61:9","not a contemporary instruction","39/2/55/16"]
  ] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator(".rr")).toContainText(claim);
   await expect(page.locator(".rr-routes").first()).toBeVisible();
   await expect(page.locator('a[href="https://thaqalayn.com/ar/hadith/'+locator+'"]').first()).toBeVisible();
   await expect(page.locator('a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.locator('a[href="/quran/61/9/#tafsir"]').click();
   await expect(page.locator('.ve-note a[href="/turath/reports/thaqalayn-39-2-55-16/"]')).toBeVisible();
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Supporting thematic verse readings distinguish direct evidence at "+width,async({page})=>{
  test.setTimeout(150000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Revealed light, double reward and prophetic character",exact:true})}).locator("a")).toHaveCount(10);
  await expect(page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Descent through a mother and prophetic families",exact:true})}).locator("a")).toHaveCount(3);
  await page.locator("#taf-query").fill("٦٤:٨");
  await page.locator("#taf-query").press("Enter");
  await expect(page.locator(".ve-index ol li a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/64/8/#tafsir");
  const routes=[
   ["sent-light","64:8","not two independent witnesses"],["sent-light","68:4","not establish alteration"],["follow-light","7:157","mursal"],
   ["follow-light","7:158","not the command in 7:158"],["walk","57:28","not independent transmissions"],["walk","28:52","not replaced by the Imams"],
   ["walk","28:53","not treat an intervening verse as a separate direct quotation"],["walk","28:54","distinct propositions"],["descendants","6:84","separate appointment argument"],
   ["descendants","6:85","not identical reports or proof of exclusive authority"],["descendants","16:72","not a dispute over different Quran text"],["resurrection","57:13","not a new testimony"],["resurrection","66:8","not another chain"]
  ] as const;
  for(const [slug,ref,claim] of routes){
   await page.goto("/explore/"+slug+"/");
   const route="/quran/"+ref.replace(":","/")+"/#tafsir";
   const link=page.getByRole("navigation",{name:"Comparative tafsir"}).locator("a[href='"+route+"']");
   await expect(link).toHaveText("Close reading · "+ref+" →");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator(".ve-note")).toContainText(claim);
    const source=ref==="16:72"?"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-8/section-10-faithful-and-unfaithful-ones-compared":"https://thaqalayn.com/quran/"+ref.replace(":","/");
    await expect(page.locator(".ve-note a[href='"+source+"']").first()).toBeVisible();
    await expect(page.locator(".ve-note a[href='/explore/"+slug+"/']")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}


for(const width of [320,390,1280,1440]){
 test("Read twelve distinct authority, kinship and interpretation guides at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("٤:٥٩");
  await expect(page.locator(".dl-index a")).toHaveCount(3);
  await page.locator('.dl-index a[href="/dalalah/thaqalayn/"]').click();
  await expect(page.locator("main")).toContainText("converge on Abū Baṣīr");
  for(const [id,verse,pos,source,claim] of [
   ["thaqalayn","4:59",4,"https://thaqalayn.com/hadith/1/4/64/1","converge on Abū Baṣīr"],
   ["ghadir-khumm","5:67",3,"https://sunnah.com/tirmidhi:3713","Shuʿbah is unsure"],
   ["infallibility","53:3",2,"https://sunnah.com/muslim:2363","worldly-advice account"],
   ["occultation","28:5",6,"https://thaqalayn.com/hadith/27/1/28/14","historical referent and later application"],
   ["context-20-30","20:30",2,"https://thaqalayn.com/hadith/28/1/30/1","not two independent Companion witnesses"],
   ["context-20-32","20:32",1,"https://sunnah.com/bukhari:4416","representation during absence"],
   ["context-3-59","3:59",6,"https://sunnah.com/muslim/44/50","different grammatical constructions"],
   ["context-3-64","3:64",7,"https://thaqalayn.com/hadith/1/2/18/3","share the lower witness"],
   ["context-33-32","33:32",1,"https://sunnah.com/tirmidhi:3787","Masculine plural alone"],
   ["context-33-34","33:34",1,"https://thaqalayn.com/hadith/1/4/64/1","resumed address"],
   ["context-33-6","33:6",7,"https://sunnah.com/bukhari/65/303","legally defined relationship"],
   ["context-4-7","4:7",2,"https://thaqalayn.com/hadith/7/2/12/1","prior ownership"]
  ] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByText("Extended word study · "+verse,{exact:true})).toBeVisible();
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator('.dl-witnesses a[href="'+source+'"]')).toBeVisible();
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.getByRole("link",{name:/Compare Solomon and Fadak/}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("Solomon");
 });
}

for(const width of [320,390,1280,1440]){
 test("Eight Ṣaḥīfah passage comparisons preserve source scope at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/duas/?q=Illness");
  const card=page.locator("#sahifa-illness");
  await expect(card).toBeVisible();
  await card.getByRole("link",{name:"Compare the passages →"}).click();
  await expect(page).toHaveURL(/\/turath\/reading\/sahifa-illness\//);
  for(const [id,verse,claim,source] of [
    ["sahifa-illness","21:83","diagnosis of another person","https://sunnah.com/bukhari:5641"],
    ["sahifa-makarim-al-akhlaq","2:262","not evidence of deliberate alteration","https://sunnah.com/muslim:106a"],
    ["sahifa-children","25:74","descent alone","https://sunnah.com/bukhari:7138"],
    ["sahifa-neighbours","4:36","translator’s interpretation","https://sunnah.com/bukhari:6014"],
    ["sahifa-repentance","39:53","outstanding claim","https://sunnah.com/bukhari:2449"],
    ["sahifa-completing-quran","16:44","overlapping witness Zayd","https://sunnah.com/tirmidhi:3788"],
    ["sahifa-farewell-ramadan","2:183","disputed calendar calculation","https://sunnah.com/muslim:760a"],
    ["sahifa-arafah","42:11","grammar of address","https://sunnah.com/bukhari:6357"]
  ] as const){
   await page.goto("/turath/reading/"+id+"/");
   const comparison=page.locator(".passage-comparison");
   await comparison.locator("summary").click();
   await expect(comparison).toContainText(claim);
   await expect(comparison.locator('a[href="'+source+'"]')).toBeVisible();
   await expect(comparison.locator('a[href^="https://thaqalayn.com/duas/"]')).toBeVisible();
   await expect(comparison).toContainText("1 January 2027");
   await expect(page.locator('a[href="#v-'+verse+'"]')).toBeVisible();
   await expect(page.locator('#links a[href="/timeline/household/sajjad/"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.locator('#links a[href="/timeline/household/sajjad/"]').click();
  await expect(page.locator('a[href="/turath/reading/sahifa-arafah/"]')).toBeVisible();
 });
}

for(const width of [320,390,1280,1440]){
 test("Read the remaining opening and unseen theme passages at "+width,async({page})=>{
  test.setTimeout(180000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".ve-groups section").filter({has:page.getByRole("heading",{name:"Opening letters and the Book’s authority",exact:true})}).locator("a")).toHaveCount(8);
  await page.locator("#taf-query").fill("٧٢:٢٧");
  await page.locator("#taf-query").press("Enter");
  await expect(page.locator(".ve-index ol li a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/72/27/#tafsir");
  for(const [slug,ref,claim] of [
    ["openings","2:2","not identical taxonomies"],["openings","3:1","not independent confirmation"],
    ["openings","29:1","not itself proof"],["openings","30:1","initial wager terms differ"],
    ["openings","31:1","not a chronology"],["openings","32:1","not an explanation of the initials"],
    ["openings","42:1","not an independent explanation"],["openings","42:2","not independent witnesses"],
    ["unseen","2:4","not a second attestation"],["unseen","10:20","same composite report"],
    ["unseen","72:26","not another witness"],["unseen","72:27","not wholly independent eyewitnesses"],
    ["bee","16:66","not a definition of the verse"],["bee","28:7","not in every context"]
  ] as const){
   await page.goto("/explore/"+slug+"/");
   const route="/quran/"+ref.replace(":","/")+"/#tafsir";
   const link=page.getByRole("navigation",{name:"Comparative tafsir"}).locator("a[href='"+route+"']");
   await expect(link).toHaveText("Close reading · "+ref+" →");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    const note=page.locator(".ve-note");
    await expect(note).toContainText(claim);
    await expect(note.locator("a[href='https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir']")).toBeVisible();
    await expect(note.locator("a[href='https://thaqalayn.com/quran/"+ref.replace(":","/")+"']")).toBeVisible();
    await expect(note.locator("a[href='/explore/"+slug+"/']")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Existing thematic verse coverage and evidence limits at "+width,async({page})=>{
  test.setTimeout(180000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  const coverage=page.locator(".taf-coverage");
  await expect(coverage).toContainText("448 in-context close readings");
  await expect(coverage).toContainText("19 of 19 thematic readings");
  await expect(coverage).toContainText("not of the whole Quran");
  await page.locator("#taf-query").fill("٣٣:٥٧");
  await page.locator("#taf-query").press("Enter");
  await expect(page.locator(".ve-index ol li a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol li a")).toHaveAttribute("href","/quran/33/57/#tafsir");
  for(const [slug,ref,claim] of [
    ["light","33:46","analogy is not an appointment report"],
    ["trusts","33:21","not a succession formula"],["follow-light","33:21","not a succession formula"],["love","33:21","not a succession formula"],
    ["fatima","33:57","not independent Companion witnesses"],["fatima","17:26","not the same legal claim"],
    ["rope","3:102","not independent chain verification"],["rope","3:104","not two independent witnesses"]
  ] as const){
   await page.goto("/explore/"+slug+"/");
   const route="/quran/"+ref.replace(":","/")+"/#tafsir";
   const link=page.getByRole("navigation",{name:"Comparative tafsir"}).locator("a[href='"+route+"']");
   await expect(link).toHaveText("Close reading · "+ref+" →");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    const note=page.locator(".ve-note");
    await expect(note).toContainText(claim);
    await expect(note.locator("a[href='https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir']")).toBeVisible();
    await expect(note.locator("a[href='/explore/"+slug+"/']")).toBeVisible();
    if(ref==="33:46")await expect(note.locator("a[href^='https://al-islam.org/']")).toBeVisible();
    else await expect(note.locator("a[href='https://thaqalayn.com/quran/"+ref.replace(":","/")+"']")).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   }
  }
 });
}


for(const width of [320,390,1280,1440]){
 test("Twelve distinct covenant and representation readings at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("٣:٦١");
  await expect(page.locator(".dl-index a")).toHaveCount(2);
  for(const id of ["mubahilah","delegation-rank"])
    await expect(page.locator('.dl-index a[href="/dalalah/'+id+'/"]')).toBeVisible();
  await page.locator('.dl-index a[href="/dalalah/delegation-rank/"]').click();
  await expect(page.locator("main")).toContainText("not independent eyewitness");
  for(const [id,verse,pos,source,claim] of [["context-5-13", "5:13", 2, "https://thaqalayn.com/hadith/10/4/91/1", "inherent property"], ["context-5-3", "5:3", 41, "https://thaqalayn.com/hadith/1/4/64/4", "Abū al-Jārūd expressly excepted"], ["context-5-56", "5:56", 2, "https://thaqalayn.com/hadith/1/4/64/4", "not a list of people authorized to govern"], ["context-69-44", "69:44", 2, "https://thaqalayn.com/hadith/22/2/4/10", "does not report a historical act"], ["context-7-142", "7:142", 16, "https://thaqalayn.com/hadith/29/1/32/8", "shared Companion"], ["prophetic-choice", "4:59", 9, "https://thaqalayn.com/hadith/1/4/64/1", "converge on that witness"], ["prayer-leadership", "4:102", 6, "https://thaqalayn.com/hadith/43/2/7/10", "not a succession designation"], ["mawla-meaning", "5:67", 3, "https://thaqalayn.com/hadith/1/4/64/4", "different root"], ["two-trusts-words", "3:103", 1, "https://thaqalayn.com/hadith/24/2/14/10", "bracketed rope phrase"], ["household-heirs", "33:6", 9, "https://holyquran.net/tafseer/view.php?book=majma&ch=33&vr=6", "matching phrase"], ["delegation-rank", "3:61", 17, "https://thaqalayn.com/hadith/11/2/23/1", "not independent eyewitness"], ["pledge-kinship", "42:38", 6, "https://thaqalayn.com/hadith/1/4/60/2", "not stated in the letter"]] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByText("Extended word study · "+verse,{exact:true})).toBeVisible();
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator('.dl-witnesses a[href="'+source+'"]')).toBeVisible();
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Six existing Duas link their source-specific comparisons at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/duas/?q=Kumayl");
  const card=page.locator("#dua-kumayl");
  await expect(card).toBeVisible();
  await card.getByRole("link",{name:"Compare the passages →"}).click();
  await expect(page).toHaveURL(/\/turath\/reading\/dua-kumayl\//);
  for(const [id,ref,report,limit] of [
    ["dua-kumayl","7:156","https://sunnah.com/bukhari:6469","not the attribution of this prayer"],
    ["dua-tawassul","20:109","https://sunnah.com/tirmidhi:3578","posthumous invocation of the whole list"],
    ["dua-arafah-husayn","16:78","https://sunnah.com/bukhari:6502","not modern embryology"],
    ["dua-ahd-baqir","19:87","https://sunnah.com/bukhari/64/211","Edition pagination needs reconciliation"],
    ["dua-iftitah","15:49","https://sunnah.com/bukhari:6469","not establish a fully independent chain"],
    ["dua-abu-hamza","1:5","https://sunnah.com/tirmidhi/37/102","not settle every case"]
  ] as const){
   await page.goto("/turath/reading/"+id+"/");
   const c=page.locator(".passage-comparison");
   await c.locator("summary").click();
   await expect(c).toContainText(limit);
   await expect(c.locator('a[href="'+report+'"]')).toBeVisible();
   await expect(c.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
   await expect(c.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]')).toBeVisible();
   await expect(page.locator('a[href="#v-'+ref+'"]')).toBeVisible();
   await expect(page.locator('#links a[href^="/mizan/"]').first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Six existing Ziyarat guides retain the edition and evidence limits at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/ziyarat/?q=Warith");
  const card=page.locator("#ziyarat-waritha");
  await expect(card).toBeVisible();
  await card.getByRole("link",{name:"Compare the passages →"}).click();
  await expect(page).toHaveURL(/\/turath\/reading\/ziyarat-waritha\//);
  for(const [id,ref,report,limit] of [
    ["ziyarat-waritha","19:6","https://sunnah.com/bukhari:3092","not a single established invariant list"],
    ["ziyarat-amin-allah","89:27","https://sunnah.com/muslim:2999","not independent testimony"],
    ["ziyarat-jamia-kabira","17:111","https://sunnah.com/muslim:1218a","not evidence of the same later visitation instructions"],
    ["ziyarat-arbaeen","16:44","https://sunnah.com/bukhari:3461","not a report about Karbala"],
    ["ziyarat-fatima-masuma","2:255","https://sunnah.com/bukhari:7510","unnamed intermediary remains unnamed"],
    ["ziyarat-husayn-shrine","3:8","https://sunnah.com/tirmidhi:2140","small wording difference in a common report"]
  ] as const){
   await page.goto("/turath/reading/"+id+"/");
   const c=page.locator(".passage-comparison");
   await c.locator("summary").click();
   await expect(c).toContainText(limit);
   await expect(c.locator('a[href="'+report+'"]')).toBeVisible();
   await expect(c.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
   await expect(c.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]')).toBeVisible();
   await expect(page.locator('a[href="#v-'+ref+'"]')).toBeVisible();
   await expect(page.locator('#links a[href^="/mizan/"]').first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Thirteen historical and practice word guides retain all semantic paths at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("٤٢:٣٨");
  for(const id of ["pledge-kinship","delayed-pledge","successor-precedents"])
    await expect(page.locator('.dl-index a[href="/dalalah/'+id+'/"]')).toBeVisible();
  await page.locator('.dl-index a[href="/dalalah/delayed-pledge/"]').click();
  await expect(page.locator("main")).toContainText("contrary evidence to both immediate unanimity");
  for(const [id,verse,pos,claim] of [
   ["aaron-exception","7:142",16,"not two independent Companion witnesses"],
   ["uhud-pardon","3:155",15,"permanent individual immunity"],
   ["hidden-hypocrisy","9:101",13,"no individual names"],
   ["civil-conflict","49:9",4,"not the Arabic name Abū Bakrah"],
   ["later-believers","59:10",11,"not direct prophetic speech"],
   ["hatib-letter","60:1",11,"differing courier names"],
   ["slander-burden","24:11",19,"0/429 locator needs print reconciliation"],
   ["basra-authority","33:6",7,"same speaker"],
   ["delayed-pledge","42:38",8,"contrary evidence to both immediate unanimity"],
   ["successor-precedents","42:38",7,"not a direct prophetic rule"],
   ["dry-ablution","4:43",38,"separate connected eyewitness route"],
   ["combined-prayers","17:78",3,"not selected by Behbūdī"],
   ["fasting-dawn","2:187",36,"share their route"]
  ] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByText("Extended word study · "+verse,{exact:true})).toBeVisible();
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Final eleven pinned word notes have distinct comparisons and 5:6 tafsir at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/dalalah/");
  await expect(page.locator(".dl-index a")).toHaveCount(103);
  await page.locator("#dl-q").fill("٥:٦");
  await page.locator('.dl-index a[href="/dalalah/wudu-feet/"]').click();
  await expect(page.locator("main")).toContainText("not independent lower routes");
  for(const [id,verse,pos,claim] of [
   ["travel-prayer","4:101",9,"one nested testimony"],
   ["hurr-prayer","4:102",7,"two independent eyewitnesses"],
   ["hurr-return","39:53",8,"inward state or final judgment"],
   ["ashura-eve","73:20",9,"not the same proposition"],
   ["water-order","5:8",11,"two certified independent witnesses"],
   ["absence-birth","28:5",9,"Prediction and claimed observation are distinct"],
   ["kufa-court","33:33",23,"a single quotation"],
   ["mahdi-lineage","33:33",22,"al-Jawād"],
   ["earth-inheritance","21:105",10,"alternative final inheritance"],
   ["wudu-feet","5:6",15,"not independent lower routes"],
   ["negotiation-terms","49:6",7,"no merged transcript"]
  ] as const){
   await page.goto("/dalalah/"+id+"/");
   await expect(page.getByText("Extended word study · "+verse,{exact:true})).toBeVisible();
   await expect(page.locator("main")).toContainText(claim);
   await expect(page.locator(".dl-witnesses section")).toHaveCount(2);
   await expect(page.locator('.dl-context a[href*="location=('+verse+':'+pos+')"]')).toBeVisible();
   await expect(page.locator("#weigh a").first()).toHaveAttribute("href","/mizan/"+id+"/");
   await page.getByText("Further sources and challenges",{exact:true}).click();
   await expect(page.locator('details a[href="/quran/'+verse.replace(":","/")+'/#tafsir"]')).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.goto("/quran/tafsir/?q=5:6");
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  const focal=page.locator('ol a[href="/quran/5/6/#tafsir"]');
  await expect(focal).toBeVisible();
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await focal.click();
   await expect(page.locator(".ve-note")).toContainText("not two independent lower routes");
   for(const url of ["https://sunnah.com/bukhari:159","https://thaqalayn.com/hadith/3/1/19/4","https://thaqalayn.com/hadith/3/1/22/5"]) await expect(page.locator('.ve-note a[href="'+url+'"]').first()).toBeVisible();
   await expect(page.locator('.ve-note a[href="/dalalah/wudu-feet/"]').first()).toBeVisible();
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Find exact ablution route, read contrary evidence and return to Quran "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٤١/١/٤/٢٩")+"&study=wudu-feet&level=notes");
  await page.locator('main a[href="/turath/reports/thaqalayn-41-1-4-29/"]').first().click();
  await expect(page.getByRole("heading",{name:"A qualified allowance in a written reply"})).toBeVisible();
  await expect(page.locator(".rr-pair")).toContainText("contrary evidence");
  await expect(page.locator("main")).toContainText("al-Behbūdī · ṣaḥīḥ · p. 52");
  await expect(page.locator('main a[href="https://thaqalayn.com/ar/hadith/41/1/4/29"]').first()).toBeVisible();
  await expect(page.locator('main a[href="/mizan/wudu-feet/"]').first()).toBeVisible();
  const back=page.locator('#transmission-audit a[href="/quran/5/6/#tafsir"]');
  await expect(back).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await back.click();
   await expect(page.locator('.ve-note a[href="/turath/reports/thaqalayn-41-1-4-29/"]')).toBeVisible();
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Eleven original book guides preserve source, counter-reading and verse paths at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/books/?q=3:61");
  await page.locator("#uyun-akhbar-al-rida").getByRole("link",{name:"Compare the passages →"}).click();
  await expect(page).toHaveURL(/uyun-akhbar-al-rida\/$/);
  for(const [id,ref,source,limit] of [
   ["uyun-akhbar-al-rida","3:61","https://sunnah.com/muslim:2404d","grammatical allocation"],
   ["amali-al-mufid","33:57","https://thaqalayn.com/hadith/13/31/2/1","inheritance dispute"],
   ["khisal","42:38","https://thaqalayn.com/hadith/10/13/3/1","editorial comparison"],
   ["ghayba-numani","7:187","https://thaqalayn.com/hadith/27/1/50/6","identification needs edition collation"],
   ["bihar-promised-mahdi","7:187","https://thaqalayn.com/hadith/27/1/50/3","not additional independent routes"],
   ["ghayba-tusi","34:18","https://thaqalayn.com/hadith/9/3/89/3","not another independent correspondent"],
   ["selections-usul-al-kafi","5:6","https://thaqalayn.com/hadith/1/1/0/10","not a grade for the complete English selection"],
   ["mizan-fatiha","1:6","https://quran.com/1:6/tafsirs/en-tafisr-ibn-kathir","not an independent early transmitter"],
   ["enlightening-commentary-nahl","16:68","https://sunnah.com/bukhari:5684","not medical advice"],
   ["divine-lights-nur","24:35","https://quran.com/24:35/tafsirs/en-tafisr-ibn-kathir","not independently confirm"],
   ["hidden-truths-light","24:35","https://quran.com/24:35/tafsirs/en-tafisr-ibn-kathir","separate thematic association"]
  ] as const){
   await page.goto("/turath/reading/"+id+"/");
   const c=page.locator(".passage-comparison");
   await c.locator("summary").click();
   await expect(c).toContainText(limit);
   await expect(c.locator('a[href="'+source+'"]').first()).toBeVisible();
   await expect(page.locator('a[href="#v-'+ref+'"]').first()).toBeVisible();
   await expect(page.locator('#links .fw-back > a:first-child').first()).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  }
  await page.goto("/turath/reading/uyun-akhbar-al-rida/");
  await page.locator(".passage-comparison summary").click();
  await expect(page.locator('.passage-comparison a[href="/turath/reports/muslim-2404d/"]')).toBeVisible();
  await expect(page.locator('#links a[href="/timeline/household/rida/"]')).toBeVisible();
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await page.goto("/quran/3/61/#tafsir");
   await expect(page.locator('a[href="/turath/reading/uyun-akhbar-al-rida/"]').first()).toBeVisible();
   await page.locator('a[href="/turath/reading/uyun-akhbar-al-rida/"]').first().click();
   await expect(page).toHaveURL(/uyun-akhbar-al-rida\/$/);
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Original book guides connect exact verses to close readings "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/?q="+encodeURIComponent("٢:٢٥٦"));
  await expect(page.locator(".taf-coverage")).toContainText("448 in-context close readings");
  await expect(page.locator(".taf-coverage")).toContainText("22 of 22 original book guides");
  await expect(page.locator('ol a[href="/quran/2/256/#tafsir"]')).toBeVisible();
  for(const [id,ref] of [["saduq-kursi","2:256"],["tuhaf-al-uqul","31:17"],["ghayba-tusi","34:18"],["uyun-akhbar-al-rida","35:32"]] as const){
   await page.goto("/turath/reading/"+id+"/");
   const link=page.getByRole("link",{name:"Compare the close reading of "+ref});
   await expect(link).toBeVisible();
   await expect(link).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator('.ve-note a[href="/turath/reading/'+id+'/"]')).toBeVisible();
    await expect(page.locator('.ve-note a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Compare the exact Two Trusts and inheritance witnesses without merging their wording "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/reports/?q="+encodeURIComponent("٢٨/١/٣٣/١")+"&study=thaqalayn&level=notes");
  await page.locator('main a[href="/turath/reports/thaqalayn-28-1-33-1/"]').first().click();
  await expect(page.locator(".rr-pair")).toContainText("not two independent Abū Saʿīd testimonies");
  await expect(page.locator('main a[href="https://thaqalayn.com/ar/hadith/28/1/33/1"]')).toBeVisible();
  for(const [id,ref,limit] of [["muslim-2408d","3:103","not constitute independent Companion testimonies"],["tirmidhi-3786","3:103","The described occasion is different"],["malik-46-3","3:103","chain between Mālik and the Prophet is not displayed"],["thaqalayn-9-2-5-12","3:103","not a full primary report"],["bukhari-4240","19:6","not independent eyewitness testimony"],["muslim-1757c","19:6","material contrary evidence"],["thaqalayn-1-2-2-2","19:6","explicitly grades this Abū al-Bakhtarī route weak"],["thaqalayn-13-19-6-1","42:38","not narrated as the Saqīfah meeting itself"]] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator(".rr-pair")).toContainText(limit);
   const verse=page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]');
   await expect(verse).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await verse.click();
    await expect(page.locator('.ve-note a[href="/turath/reports/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Complete original book comparison route and honest filter "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:855});
  await page.goto("/turath/books/");
  const coverage=page.getByLabel("Book comparison coverage");
  await expect(coverage).toContainText("22 of 22 original book guides");
  await expect(coverage).toContainText("100 of 100 original and expanded book guides");
  await coverage.getByRole("link",{name:"With passage comparisons"}).click();
  await expect(page).toHaveURL(/review=compared/);
  await expect(coverage).toContainText("100 of 200 entries in this section");
  await expect(page.locator(".tc-card")).toHaveCount(100);
  await page.locator("#tc-lookup").fill("Glimpses");
  await page.getByRole("button",{name:"Search",exact:true}).click();
  await expect(page).toHaveURL(/review=compared/);
  await expect(page.locator("#glimpses-musnad")).toBeVisible();
  await page.locator("#glimpses-musnad").getByRole("link",{name:"Compare the passages"}).click();
  for(const [id,source,limit,ref] of [
   ["glimpses-musnad","https://en.tohed.com/hadith/musnad-ahmad/11104/","specific chain weak","3:103"],
   ["mizan-al-hikmah","https://al-islam.org/tuhaf-al-uqul-ibn-shuba-al-harrani/narrations-imam-ali","Neither re-publication constitutes an independent chain","5:8"],
   ["message-najran","https://sunnah.com/muslim:2404d","detailed chronology","3:61"],
   ["fatimah-fadak","https://sunnah.com/muslim:1757c","material contrary evidence","19:6"],
   ["maqtal-muqarram","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/39","not another witness to the letter","49:6"],
   ["nafas-al-mahmum","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/86","not automatically two independent witnesses","5:8"],
   ["tuhaf-al-uqul","https://sunnah.com/bukhari:5997","not the historic delivery","31:17"],
   ["nahj-letter-53","https://sunnah.com/muslim:1827","normative document","4:58"],
   ["ghurar-justice","https://al-islam.org/mizan-al-hikmah-scale-wisdom/justice","different from the anthology","4:135"],
   ["saduq-kursi","https://quran.ksu.edu.sa/tafseer/katheer/sura2-aya255.html","reference problem","2:255"],
   ["murajaat-48","https://dorar.net/h/MXifDelh?osoul=1","real grade disagreement","4:59"]
  ] as const){
   await page.goto("/turath/reading/"+id+"/");
   const c=page.locator(".passage-comparison");
   await c.locator("summary").click();
   await expect(c).toContainText(limit);
   await expect(c.locator('a[href="'+source+'"]').first()).toBeVisible();
   const verse=page.getByRole("link",{name:"Compare the close reading of "+ref});
   await expect(verse).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await verse.click();
    await expect(page.locator('.ve-note a[href="/turath/reading/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Open focal prophet comparisons from the correct biography and story aliases "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("25 of 25 prophet narratives and 52 of 52 Quran narrative guides");
  for(const [life,story,ref] of [["adam","adam","2:31"],["alyasa","al-yasa","6:86"],["zakariyya","zakariya","19:6"],["isa","isa","19:30"],["muhammad","muhammad","33:40"]] as const){
   await page.goto("/prophets/"+life+"/");
   const nav=page.getByRole("navigation",{name:"Focal Quran reading"});
   await expect(nav.getByRole("link",{name:"Compare focal tafsir · "+ref})).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   await nav.getByRole("link",{name:"Quran narrative"}).click();
   await expect(page).toHaveURL(new RegExp("/quran/stories/"+story+"/"));
   const link=page.getByRole("link",{name:"Compare the focal verse"});
   await expect(link).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator('.ve-note a[href="/prophets/'+life+'/"]')).toBeVisible();
    await expect(page.locator('.ve-note a[href="/quran/stories/'+story+'/"]')).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Open narrative focal comparisons and inspect the exact source limits "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("52 of 52 Quran narrative guides");
  for(const [story,ref,source,limit] of [
   ["meal","76:8","https://thaqalayn.com/hadith/29/1/44/13","No individual grade is shown"],
   ["good-word","14:24","https://thaqalayn.com/hadith/1/4/108/78","displayed English instead calls ʿAlī the root"],
   ["coastal-town","7:164","https://thaqalayn.com/quran/7/164","exegetical dispute"],
   ["petition","58:1","https://sunnah.com/abudawud:2214","ḥasan except the appended statement"],
   ["elephant","105:1","https://thaqalayn.com/quran/105/1","not independent chronological proof"]
  ] as const){
   await page.goto("/quran/stories/"+story+"/");
   const link=page.getByRole("link",{name:"Compare the focal verse"});
   await expect(link).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    await expect(page.locator(".ve-note")).toContainText(limit);
    await expect(page.locator('.ve-note a[href="'+source+'"]').first()).toBeVisible();
    await expect(page.locator('.ve-note a[href="/quran/stories/'+story+'/"]')).toBeVisible();
   }
  }
 });
}

for(const width of [320,390,1280,1440]){
 test("Context report routes distinguish interpretation and edition errors "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:855});
  for(const [id,ref,limit] of [["thaqalayn-13-41-4-1","4:83","This is a reference error"],["thaqalayn-1-4-12-3","24:55","grades this route weak"],["thaqalayn-28-1-22-3","1:6","not a Quranic proper name"],["thaqalayn-2-1-99-26","3:159","missing links"],["tirmidhi-2954","1:7","not independent Companion testimony"]] as const){
   await page.goto("/turath/reports/"+id+"/");
   await expect(page.locator(".rr-pair")).toContainText(limit);
   const verse=page.locator('#transmission-audit a[href="/quran/'+ref.replace(":","/")+'/#tafsir"]');
   await expect(verse).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await verse.click();
    await expect(page.locator('.ve-note a[href="/turath/reports/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}


for(const width of [390,1280]){
 test("new guided reading reciprocal routes and sequence at "+width,async({page})=>{
  test.setTimeout(60000);
  await page.setViewportSize({width,height:855});
  await page.goto("/research/?path=law-in-context&step=4");
  await expect(page.getByText("100 of 100 studies have guided checkpoints · 23 journeys")).toBeVisible();
  const region=page.getByRole("region",{name:"Evidence checkpoint"});
  await expect(region).toContainText("Quran 65:1");
  await page.getByRole("navigation",{name:"Next reading"}).getByRole("link",{name:/Next · Which alternatives/}).click();
  await expect(page).toHaveURL(/path=law-in-context&step=5#passage$/);
  await expect(region).toContainText("Quran 5:89");
  await expect(region).toContainText("al-Behbūdī did not select");
  await expect(region).toContainText("2 January 2027");
  const dossier=region.getByRole("link",{name:"Inspect the source dossier →"});
  await expect(dossier).toHaveAttribute("href","/turath/dossiers/oath-expiation/");
  await dossier.click();
  await expect(page).toHaveURL(/\/turath\/dossiers\/oath-expiation\/$/);
  await page.getByRole("link",{name:"Guided reading →"}).click();
  await expect(page).toHaveURL(/path=law-in-context&step=5/);
  await region.getByRole("link",{name:"Read the verse commentary →"}).click();
  await expect(page).toHaveURL(/\/quran\/5\/89\/#tafsir$/);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   const back=page.getByRole("navigation",{name:"Guided readings for this verse"}).getByRole("link",{name:/Law in context/});
   await back.click();
   await expect(page).toHaveURL(/path=law-in-context&step=5/);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 });
}

for(const width of [390,1440])test("grading provenance and source-specific follow-through at "+width,async({page})=>{
 test.setTimeout(90000);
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

for(const width of [390,1280])test("Kāmil Wārith numbering and translation attribution at "+width,async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width,height:850});
 await page.goto("/turath/reports/thaqalayn-24-2-14-12/");
 await page.getByRole("link",{name:"Compare the printed Arabic locator"}).click();
 await expect(page.getByText("Translation credited to Sayyid Mohsen Al-Husayni Al-Milani",{exact:false})).toBeVisible();
 await page.getByText("Browse matched passages (22)").click();
 await page.getByRole("link",{name:/24\/2\/79\/5 · pp\. 374–377/}).click();
 await page.getByText("Arabic comparison · pp. 374–377",{exact:false}).click();
 await expect(page.getByText("printed [622] numbers it separately",{exact:false})).toBeVisible();
 await expect(page.locator(".fw-reports").getByRole("link",{name:"English",exact:false})).toHaveAttribute("href","https://thaqalayn.com/hadith/24/2/79/5");
 await expect(page.getByRole("link",{name:"p. 375 · chain and editorial footnote"})).toBeVisible();
 await expect(page.getByRole("link",{name:"p. 377 · additional numbered route"})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
});


for(const width of [390,1440])for(const id of ["prophetic-teaching","rank-deputyship","justice-trust","prayer-guidance","divine-uniqueness","household-address","promise-time","covenant-obedience","authority-representation","succession-procedure","legal-disagreements","civil-reconciliation","karbala-choices"]){
 test(id+" source, dossier, and verse navigation at "+width,async({page})=>{
  test.setTimeout(180000);
  await page.setViewportSize({width,height:880});
  const journey=paths.find(p=>p.id===id)!;
  await page.goto(readAt(id,1));
  for(const [i,[study]] of journey.steps.entries()){
   const path=readAt(id,i+1);
   const g=guidedEvidence[study];
   const panel=page.getByRole("region",{name:"Evidence checkpoint"});
   await expect(panel).toContainText(g.limit);
   await expect(panel).toContainText(g.test);
   for(const w of [g.sunni,g.shia])await expect(panel.getByRole("link",{name:w.label+" ↗"})).toHaveAttribute("href",w.url);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   await panel.getByRole("link",{name:"Inspect the source dossier →"}).click();
   await expect(page).toHaveURL(new RegExp("/turath/dossiers/"+study+"/$"));
   await page.getByRole("link",{name:"Guided reading →"}).click();
   await expect(page).toHaveURL(new RegExp("path="+id+"&step="+(i+1)+"$"));
   await panel.getByRole("link",{name:"Read the verse commentary →"}).click();
   await expect(page).toHaveURL(new RegExp(checkpointVersePath(g.verse)+"$"));
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    const nav=page.getByRole("navigation",{name:"Guided readings for this verse"});
    const counts:Record<string,number>={"7:142":2,"7:187":2,"42:38":4,"33:6":3,"4:102":2,"49:9":2,"49:6":2};
    if(counts[g.verse])await expect(nav.getByRole("link")).toHaveCount(counts[g.verse]);
    await nav.locator('a[href="'+path+'"]').click();
   }else await page.goBack();
   await expect(panel).toContainText(g.limit);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(i+1<journey.steps.length){
    await page.getByRole("navigation",{name:"Next reading"}).getByRole("link",{name:"Next · "+journey.steps[i+1][1]+" →"}).click();
    await expect(page).toHaveURL(new RegExp("path="+id+"&step="+(i+2)+"#passage$"));
   }
  }
 });
}

for(const width of [390,1440])test("all five unmapped report provenance reviews at "+width,async({page})=>{
 test.setTimeout(90000);
 await page.setViewportSize({width,height:880});
 await page.goto("/turath/reports/");
 await expect(page.getByRole("region",{name:"Evidence coverage"})).toContainText("5 of 5 records without mapped routes have individual provenance reviews");
 await page.getByRole("navigation",{name:"Documentation gaps"}).getByRole("link",{name:"5 without mapped routes",exact:true}).click();
 await expect(page.locator("#reports-found")).toHaveText("5 records");
 for(const [id,kind,source,detail] of [
  ["thaqalayn-34-1-11-2","Omitted route","https://library.misbah-inc.com/faqih/1/46/","compiler’s prose"],
  ["thaqalayn-9-2-5-12","Anthology extract","https://sunnah.com/tirmidhi:3788","not a witness to every"],
  ["thaqalayn-32-1-156-3","Attributed text","https://babelmadina.com/livre/s_kanz/2977","not two independent routes"],
  ["thaqalayn-32-1-67-2","Attributed text","https://sunnah.com/bukhari:6830","not the exact retort"],
  ["thaqalayn-32-2-58-362","Attributed text","https://sunnah.com/bukhari:3181","do not give a connected transmission route"]
 ]){
  const card=page.locator('.rr-list a[href="/turath/reports/'+id+'/"]');
  await expect(card).toContainText("Route provenance reviewed · "+kind);
  await card.click();
  const panel=page.getByRole("region",{name:"Route provenance review"});
  await expect(panel).toContainText(kind+" · No selected route added");
  await expect(panel).toContainText(detail);
  await expect(panel.locator('a[href="'+source+'"]')).toBeVisible();
  await expect(panel).toContainText("No grade or Mizan assessment changed");
  await expect(page.getByText("No chain has been mapped for this record.",{exact:false})).toBeVisible();
  await expect(page.locator("#transmission-audit a[href^='/quran/']").first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  await page.getByRole("navigation",{name:"Documentation still to check"}).getByRole("link",{name:"Other records without mapped routes"}).click();
  await expect(page.locator("#reports-found")).toHaveText("5 records");
 }
});
