import {test,expect} from "@playwright/test";
import {paths,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";

for(const width of [390,1440])for(const id of ["prophetic-teaching","rank-deputyship","justice-trust"]){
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
    if(g.verse==="7:142")await expect(nav.getByRole("link")).toHaveCount(2);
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
