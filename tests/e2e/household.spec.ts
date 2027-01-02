import {test,expect} from "@playwright/test";
import {AxeBuilder} from "@axe-core/playwright";

test.use({viewport:{width:360,height:800}});

test("Arabic verse lookup distinguishes the later commentator from those at Mubāhalah",async({page})=>{
 await page.goto("/timeline/household/");
 const filter=page.getByLabel("Find a person, place or verse");
 await expect(page.locator("#hh-rows li")).toHaveCount(14);
 await filter.fill("٣:٦١");
 await expect(page.locator("#hh-rows li")).toHaveCount(6);
 await expect(page.locator("#life-rida")).toContainText("later commentator");
 await page.locator("#life-rida a").click();
 await expect(page.locator(".hh-body")).toContainText("lived generations after Mubāhalah");
 await expect(page.locator("#hh-study a[href='/explore/?ref=3:61']")).toHaveCount(1);
 await expect(page.locator("#hh-study a[href='/mizan/mubahilah/']")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
test("the timeline keeps disputed years visible with both language witnesses and connected lives",async({page})=>{
 await page.goto("/timeline/household/");
 const filter=page.getByLabel("Find a person, place or verse");
 await filter.fill("الهادي");
 await expect(page.locator("#hh-rows li")).toHaveCount(1);
 await page.locator("#life-hadi a").click();
 await expect(page.locator("#hh-dates")).toContainText(/254 AH.*252 AH.*254 AH/);
 await expect(page.locator('#hh-dates a[href="https://thaqalayn.com/ar/chapter/1/4/123"]')).toHaveCount(1);
 await expect(page.locator('#hh-dates a[href="https://thaqalayn.com/chapter/1/4/123"]')).toHaveCount(1);
 const checks=await new AxeBuilder({page}).include(".hh-page").withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 expect(checks.violations.map(v=>v.id)).toEqual([]);
 await page.getByRole("navigation",{name:"Linked lives"}).locator('a[href="/timeline/household/askari/"]').click();
 await page.getByRole("navigation",{name:"Continue the chronology"}).locator('a[href="/timeline/household/mahdi/"]').click();
 await expect(page.locator("#hh-dates")).toContainText(/255 AH.*256 AH/);
 await expect(page.locator("#hh-sources")).toContainText("Mirʾāt al-ʿuqūl 4/1");
});

for(const width of [390,1440])test("Dalālah context links reach exact verse comparisons and return at "+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto("/quran/tafsir/");
 const coverage=page.getByRole("complementary",{name:"Tafsir coverage"});
 await expect(coverage).toContainText("448 in-context close readings");
 await expect(coverage).toContainText("155 of 155 distinct verses in the extended Dalālah");
 await expect(coverage).toContainText("5,788");
 for(const [id,ref,grammar,source,limit] of [
  ["temporary-marriage","4:25",27,"https://quran.ksu.edu.sa/tafseer/katheer/sura4-aya25.html","does not by itself settle"],
  ["context-2-186","50:16",10,"https://quran.ksu.edu.sa/tafseer/katheer/sura50-aya16.html","real exegetical difference"],
  ["thaqalayn","4:80",2,"https://quran.com/4:80/tafsirs/en-tafisr-ibn-kathir","different arguments"],
  ["oath-expiation","58:4",3,"https://quran.ksu.edu.sa/tafseer/katheer/sura58-aya4.html","do not make the two offences"],
  ["straight-path","6:153",4,"https://quran.ksu.edu.sa/tafseer/katheer/sura6-aya153.html","not separate Companion witnesses"],
  ["kufa-letters","4:94",9,"https://quran.ksu.edu.sa/tafseer/katheer/sura4-aya94.html","not independent witnesses"],
  ["twelve-successors","50:36",10,"https://quran.com/50:36/tafsirs/en-tafisr-ibn-kathir","not proof"]
 ] as const){
  const href="/quran/"+ref.replace(":","/")+"/#tafsir";
  await page.goto("/dalalah/"+id+"/#uses");
  const link=page.getByRole("link",{name:"Compare tafsir · "+ref,exact:true});
  await expect(link).toHaveAttribute("href",href);
  await expect(page.locator("#uses a[href='https://corpus.quran.com/wordmorphology.jsp?location=("+ref+":"+grammar+")']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  if(process.env.SIRAT_EMPTY_EDITION!=="1"){
   await link.click();
   const note=page.locator(".ve-note");
   await expect(note).toContainText(limit);
   await expect(note.locator("a[href='"+source+"']")).toBeVisible();
   const nur=ref==="58:4"?"https://al-islam.org/sw/node/29768":ref==="6:153"?"https://al-islam.org/fr/node/29394":ref==="50:36"?"https://al-islam.org/pt/node/29746":"https://thaqalayn.com/quran/"+ref.replace(":","/");
   await expect(note.locator("a[href='"+nur+"']")).toBeVisible();
   if(ref==="4:94")await expect(note.locator("a[href='https://sunnah.com/tirmidhi/47/82']")).toBeVisible();
   await note.locator("a[href='/dalalah/"+id+"/#uses']").click();
   await expect(link).toBeVisible();
  }
  await page.goto("/quran/tafsir/?q="+encodeURIComponent(ref));
  await expect(page.locator(".ve-index ol a")).toHaveCount(1);
  await expect(page.locator(".ve-index ol a")).toHaveAttribute("href",href);
 }
 await page.goto("/dalalah/oath-expiation/#uses");
 await expect(page.getByRole("link",{name:"Compare tafsir · 58:4",exact:true})).toHaveCount(1);
});
