import {test,expect} from "@playwright/test";
import {paths,readAt} from "../../apps/web/lib/research";
import {guidedEvidence,checkpointVersePath} from "../../apps/web/lib/guided-evidence";

for(const width of [320,1440]){
 test("Kinship and inheritance journey with reciprocal dossier navigation at "+width,async({page})=>{
  test.setTimeout(120000);
  await page.setViewportSize({width,height:850});
  const journey=paths.find(p=>p.id==="kinship-property")!;
  for(const [i,[id]] of journey.steps.entries()){
   const path=readAt(journey.id,i+1);
   const note=guidedEvidence[id];
   await page.goto(path);
   const panel=page.getByRole("region",{name:"Evidence checkpoint"});
   await expect(panel).toContainText(note.limit);
   await expect(panel).toContainText(note.test);
   await expect(panel.getByRole("link",{name:note.sunni.label+" ↗"})).toHaveAttribute("href",note.sunni.url);
   await expect(panel.getByRole("link",{name:note.shia.label+" ↗"})).toHaveAttribute("href",note.shia.url);
   await expect(panel.getByRole("link",{name:"Read the verse commentary →"})).toHaveAttribute("href",checkpointVersePath(note.verse));
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
   await panel.getByRole("link",{name:"Inspect the source dossier →"}).click();
   await expect(page).toHaveURL(new RegExp("/turath/dossiers/"+id+"/$"));
   const back=page.getByRole("link",{name:"Guided reading →"});
   await expect(back).toHaveAttribute("href",path);
   await back.click();
   await expect(page.getByRole("region",{name:"Evidence checkpoint"})).toContainText(note.limit);
  }
 });
}
