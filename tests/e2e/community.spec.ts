// Local disposable database and synthetic submissions only. Every account is independent.
import {expect, test, type Browser, type BrowserContext, type Page} from "@playwright/test";
import {randomUUID} from "node:crypto";
import type {Action, Identity, PublishedNote, Receipt, ReviewItem, Submission} from "../../apps/web/lib/community";

const origin="http://localhost:3011";
test.use({baseURL:origin, trace:"off", serviceWorkers:"block"});
test.skip(process.env.SIRAT_COMMUNITY_E2E!=="1", "Requires the disposable local community service and staff invitations.");

const excerpt="This synthetic example names four participants. Private evidence for local testing only.";
const file=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=","base64");
const source={
  title:"Synthetic source for local testing",author:"Test compiler",edition:"Synthetic edition",
  locator:"Hadith 2404d",url:"https://sunnah.com/muslim:2404d",
  claim:"The example names four participants.",objection:"The order of their arrival is unclear.",
};
const staffReason="Synthetic staff decision for this local test.";
const withdrawal="Withdrawn for a correction to the example.";

async function newUser(browser:Browser,contexts:BrowserContext[],path="/about/"){
  const context=await browser.newContext({baseURL:origin,serviceWorkers:"block"});
  contexts.push(context);
  await context.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
  const page=await context.newPage();
  const cdp=await context.newCDPSession(page);
  await cdp.send("WebAuthn.enable");
  await cdp.send("WebAuthn.addVirtualAuthenticator",{options:{
    protocol:"ctap2",transport:"internal",hasResidentKey:true,hasUserVerification:true,
    isUserVerified:true,automaticPresenceSimulation:true,
  }});
  await page.goto(path,{waitUntil:"domcontentloaded"});
  expect(new URL(page.url()).origin).toBe(origin);
  return page;
}

async function post<T>(page:Page,action:string,data:unknown,expected=[200]):Promise<T>{
  const result=await page.evaluate(async ({origin,action,data})=>{
    if(location.origin!==origin)throw Error("Unexpected community test origin");
    const response=await fetch("/api/community/"+action+"/",{
      method:"POST",redirect:"error",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),
    });
    return {status:response.status,value:await response.json()};
  },{origin,action,data});
  expect(expected,action+" response").toContain(result.status);
  return result.value;
}

async function enroll(page:Page,role:"publisher"){
  const invite=process.env["SIRAT_TEST_"+role.toUpperCase()];
  if(!invite)throw Error("Missing disposable invitation for "+role);
  const options=await post<PublicKeyCredentialCreationOptionsJSON>(page,"begin",{register:true,invite});
  const response=await page.evaluate(async json=>{
    const publicKey=PublicKeyCredential.parseCreationOptionsFromJSON(json);
    const credential=await navigator.credentials.create({publicKey});
    if(!(credential instanceof PublicKeyCredential))throw Error("Missing virtual credential");
    return credential.toJSON();
  },options);
  const user=await post<Identity>(page,"finish",{response});
  expect(user).toMatchObject({signedIn:true,role});
}

async function contribute(page:Page){
  await page.getByRole("button",{name:"Create a passkey"}).click();
  await expect(page.getByRole("heading",{name:"Your submissions"})).toBeVisible({timeout:15000});
  await expect(page.locator("#draft-study")).toHaveValue("mubahilah");
  for(const [key,value] of Object.entries(source))await page.locator("#draft-"+key).fill(value);
  await page.locator("#draft-file").setInputFiles({name:"private.txt",mimeType:"text/plain",buffer:Buffer.from(excerpt)});
  await expect(page.locator("#draft-excerpt")).toHaveValue(excerpt);
  const send=page.getByRole("button",{name:"Submit for review"});
  await expect(send).toBeDisabled();
  await page.getByLabel("I have permission").check();
  await expect(send).toBeDisabled();
  await page.getByLabel("I agree to send").check();
  await expect(send).toBeEnabled();
  await page.locator("#draft-attachment").setInputFiles({name:"example.png",mimeType:"image/png",buffer:file});
  await expect(send).toBeDisabled();
  await page.getByLabel("I have permission").check();
  await page.getByLabel("I agree to send").check();
  const submitted=page.waitForResponse(origin+"/api/community/submit/");
  await send.click();
  const response=await submitted;
  expect(response.ok()).toBe(true);
  const receipt:Receipt=await response.json();
  await expect(page.locator(".draft-receipts")).toContainText(receipt.id);
  await expect(send).toBeDisabled();
  return receipt;
}

async function visibleNote(page:Page,receipt:Receipt){
  const notes:PublishedNote[]=await page.evaluate(async study=>{
    const res=await fetch("/api/community/published/?study="+encodeURIComponent(study),{
      credentials:"omit",cache:"no-store",redirect:"error",
    });
    if(!res.ok)throw Error("Public notes lookup failed");
    return res.json();
  },receipt.study);
  const body=JSON.stringify(notes);
  for(const field of ["excerpt","attachment","requestId","ai","digest","history","consent"]){
    expect(notes.every(note=>!(field in note))).toBe(true);
  }
  for(const privateText of [excerpt,file.toString("base64"),staffReason])expect(body).not.toContain(privateText);
  return notes.find(note=>note.id===receipt.id);
}

async function item(page:Page,receipt:Receipt,status="all"){
  const rows=await post<ReviewItem[]>(page,"queue",{page:1,status});
  const row=rows.find(entry=>entry.id===receipt.id);
  if(!row)throw Error("Expected the submitted item in the "+status+" queue");
  return row;
}

function decide(page:Page,row:ReviewItem,action:Action,expected=[200]){
  return post(page,"decide",{id:row.id,digest:row.digest,action,confirmed:true,finalReview:true,independent:true,rightsChecked:true,fileChecked:true,
    reason:action==="withdraw"?withdrawal:staffReason},expected);
}

test("the publisher alone reviews completed AI checks and releases the exact revision",async({browser,baseURL})=>{
  test.setTimeout(120_000);
  expect(baseURL).toBe(origin);
  const contexts:BrowserContext[]=[];
  try{
    const writer=await newUser(browser,contexts,"/contribute/?study=mubahilah");
    const note=await contribute(writer);
    await post(writer,"logout",{});
    const options=await post<PublicKeyCredentialRequestOptionsJSON>(writer,"begin",{register:false,invite:""});
    const assertion=await writer.evaluate(async json=>{
      const publicKey=PublicKeyCredential.parseRequestOptionsFromJSON(json);
      const credential=await navigator.credentials.get({publicKey});
      if(!(credential instanceof PublicKeyCredential))throw Error("Missing passkey");
      return credential.toJSON();
    },options);
    const returning=await post<Identity>(writer,"finish",{response:assertion});
    expect(returning.receipts.map(r=>r.id)).toContain(note.id);
    await post(writer,"finish",{response:assertion},[409,401]);
    const story=await post<Receipt>(writer,"submit",{
      ...source,study:"reading-trusts",kind:"story",title:"Synthetic account of a gathering",
      claim:"The example names four participants who gathered at the same place.",
      locator:"Hadith 3788",url:"https://sunnah.com/tirmidhi:3788",
      excerpt,consent:true,requestId:randomUUID(),attachment:null,
    } satisfies Submission);
    for(const receipt of [note,story]){
      expect(receipt.status).toBe("pending");
      expect(await visibleNote(writer,receipt)).toBeUndefined();
    }
    await post(writer,"queue",{page:1,status:"all"},[403]);
    const publisher=await newUser(browser,contexts);
    await enroll(publisher,"publisher");

    for(const receipt of [note,story]){
      await expect.poll(async()=>(await item(publisher,receipt,"pending")).aiState,{timeout:20000}).toBe("complete");
      const pending=await item(publisher,receipt);
      expect(pending.excerpt).toBe(excerpt);
      if(receipt===note){
        expect(pending.attachment).toMatchObject({type:"image/png",size:file.length});
        const fileUrl=origin+"/api/community/file/?id="+encodeURIComponent(receipt.id);
        const denied=await writer.request.get(fileUrl,{maxRedirects:0});
        expect([401,403,404]).toContain(denied.status());
        const evidence=await publisher.request.get(fileUrl,{maxRedirects:0});
        expect(evidence.headers()["content-disposition"]).toContain("attachment");
        expect(await evidence.body()).toEqual(file);
      }
      await decide(writer,pending,"publish",[403]);
      expect(pending.ai?.version).toBe(2);
      expect(!!pending.ai?.historian).toBe(receipt===story);
      expect(pending.actions).toEqual(["publish","revise","reject"]);
      await decide(publisher,pending,"approve",[400]);
      await post(publisher,"decide",{id:pending.id,digest:pending.digest,action:"publish",reason:staffReason,confirmed:true},[400]);
      const stale={...pending,digest:pending.digest.replace(/^./,c=>c==="a"?"b":"a")};
      await decide(publisher,stale,"publish",[409]);
      expect(await visibleNote(writer,receipt)).toBeUndefined();
      if(receipt===story){
        await publisher.goto("/review/");
        await expect(publisher.getByRole("heading",{name:"AI historical review"})).toBeVisible();
        await publisher.getByRole("radio",{name:"Approve and publish"}).check();
        await publisher.locator("#rv-reason").fill(staffReason);
        const boxes=publisher.locator(".rv-checks input");
        expect(await boxes.count()).toBe(4);
        for(const box of await boxes.all())await box.check();
        const response=publisher.waitForResponse(origin+"/api/community/decide/");
        await publisher.getByRole("button",{name:"Approve and publish"}).click();
        expect((await response).status()).toBe(200);
      }else await decide(publisher,pending,"publish");
      await decide(publisher,pending,"publish",[403,409]);
      expect(await visibleNote(writer,receipt)).toMatchObject({withdrawn:false,kind:pending.kind,claim:pending.claim,study:receipt.study});
      if(receipt===story){
        const reader=await writer.context().newPage();
        await reader.goto(origin+"/explore/trusts/");
        await expect(reader.locator("#community")).toContainText(pending.claim);
        await expect(reader.locator("#community")).not.toContainText(excerpt);
        await reader.close();
      }
      const released=await item(publisher,receipt);
      expect(released.status).toBe("published");
      await decide(publisher,released,"withdraw");
      const removed=await visibleNote(writer,receipt);
      expect(removed).toMatchObject({withdrawn:true,reason:withdrawal});
      expect(JSON.stringify(removed)).not.toContain(pending.claim);
    }
    await writer.getByRole("button",{name:"Refresh status"}).click();
    await expect(writer.locator(".draft-receipts strong")).toHaveText(["Withdrawn","Withdrawn"]);
  }finally{
    await Promise.all(contexts.map(context=>context.close()));
  }
});
