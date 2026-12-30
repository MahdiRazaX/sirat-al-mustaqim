import {expect,test} from "@playwright/test";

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
