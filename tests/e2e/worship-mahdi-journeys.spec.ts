import {test,expect} from "@playwright/test";
import {guidedEvidence} from "../../apps/web/lib/guided-evidence";
import {paths,readAt} from "../../apps/web/lib/research";
for(const width of [390,1440])test("Worship and al-Qaim journeys provide meaningful destinations at "+width,async({page})=>{
 test.setTimeout(150000);
 await page.setViewportSize({width,height:880});
 for(const id of ["worship","mahdi"]){
  const path=paths.find(p=>p.id===id)!;
  await page.goto(readAt(id,1));
  await expect(page.getByRole("heading",{name:path.title})).toBeVisible();
  for(const [i,[step]] of path.steps.entries()){
   const note=guidedEvidence[step];
   const panel=page.getByRole("region",{name:"Evidence checkpoint"});
   await expect(panel).toContainText(note.limit);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   if(process.env.SIRAT_EMPTY_EDITION!=="1"){
    await panel.getByRole("link",{name:"Inspect the source dossier →"}).click();
    await expect(page).toHaveURL(new RegExp("/turath/dossiers/"+step+"/$"));
    await page.goBack();
    await panel.getByRole("link",{name:"Read the verse commentary →"}).click();
    await expect(page).toHaveURL(new RegExp("/quran/"+note.verse.replace(":","/")+"/#tafsir$"));
    await expect(page.locator(".ve-note").first()).toBeVisible();
    await page.goBack();
    if(i+1<path.steps.length)await page.getByRole("link",{name:"Next · "+path.steps[i+1][1]+" →"}).click();
   }else if(i+1<path.steps.length)await page.goto(readAt(id,i+2));
  }
 }
});
