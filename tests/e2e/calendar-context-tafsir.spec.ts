import {test,expect} from "@playwright/test";
const cases=[
 ["qadr-19","97:3","The comparison with a thousand months"],
 ["dahw-al-ard","79:30","The earth spread out for provision"],
 ["tarwiyah","2:198","Pilgrimage, lawful livelihood and remembrance"],
 ["tashriq","22:28","Pilgrimage benefits and the known days"],
 ["ali-fatima","30:21","Mutual tranquility, affection and mercy"],
 ["masjid-nabi","9:108","A foundation of piety rather than a calendar day"]
] as const;
for(const width of [390,1440])test("Calendar to verse comparison and back at "+width,async({page})=>{
 test.setTimeout(110000);
 await page.setViewportSize({width,height:850});
 await page.goto("/quran/tafsir/");
 await expect(page.getByLabel("Tafsir coverage")).toContainText("76 of 76 distinct verses linked in the current connected calendar readings");
 await expect(page.getByLabel("Tafsir coverage")).toContainText("388 of 6,236 Quran verses (6.22%)");
 for(const [id,ref,title] of cases){
   const url="/calendar/readings/?event="+id;
   const href="/quran/"+ref.replace(":","/")+"/#tafsir";
   await page.goto(url);
   const link=page.locator(".hc-reading").getByRole("link",{name:"Comparative tafsir · "+ref+" · "+title+" →",exact:true});
   await expect(link).toHaveAttribute("href",href);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
     await link.click();
     const note=page.locator(".ve-note");
     await expect(note).toContainText(title);
     await expect(note).toContainText("Independent review pending");
     const back=note.locator('a[href="'+url+'"]');
     await expect(back).toBeVisible();
     await back.click();
     await expect(link).toBeVisible();
   }
 }
});
