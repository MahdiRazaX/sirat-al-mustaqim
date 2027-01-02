import {expect,test} from "@playwright/test";

test("calendar comparisons link both ways without merging dates",async({page})=>{
 test.setTimeout(60000);
 for(const width of [320,390,1280,1440]){
  await page.setViewportSize({width,height:820});
  await page.goto("/calendar/prophet-birth/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await expect(compare.getByRole("link",{name:/12 Rabīʿ I/})).toHaveCount(1);
  await expect(compare.getByRole("link",{name:/17 Rabīʿ I/})).toHaveCount(1);
  await compare.getByRole("link",{name:/12 Rabīʿ I/}).click();
  await expect(page).toHaveURL(/event=mawlid-12/);
  const annual=page.getByRole("region",{name:"Annual calendar comparison"}).filter({hasText:"The reading records 12 Rabīʿ I"});
  await expect(annual).toContainText("The reading records 12 Rabīʿ I");
  await expect(annual.getByRole("link",{name:/17 Rabi al-Awwal/})).toBeVisible();
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:/Ṣaḥīḥ Muslim 1162e/})).toBeVisible();
  await page.evaluate(()=>document.fonts.ready);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.getByRole("link",{name:/17 Rabi al-Awwal/}).click();
  await expect(page).toHaveURL(/\/calendar\/prophet-birth\/$/);
 }
 await page.goto("/calendar/fatima-rabi/");
 await expect(page.getByRole("region",{name:"Connected calendar comparison"})).toContainText("8 Rabīʿ II");
 await page.goto("/calendar/tasua/");
 await expect(page.getByRole("region",{name:"Connected calendar comparison"})).toContainText("earlier report of an intended ninth-day fast");
});

for(const width of [390,1440])test("calendar historical readings and final-day variant at "+width,async({page})=>{
 test.setTimeout(60000);
 await page.setViewportSize({width,height:820});
 for(const [id,source,verse] of [
  ["uhud","Ṣaḥīḥ al-Bukhārī 4072","3/121"],
  ["jamal","Battle of Jamal","49/9"],
  ["jawad-passing","Al-Kāfī 1/4/122/0","19/12"],
 ]){
  await page.goto("/calendar/"+id+"/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await compare.locator('a[href*="event='+id+'"]').click();
  await expect(page).toHaveURL(new RegExp("event="+id));
  const annual=page.getByRole("region",{name:"Annual calendar comparison"});
  if(id==="jawad-passing"){
   await expect(annual).toContainText("Final day");
   await expect(annual).toContainText("29 or 30");
  }
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:new RegExp(source)})).toBeVisible();
  await expect(page.locator(".hc-reading a[href='/quran/"+verse+"/']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.locator('a[href="/calendar/'+id+'/"]').click();
  await expect(page).toHaveURL(new RegExp("/calendar/"+id+"/$"));
 }
});

for(const width of [390,1440])test("calendar devotional and pilgrimage routes at "+width,async({page})=>{
 test.setTimeout(60000);
 await page.setViewportSize({width,height:820});
 for(const [id,source,verse] of [
  ["ziyarat-ashura","Kāmil al-Ziyārāt 2/71/1","20/109"],
  ["ziyarat-arbaeen","Tahdhīb al-aḥkām","16/44"],
  ["ziyarat-husayn-shaban","Kāmil al-Ziyārāt 2/72/1","39/53"],
  ["dua-arafah","Mustadrak al-wasāʾil","16/78"],
  ["tarwiyah","Al-Kāfī 4/3/157/1","2/197"],
  ["tashriq","Ṣaḥīḥ Muslim 1141b","2/203"],
 ]){
  await page.goto("/calendar/"+id+"/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await compare.locator('a[href*="event='+id+'"]').click();
  await expect(page).toHaveURL(new RegExp("event="+id));
  const annual=page.getByRole("region",{name:"Annual calendar comparison"});
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:new RegExp(source)})).toBeVisible();
  await expect(page.locator(".hc-reading a[href='/quran/"+verse+"/']")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.locator('a[href="/calendar/'+id+'/"]').click();
  await expect(page).toHaveURL(new RegExp("/calendar/"+id+"/$"));
 }
});

for(const width of [390,1440])test("Remaining recurrent devotion and historical-year readings at "+width,async({page})=>{
 test.setTimeout(60000);
 await page.setViewportSize({width,height:820});
 for(const [id,source,verse] of [
  ["new-year","Ṣaḥīḥ al-Bukhārī 3934","9/36"],["raghaib","Iqbāl al-aʿmāl 3:185","97/1"],
  ["dua-ummdawud","Iqbāl al-aʿmāl 3:241","2/186"],["dua-kumayl","Miṣbāḥ al-mutahajjid p. 852","7/156"],
  ["dua-jawshan","Al-Miṣbāḥ p. 247","7/180"],["dua-iftitah","Iqbāl al-aʿmāl 1:138","15/49"]
 ]){
  await page.goto("/calendar/"+id+"/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await compare.locator('a[href*="event='+id+'"]').click();
  const record=page.locator(".hc-reading").filter({has:page.locator('a[href="/calendar/'+id+'/"]')});
  const annual=record.getByRole("region",{name:"Annual calendar comparison"});
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:new RegExp(source)})).toBeVisible();
  await expect(record.locator("a[href='/quran/"+verse+"/']").first()).toBeVisible();
  if(id==="raghaib"){
   await expect(page.locator(".hc-selected")).toContainText("Thursday");
   await expect(page.getByText("This selection is the Thursday daylight date",{exact:false})).toBeVisible();
   await expect(annual).toContainText("First Thursday evening of Rajab");
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.locator('a[href="/calendar/'+id+'/"]').click();
  await expect(page).toHaveURL(new RegExp("/calendar/"+id+"/$"));
 }
});

for(const width of [390,1440])test("Remaining eight historical calendar readings at "+width,async({page})=>{
 test.setTimeout(120000);
 await page.setViewportSize({width,height:820});
 for(const [id,source,verse] of [
  ["tasua","Al-Kāfī 4/2/61/7","5/8"],["habib-zuhayr","Al-Irshād 2:92","33/23"],
  ["karbala-burial","Al-ʿAbbās Shrine","17/70"],["ruqayya","Tārīkh Madīnat Dimashq 69:206","93/9"],
  ["eid-zahra","Al-Kāfī 1/4/124/0","4/59"],["ali-akbar-birth","Al-Irshād 2:135","33/23"],
  ["mukhtar","Khulāṣat al-aqwāl p. 276","4/135"],["masuma-birth","Kāmil al-Ziyārāt 2/106/2","31/14"]
 ]){
  await page.goto("/calendar/"+id+"/");
  const compare=page.getByRole("region",{name:"Connected calendar comparison"});
  await compare.locator('a[href*="event='+id+'"]').click();
  await expect(page).toHaveURL(new RegExp("event="+id));
  const record=page.locator(".hc-reading").filter({has:page.locator('a[href="/calendar/'+id+'/"]')});
  const annual=record.getByRole("region",{name:"Annual calendar comparison"});
  if(id==="karbala-burial"){
   await expect(annual).toContainText("11 Muḥarram");
   await expect(annual).toContainText("13 Muharram");
  }
  await annual.getByText("Sources and limits").click();
  await expect(annual.getByRole("link",{name:new RegExp(source)})).toBeVisible();
  await expect(record.locator("a[href='/quran/"+verse+"/']").first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await annual.locator('a[href="/calendar/'+id+'/"]').click();
  await expect(page).toHaveURL(new RegExp("/calendar/"+id+"/$"));
 }
});
