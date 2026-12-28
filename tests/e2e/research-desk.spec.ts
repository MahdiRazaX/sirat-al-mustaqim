// Run separately from community.spec.ts using a new disposable local publisher.
// Never send either credential to a deployed instance.
import {test,expect} from "@playwright/test";
import type {ReviewItem,PublishedNote} from "../../apps/web/lib/community";

const origin="http://localhost:3011";
test.use({baseURL:origin,trace:"off",serviceWorkers:"block"});
test.skip(process.env.SIRAT_COMMUNITY_E2E!=="1"||!process.env.CRON_SECRET,"An isolated local server and a disposable scheduler key are required.");

test("one daily proposal stays private until the owner releases its exact public preview",async({browser,baseURL,request})=>{
 test.setTimeout(120000);
 expect(baseURL).toBe(origin);
 const invite=process.env.SIRAT_TEST_PUBLISHER;
 if(!invite)throw Error("Missing test-only publisher invitation");
 const url=origin+"/api/community/research-cron/";
 expect((await request.get(url,{maxRedirects:0})).status()).toBe(401);
 const headers={Authorization:"Bearer "+process.env.CRON_SECRET};
 const scheduled=await request.get(url,{headers,maxRedirects:0,timeout:60000});
 expect(scheduled.status()).toBe(200);
 expect(["ready","already-run"]).toContain((await scheduled.json()).state);
 const repeat=await request.get(url,{headers,maxRedirects:0});
 expect((await repeat.json()).state).toBe("already-run");
 const overview=await request.post(origin+"/api/community/overview/",{headers:{origin},data:{},maxRedirects:0});
 expect(overview.status()).toBe(401);
 const context=await browser.newContext({baseURL:origin,serviceWorkers:"block"});
 await context.route("**/*",r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
 try{
  const p=await context.newPage();
  const cdp=await context.newCDPSession(p);
  await cdp.send("WebAuthn.enable");
  await cdp.send("WebAuthn.addVirtualAuthenticator",{options:{protocol:"ctap2",transport:"internal",
   hasResidentKey:true,hasUserVerification:true,isUserVerified:true,automaticPresenceSimulation:true}});
  await p.goto("/review/");
  await p.getByText("Accept a publisher invitation",{exact:true}).click();
  await p.getByLabel("Invitation code").fill(invite);
  await p.getByRole("button",{name:"Register a passkey"}).click();
  await p.getByRole("button",{name:/^AI research/}).click({timeout:15000});
  const wait=p.waitForResponse(r=>r.url()===origin+"/api/community/queue/"&&r.request().postDataJSON()?.source==="study");
  await p.getByLabel("Research type").selectOption("study");
  const [item]:ReviewItem[]=await (await wait).json();
  expect(item.research?.category).toBe("study");
  expect(item.aiState).toBe("complete");
  const notes=async():Promise<PublishedNote[]>=>{
   const r=await request.get(origin+"/api/community/published/?study="+item.study,{maxRedirects:0});
   expect(r.status()).toBe(200);
   return r.json();
  };
  expect((await notes()).some(n=>n.id===item.id)).toBe(false);
  await expect(p.locator(".rv-preview")).toContainText("AI-generated research");
  await expect(p.locator(".rv-preview")).toContainText(item.claim);
  await p.getByRole("radio",{name:"Approve and publish"}).check();
  const reason="Local-only publisher notes must remain private.";
  await p.locator("#rv-reason").fill(reason);
  for(const box of await p.locator(".rv-checks input").all())await box.check();
  await p.getByRole("button",{name:"Approve and publish"}).click();
  await expect(p.getByText("Research note published.",{exact:true})).toBeVisible();
  const result=(await notes()).find(n=>n.id===item.id);
  expect(result).toMatchObject({research:item.research,claim:item.claim,objection:item.objection});
  for(const k of ["ai","digest","history","excerpt","attachment","author_id"])expect(result).not.toHaveProperty(k);
  expect(JSON.stringify(result)).not.toContain(reason);
  // Public Mizan rendering requires the licensed edition snapshot. The empty
  // open-source build still verifies the release projection and withdrawal.
  if(item.study.startsWith("reading-")||(await request.get(origin+"/api/research/source-preview/")).ok()){
   const reader=await context.newPage();
   await reader.goto(item.study.startsWith("reading-")?"/explore/"+item.study.slice(8)+"/":"/mizan/"+item.study+"/");
   await expect(reader.locator("#note-"+item.id)).toContainText("AI-generated research");
  }
  await p.getByRole("button",{name:"Published",exact:true}).click();
  await p.getByRole("radio",{name:"Withdraw",exact:true}).check();
  await p.locator("#rv-reason").fill("Removing this local-only publication.");
  await p.locator(".rv-checks input").check();
  await p.getByRole("button",{name:"Withdraw",exact:true}).click();
  await expect(p.getByText("Research note withdrawn.",{exact:false})).toBeVisible();
  const removed=(await notes()).find(n=>n.id===item.id);
  expect(removed?.withdrawn).toBe(true);
  expect(removed).not.toHaveProperty("claim");
  expect(removed).not.toHaveProperty("research");
 }finally{await context.close()}
});
