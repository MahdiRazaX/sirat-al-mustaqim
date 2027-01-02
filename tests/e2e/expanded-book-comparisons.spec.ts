import {test,expect} from "@playwright/test";

const cases=[
 ["saduq-one-god","https://sunnah.com/muslim:179a","independent eyewitnesses","2:255"],
 ["forty-repentance","https://sunnah.com/tirmidhi:3537","ḥasan gharīb","4:17"],
 ["risalat-al-huquq","https://sunnah.com/bukhari:6014","chain for the whole treatise","1:5"],
 ["hilli-imamate","https://sunnah.com/bukhari:7144","named weak judgment","4:59"],
 ["tabatabai-quran-islam","https://sunnah.com/bukhari:335","editorial connections","7:158"],
 ["subhani-hujurat","https://sunnah.com/bukhari:2704","not a fresh independent witness","49:9"],
] as const;

for(const width of [390,1440]){
 test("expanded book close readings, cited reports and reader backlinks at "+width,async({page})=>{
  await page.setViewportSize({width,height:855});
  test.setTimeout(90000);
  await page.goto("/turath/books/?review=compared");
  await expect(page.getByLabel("Book comparison coverage")).toContainText("30 of 100 original and expanded book guides");
  await expect(page.locator(".tc-card")).toHaveCount(30);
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
    await expect(page.getByLabel("Turath · Comparative guide readings (thematic links)").locator('a[href="/turath/reading/'+id+'/"]').first()).toBeVisible();
   }
  }
 });
}
