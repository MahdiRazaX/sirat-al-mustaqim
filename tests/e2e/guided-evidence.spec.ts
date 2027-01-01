import {test,expect} from "@playwright/test";
import {paths,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";

test("each journey step exposes its actual contrasting sources and precise evidence routes",async({page})=>{
 test.setTimeout(180000);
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
});
