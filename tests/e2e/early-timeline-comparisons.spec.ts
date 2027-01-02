import {test,expect} from "@playwright/test";
const cases=[
 ["event-0","migration","9:40","https://sunnah.com/bukhari:3653"],
 ["event-1","ghadir","5:67","https://thaqalayn.com/hadith/29/1/26/2"],
 ["event-3","succession-634","42:38","https://sunnah.com/muslim:1823a"],
 ["event-4","council-644","4:58","https://sunnah.com/bukhari:3700"],
 ["event-5","accession-656","28:83","https://najafdesertlibrary.com/book/تاريخ-الطبري/v/3/p/484"],
 ["event-7","nahrawan","4:59","https://sunnah.com/muslim:1066g"],
 ["event-8","settlement-661","49:9","https://sunnah.com/bukhari:2704"]
] as const;
for(const width of [390,1440])test("All twelve timeline comparisons with seven actual round trips at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:830});
 await page.goto("/timeline/");
 await expect(page.locator(".timeline article a[href^='/turath/history/#']")).toHaveCount(12);
 for(const [anchor,key,ref,url] of cases){
  await page.locator("#"+anchor+" a[href='/turath/history/#"+key+"']").click();
  await expect(page).toHaveURL(new RegExp("/turath/history/#"+key+"$"));
  await expect(page.locator(".historical-account")).toHaveCount(12);
  const account=page.locator("#"+key);
  await expect(account.getByRole("heading",{name:"Sunni account"})).toBeVisible();
  await expect(account.getByRole("heading",{name:"Twelver Shia account"})).toBeVisible();
  await expect(account.locator('a[href="'+url+'"]').first()).toBeVisible();
  await expect(account.getByRole("heading",{name:"What could change this reading"})).toBeVisible();
  await expect(account.locator('a[href="/timeline/#'+anchor+'"]')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await account.getByRole("link",{name:"Quran · "+ref,exact:true}).click();
  await expect(page).toHaveURL(new RegExp("/quran/"+ref.replace(":","/")+"/$"));
  await page.getByRole("navigation",{name:"Explore this verse"}).getByRole("button",{name:"History",exact:true}).click();
  await expect(page.locator('a[href="/turath/history/#'+key+'"]')).toBeVisible();
  await page.locator('a[href="/turath/history/#'+key+'"]').click();
  await page.locator("#"+key+' a[href="/timeline/#'+anchor+'"]').click();
  await expect(page).toHaveURL(new RegExp("/timeline/#"+anchor+"$"));
 }
});
