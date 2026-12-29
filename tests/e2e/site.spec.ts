import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import catalogue from '../../research/editions/catalogue.json';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

test('public reading routes hydrate without errors and meet automated accessibility checks', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(`${page.url()}: ${error.message}`));
  const reports = [];
  await mkdir('outputs/screenshots', { recursive: true });
  for (const route of ['/', '/quran/', '/mizan/', '/turath/', '/licenses/', '/about/', '/search/?q=test', '/methodology/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    reports.push({ route, violations: result.violations, incomplete: result.incomplete.map(item => item.id) });
    expect(result.violations, `Accessibility violations on ${route}`).toEqual([]);
    if (route === '/') await page.screenshot({ path: 'outputs/screenshots/home-desktop.png', fullPage: true });
    if (route === '/mizan/') await page.screenshot({ path: 'outputs/screenshots/article-desktop.png', fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'outputs/screenshots/home-mobile.png', fullPage: true });
  await writeFile('outputs/accessibility.json', JSON.stringify(reports, null, 2));
  expect(errors).toEqual([]);
});

test('the public reader keeps local contribution drafts separate from private APIs', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.dl-start a[href="/mizan/"]')).toHaveText("All 100 Mizan studies");
  await expect(page.locator('a[href*="account"], a[href*="studio"]')).toHaveCount(0);
  await page.goto('/search/');
  await expect(page.locator('.topic-list li')).toHaveCount(100);
  await expect(page.locator('a[href*="account"], a[href*="studio"]')).toHaveCount(0);
  for (const route of ['/api/auth/service-status/', '/api/session/', '/api/reviews/', '/api/submissions/', '/api/ai/']) {
    expect((await page.request.get(route)).status()).toBe(404);
  }
  expect((await page.request.post('/api/publish/')).status()).toBe(403);
  await page.goto('/search/?q=ghadir');
  await expect(page.locator('.topic-list a[href="/mizan/ghadir-khumm/"]')).toBeVisible();
  await expect(page.locator('.topic-list a[href="/mizan/mawla-meaning/"]')).toBeVisible();
  await expect(page.locator('.ai-abstention')).toHaveCount(0);
});

test("return from the archive, source comparison and legacy debate without losing navigation", async ({page})=>{
  await page.setViewportSize({width:375,height:780});
  const studies = catalogue.map(row=>{
    const [surah,ayah] = row.verse.split(":").map(Number);
    return {id:row.id,surah,ayah,review:"pending",title:row.question,scope:row.claim,method:row.method,
      references:row.citations.map(r=>({...r,question:r.work}))};
  });
  await page.route("**/api/research/source-preview/**",route=>route.fulfill({
    json:{status:"staged",studies,editions:catalogue,heritage:[]}
  }));
  await page.goto("/turath/#archive");
  await page.locator(".archive").getByText("Compare sources",{exact:true}).first().click();
  await expect(page.locator("#pair-heading")).toBeVisible();
  await page.locator(".back-links").getByText("All source records").click();
  await expect(page.locator(".archive h2")).toBeVisible();
  await page.locator(".back-links a").first().click();
  await page.getByRole("button",{name:"Show all 100 topics"}).click();
  await expect(page.locator(".study-directory li")).toHaveCount(100);
  await page.locator(".study-directory li h3 a").first().click();
  await expect(page.locator(".verse-study")).toBeVisible();
  await page.getByRole("button",{name:"Menu",exact:true}).click();
  await page.getByRole("navigation",{name:"Explore the site"}).getByText("Find sources",{exact:true}).click();
  await expect(page.locator(".reader-title h1")).toContainText("Sources");
  await page.goto("/mizan/#straight-path");
  await page.locator(".back-links a").first().click();
  await expect(page.locator(".reader-title h1")).toContainText("Debates");
});

test("mobile chapter directory filters Arabic, transliterations, numbers and references", async ({page}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/quran/");
  const input = page.locator("#surah-query");
  const links = page.locator(".surah-list a");
  await expect(links).toHaveCount(114);
  for (const [query, chapter] of [["البقرة", "2"], ["Yaseen", "36"], ["١١٤", "114"]]) {
    await input.fill(query);
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("href", "/quran/"+chapter+"/");
  }
  await input.fill("٢:٢٥٥");
  await expect(page.locator(".filter-info a")).toHaveAttribute("href", "/quran/?surah=2&ayah=255");
  await input.fill("2:287");
  await expect(page.locator(".filter-info")).toContainText("286 verses");
  await page.getByRole("button", {name:"Clear", exact:true}).click();
  await expect(links).toHaveCount(114);
});

test('Quran source reader shows an honest unavailable state without substitute text', async ({ page }) => {
  await page.route('**/api/quran/source-preview/**', route => route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ configured: false, status: 'unavailable', error: 'SOURCE_PREVIEW_UNAVAILABLE', message: 'The source text is not connected in this test environment.' }) }));
  await page.goto('/quran/?surah=1');
  await expect(page.getByRole('heading', { name: 'The source text is unavailable.' })).toBeVisible();
  await expect(page.getByText('No demonstration verse or generated text is substituted.', { exact: true })).toBeVisible();
  await expect(page.locator('.quran-source-arabic')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Explore the word demonstration' })).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Go to a verse', exact: true }).fill('115:1');
  await page.getByRole('button', { name: 'Open verse', exact: true }).click();
  await expect(page.locator('.quran-reference-error')).toContainText('Choose a surah from 1 to 114');
  await expect(page.locator('.quran-source-arabic')).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check('32px Amiri'))).toBe(true);
});

test('legacy synthetic word links never fall through to real source verses', async ({ page }) => {
  let sourceRequests = 0;
  await page.route('**/api/quran/source-preview/**', route => { sourceRequests += 1; return route.abort(); });
  for (const word of ['wrd_demo_1', 'wrd_demo_2']) {
    await page.goto(`/quran/?word=${word}`);
    await expect(page.getByRole('heading', { name: 'This synthetic word link has no source text.' })).toBeVisible();
    await expect(page.getByText('Synthetic fixture — not historical evidence.', { exact: true })).toBeVisible();
    await expect(page.locator('.quran-source-arabic')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Open Surah 1', exact: true })).toHaveAttribute('href', '/quran/?surah=1');
    await page.waitForLoadState('networkidle');
  }
  expect(sourceRequests, 'Legacy fixture identifiers must not request a real source chapter').toBe(0);
});

test('homepage connects the four Mubāhalah steps and sends topical searches to the Quran index', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', {name:'Browse the encyclopedia'})).toBeVisible();
  const steps = page.getByRole('region', {name:/Who is included/}).getByRole('link');
  const paths = ['/quran/3/61/', '/dalalah/mubahilah/', '/mizan/mubahilah/', '/turath/dossiers/mubahilah/'];
  await expect(steps).toHaveCount(paths.length);
  for (const [i, path] of paths.entries()) {
    await expect(steps.nth(i)).toBeVisible();
    await expect(steps.nth(i)).toHaveAttribute('href', path);
  }
  const search = page.getByRole('main').getByLabel('Search by verse, Quranic word, or research topic');
  await search.fill('mubahalah');
  await search.press('Enter');
  await expect(page).toHaveURL(url => url.pathname === '/explore/' && url.searchParams.get('q') === 'mubahalah');
  await expect(page.locator('#verse-query')).toHaveValue('mubahalah');
});

test('mobile menu, reduced motion, a fixed cream palette and reflow across key widths', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const primary = page.getByRole('navigation', { name: 'Start here', exact: true });
  await expect(primary.getByRole('link')).toHaveCount(4);
  for (const label of ['Quran', 'Mizan', 'Turath', 'Research']) {
    const destination = primary.getByRole('link', { name: new RegExp('^' + label) });
    await expect(destination).toBeVisible();
    await expect(destination).toHaveAttribute('href', '/' + label.toLowerCase() + '/');
  }
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const menu = page.getByRole('navigation', { name: 'Explore the site' });
  for (const name of ['Read Quran', 'Compare arguments', 'Find sources', 'Research index', 'Stories', 'Contribute', 'My path & bookmarks']) {
    await expect(menu.getByRole('link', { name, exact: true })).toBeVisible();
  }
  await expect(menu.getByRole('link', { name: 'Methodology' })).toBeVisible();
  await menu.getByRole('link', { name: 'Read Quran', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
  await expect(primary).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeFocused();
  await expect(page.getByRole('button', {name: 'Switch color theme'})).toHaveCount(0);
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({colorScheme});
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(248, 244, 233)');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  for (const width of [320, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/quran/', '/mizan/', '/turath/']) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `${route} overflows at ${width}px`).toBe(false);
    }
  }
});

test("unavailable evidence never falls back to draft examples", async ({ page }) => {
  await page.goto("/search/?q=ring");
  await expect(page.getByRole("button", { name: "Retry source search" })).toBeVisible();
  await expect(page.locator(".evidence-results")).toHaveCount(0);
});

test("English translation search stays behind the source preview boundary",async ({request})=>{
  const response = await request.get("/api/quran/search/?q=mercy");
  expect(response.status()).toBe(503);
  expect((await response.json()).error).toBe("SOURCE_PREVIEW_DISABLED");
});

test("history connects profiles to events and the hadith form accepts both scripts",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto("/timeline/");
  await page.getByRole("navigation",{name:"Biographies"}).getByText("ʿAlī",{exact:true}).click();
  await expect(page.getByRole("heading",{level:1})).toContainText("ʿAlī");
  await page.getByText("657 · Ṣiffīn").click();
  await expect(page).toHaveURL(/timeline\/#event-6/);
  await page.goto("/turath/hadith/");
  await expect(page.getByLabel("Search in English or Arabic")).toBeVisible();
  await expect(page.getByRole("link",{name:"الصلاة"})).toHaveAttribute("href",/language|q=/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test("hadith pair directory and collection filters work without a live provider",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/turath/hadith/");
  await expect(page.locator(".topic-pair")).toHaveCount(19);
  await page.getByRole("radio",{name:"Twelver Shia"}).check();
  await expect(page.getByRole("radio",{name:"Sunni"})).not.toBeChecked();
  const pair=page.locator("#pair-fadak");
  await expect(pair.locator(".pair-links a").first()).toHaveAttribute("href","https://sunnah.com/bukhari:4240");
  await expect(pair.locator(".pair-links a").last()).toHaveAttribute("href","https://thaqalayn.com/hadith/1/4/130/5");
  await pair.getByRole("link",{name:"Mizan · Fadak"}).click();
  await expect(page).toHaveURL(/mizan\/fadak\//);
});


test("the opening keeps bookmarks private to the browser and navigates directly to a verse",async({ page })=>{
  await page.goto("/");
  const bookmark=page.getByRole("button",{name:"Bookmark Al-Fātiḥah · 1:6"});
  await expect(bookmark).toHaveAttribute("aria-pressed","false");
  await bookmark.click();
  await expect(bookmark).toHaveAttribute("aria-pressed","true");
  await page.reload();
  await expect(bookmark).toHaveAttribute("aria-pressed","true");
  await page.getByRole("button",{name:"Menu",exact:true}).click();
  await page.getByRole("navigation",{name:"Explore the site"}).getByText("My path & bookmarks").click();
  await expect(page.locator("#bookmarks li a")).toHaveAttribute("href","/quran/?surah=1&ayah=6");
  await page.getByRole("button",{name:"Remove Al-Fātiḥah · 1:6"}).click();
  await expect(page.locator("#bookmarks li")).toHaveCount(0);
  await page.goto("/");
  await expect(bookmark).toHaveAttribute("aria-pressed","false");
  await page.locator("#encyclopedia-query").fill("٢:٢٥٥");
  await page.locator("#encyclopedia-query").press("Enter");
  await expect(page).toHaveURL(/quran\/2\/255\/$/);
});

test("private contribution drafts validate local text, keep it inert and download without submission",async({page})=>{
  await page.setViewportSize({width:360,height:810});
  await page.route("**/api/community/me/",route=>route.abort("internetdisconnected"));
  const writes:string[]=[];
  page.on("request",request=>{
    const session=new URL(request.url()).pathname==="/api/community/me/";
    if(!session&&!["GET","HEAD"].includes(request.method()))writes.push(request.method());
    if(request.url().includes("private_marker")||request.postData()?.includes("private_marker"))writes.push("draft in request");
  });
  await page.goto("/contribute/?study=mubahilah");
  await expect(page.getByRole("heading",{name:"Private drafts only"})).toBeVisible();
  await expect(page.getByRole("button",{name:"Submit for review"})).toHaveCount(0);
  await expect(page.locator("#draft-study")).toHaveValue("mubahilah");
  await expect(page.locator("#draft-study optgroup option")).toHaveCount(116);
  await expect(page.locator('#draft-study option[value="reading-light"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",/noindex/);
  const file=page.locator("#draft-file");
  await file.setInputFiles({name:"large.txt",mimeType:"text/plain",buffer:Buffer.alloc(80001,65)});
  await expect(page.locator(".draft-layout fieldset [role=status]")).toContainText("80 KB");
  await file.setInputFiles({name:"binary.txt",mimeType:"text/plain",buffer:Buffer.from([0,1,2])});
  await expect(page.locator(".draft-layout fieldset [role=status]")).toContainText("UTF-8");
  const content="Synthetic private_marker · المباهلة\n<b id=\"fake-heading\">Untrusted</b>";
  await file.setInputFiles({name:"example.txt",mimeType:"text/plain",buffer:Buffer.from(content)});
  await expect(page.locator("#draft-excerpt")).toHaveValue(content);
  await expect(page.locator("#fake-heading")).toHaveCount(0);
  for (const key of ["title","author","edition","locator","claim","objection"]) {
    await page.locator("#draft-"+key).fill("Synthetic "+key);
  }
  await page.locator("#draft-url").fill("http://example.org/private_marker");
  const save=page.getByRole("button",{name:"Download draft (.txt)"});
  await save.click();
  await expect(page.locator(".draft-layout form > [role=status]")).toContainText("HTTPS");
  await page.locator("#draft-url").fill("https://example.org/private_marker");
  const ready=page.waitForEvent("download");
  await save.click();
  const download=await ready;
  expect(download.suggestedFilename()).toBe("sirat-mubahilah-draft.txt");
  const record=await readFile(await download.path(),"utf8");
  expect(record).toContain("/mizan/mubahilah/");
  expect(record).toContain("> Synthetic private_marker · المباهلة");
  await download.delete();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  expect(await page.evaluate(()=>JSON.stringify([localStorage,sessionStorage]).includes("private_marker"))).toBe(false);
  await page.reload();
  await expect(page.locator("#draft-excerpt")).toHaveValue("");
  await expect(page.locator("#draft-claim")).toHaveValue("");
  expect(writes).toEqual([]);
});

test("the encyclopedia keeps the same main sections and offers local reading tools", async ({page})=>{
  const rail=page.getByRole("complementary",{name:"Encyclopedia"});
  const crumbs=page.getByRole("navigation",{name:"Breadcrumb"});
  const destinations=["Home","Quran","Mizan","Turath","Research"];
  await page.setViewportSize({width:1280,height:800});
  await page.goto("/");
  await expect(crumbs).toHaveText("Home");
  await expect(rail.locator(".collection-primary a")).toHaveText(destinations);
  await rail.getByRole("link",{name:"Quran",exact:true}).click();
  await rail.getByText("Jump to surah").click();
  await expect(rail.locator("details a")).toHaveCount(114);
  await rail.getByRole("link",{name:"Mizan",exact:true}).click();
  await expect(rail.locator("details a")).toHaveCount(100);
  await rail.locator("details").filter({hasText:"Mubāhalah"}).first().locator("summary").click();
  await rail.locator('a[href="/mizan/mubahilah/"]').click();
  await expect(crumbs.locator("a")).toHaveText(["Home","Mizan","Ahlul Bayt"]);
  await expect(crumbs.locator('[aria-current="page"]')).toHaveText("Mubāhalah");
  await page.setViewportSize({width:320,height:720});
  await expect(rail).toBeHidden();
  await expect(page.locator(".phone-links a")).toHaveText(destinations);
  await page.getByRole("button",{name:"Menu",exact:true}).click();
  await expect(page.locator(".collection-drawer summary")).toHaveCount(7);
  await page.keyboard.press("Escape");
  await page.getByRole("link",{name:"Search the Quran research index",exact:true}).click();
  await expect(page).toHaveURL(/\/explore\/$/);
});
