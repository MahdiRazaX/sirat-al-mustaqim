import {test,expect} from "@playwright/test";
for(const width of [390,1440]){
 test("Biography chapter to individual tafsir and back "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:850});
  await page.goto("/quran/tafsir/");
  await expect(page.locator(".taf-coverage")).toContainText("51 of 51 distinct verses linked in the fourteen household life chapters");
  await expect(page.locator(".taf-coverage")).toContainText("388 of 6,236 Quran verses (6.22%)");
  for(const [id,ref,period,title] of [
   ["muhammad","93:6","1","Shelter before the prophetic mission"],
   ["fatima","33:41","3","Remembrance and the prayer taught to Fāṭimah"],
   ["husayn","16:91","2","Covenants and the limits of historical inference"],
   ["sajjad","2:271","4","The recipient’s dignity and concealed charity"],
   ["baqir","2:125","2","The station of Abraham and a transmitted pilgrimage"],
   ["sadiq","2:125","1","The station of Abraham and a transmitted pilgrimage"],
   ["mahdi","5:101","5","Limits on questioning and the attributed occultation reply"]
  ] as const){
   await page.goto("/timeline/household/"+id+"/");
   const nav=page.getByRole("navigation",{name:"Commentaries discussed in relation to this life"});
   const link=nav.getByRole("link",{name:ref+" · "+title+" →",exact:true});
   await expect(link).toHaveAttribute("href","/quran/"+ref.replace(":","/")+"/#tafsir");
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await link.click();
    const note=page.locator(".ve-note");
    await expect(note).toContainText(title);
    await expect(note.locator('a[href="https://quran.com/'+ref+'/tafsirs/en-tafisr-ibn-kathir"]')).toBeVisible();
    await expect(note.locator('a[href="https://thaqalayn.com/quran/'+ref.replace(":","/")+'"]')).toBeVisible();
    const back=note.locator('a[href="/timeline/household/'+id+'/#life-period-'+period+'"]');
    await expect(back).toBeVisible();
    await back.click();
    await expect(page.locator("#life-period-"+period)).toBeVisible();
   }
  }
 });
}
