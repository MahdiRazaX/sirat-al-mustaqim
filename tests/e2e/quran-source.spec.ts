import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { createHash } from "node:crypto";
import { mkdir } from "node:fs/promises";

// A real imported source and server flag are required; no success response is mocked.
const ORIGIN = "http://127.0.0.1:3002";
test.use({ baseURL: ORIGIN });
test.skip(process.env.SIRAT_QURAN_E2E !== "1", "Requires the enabled, database-connected local source preview on port 3002.");

interface Verse { surah: number; ayah: number; text: string; locator: string; textSha256: string; }
interface Preview {
  configured: boolean;
  status: string;
  source: { id: string; title: string; version: string; sha256: string; attribution: string; copyrightNotice: string; sourceUrl: string; updatesUrl: string; licenseUrl: string; humanVerification: string; canonicalApproved: boolean };
  english: { title: string; credit: string; verses: { surah: number; ayah: number; text: string }[] };
  surahs: { number: number; ayahCount: number }[];
  verses: Verse[];
}

test("real Quran source preview reads verbatim database text and preserves its pending status", async ({ page, context }) => {
  test.setTimeout(120_000);
  const firstResponse = await page.request.get("/api/quran/source-preview/?surah=1");
  expect(firstResponse.status(), "The explicitly enabled local source API is available").toBe(200);
  expect(firstResponse.headers()["cache-control"]).toContain("no-store");
  const first = await firstResponse.json() as Preview;
  expect(first.configured).toBe(true);
  expect(first.status).toBe("staged");
  expect(first.source.humanVerification).toBe("pending");
  expect(first.source.canonicalApproved).toBe(false);
  expect(first.source.sha256).toBe("6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f");
  expect(first.surahs).toHaveLength(114);
  expect(first.surahs.reduce((count, item) => count + item.ayahCount, 0)).toBe(6236);
  expect(first.verses.every(verse => createHash("sha256").update(verse.text, "utf8").digest("hex") === verse.textSha256), "Returned verse hashes match their actual UTF-8 text").toBe(true);

  await page.goto("/quran/");
  await expect(page.locator(".quran-source-arabic")).toHaveCount(first.verses.length);
  const displayed = await page.locator(".quran-source-arabic").allTextContents();
  expect(displayed.every((text, index) => text === first.verses[index].text), "Displayed Arabic is verbatim from the database response").toBe(true);
  await expect(page.getByLabel("Choose a surah").locator("option")).toHaveCount(114);
  await expect(page.locator(".quran-verification-notice")).toContainText("human canonical verification pending");
  expect(await page.locator(".quran-copyright-notice").textContent() === first.source.copyrightNotice, "The complete upstream copyright notice is retained verbatim").toBe(true);
  await expect(page.getByRole("link", { name: "Read at the original source" })).toHaveAttribute("href", first.source.sourceUrl);
  await expect(page.getByRole("link", { name: "Check source updates" })).toHaveAttribute("href", first.source.updatesUrl);
  await expect(page.getByRole("link", { name: "Read the source license" })).toHaveAttribute("href", first.source.licenseUrl);
  await expect(page.locator(".fixture-notice")).toHaveCount(0);
  expect(await page.locator(".quran-source-arabic").first().getAttribute("lang")).toBe("ar");
  expect(await page.locator(".quran-source-arabic").first().getAttribute("dir")).toBe("rtl");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => document.fonts.check("32px Amiri"))).toBe(true);

  await page.getByLabel("Choose a surah").selectOption("2");
  await page.waitForURL("**/quran/?surah=2");
  const secondCount = first.surahs.find(item => item.number === 2)?.ayahCount;
  if (!secondCount) throw new Error("The imported source is missing Surah 2 in its catalogue.");
  await expect(page.locator(".quran-source-arabic")).toHaveCount(secondCount);
  await page.getByRole("textbox", { name: "Go to a verse", exact: true }).fill("2:255");
  await page.getByRole("button", { name: "Open verse", exact: true }).click();
  await page.waitForURL("**/quran/?surah=2&ayah=255");
  await expect(page.locator(".quran-source-arabic")).toHaveCount(1);
  const verseResponse = await page.request.get("/api/quran/source-preview/?surah=2&ayah=255");
  expect(verseResponse.status()).toBe(200);
  const versePayload = await verseResponse.json() as Preview;
  const verse = versePayload.verses[0];
  expect(createHash("sha256").update(verse.text, "utf8").digest("hex")).toBe(verse.textSha256);
  expect(versePayload.english.title).toContain("Allah Edition");
  await expect(page.locator(".quran-source-english")).toHaveText(versePayload.english.verses[0].text);
  await page.getByLabel("Show English translation").uncheck();
  await expect(page.locator(".quran-source-english")).toHaveCount(0);
  await expect(page.locator(".quran-source-arabic")).toHaveCount(1);
  await page.getByLabel("Show English translation").check();
  const visibleVerse = await page.locator(".quran-source-arabic").textContent();
  expect(visibleVerse === verse.text, "Exact-reference navigation preserves the returned Arabic text").toBe(true);
  await expect(page.getByRole("link", { name: "Open verse 2:255", exact: true })).toBeVisible();
  await page.getByText("Verse source locator and checksum", { exact: true }).click();
  await expect(page.locator(".quran-verse-provenance")).toContainText(verse.locator);
  await expect(page.locator(".quran-verse-provenance")).toContainText(verse.textSha256);
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: ORIGIN });
  await page.getByRole("button", { name: "Copy Arabic for verse 2:255", exact: true }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied === verse.text, "Full-verse copy is verbatim, including the original marks").toBe(true);
  await expect(page.locator(".quran-copy-status")).toContainText("copied verbatim");

  const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(accessibility.violations).toEqual([]);
  await mkdir("outputs/screenshots", { recursive: true });
  await page.evaluate(() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); window.scrollTo(0, 0); });
  await page.screenshot({ path: "outputs/screenshots/quran-source-desktop.png", fullPage: true });
  for (const width of [320, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), `Source reader fits ${width}px`).toBe(false);
    if (width === 390) await page.screenshot({ path: "outputs/screenshots/quran-source-mobile.png", fullPage: true });
  }

  await page.getByRole("button", { name: "Next verse", exact: true }).click();
  await page.waitForURL("**/quran/?surah=2&ayah=256");
  await expect(page.getByRole("link", { name: "Open verse 2:256", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Previous verse", exact: true }).click();
  await page.waitForURL("**/quran/?surah=2&ayah=255");
  await expect(page.getByRole("link", { name: "Open verse 2:255", exact: true })).toBeVisible();
  await page.getByRole("textbox", { name: "Go to a verse", exact: true }).fill("2:999");
  await page.getByRole("button", { name: "Open verse", exact: true }).click();
  await expect(page.locator(".quran-reference-error")).toContainText(`has ${secondCount} verses in this source`);
  await page.goto("/quran/?surah=2&ayah=999");
  await expect(page.getByRole("heading", { name: "The source text is unavailable." })).toBeVisible();
  await expect(page.locator(".quran-source-arabic")).toHaveCount(0);
  expect((await page.request.get("/api/quran/source-preview/?surah=2&ayah=999")).status()).toBe(404);
  expect((await page.request.get("/api/knowledge/")).status()).toBe(200);
  expect((await (await page.request.get("/api/knowledge/")).json()).records).toEqual([]);
});

test("quick verse lookup and three connected pillars on mobile", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const getVerse = async (surah: number, ayah: number) => {
    const response = await page.request.get(`/api/quran/source-preview/?surah=${surah}&ayah=${ayah}`);
    expect(response.ok()).toBe(true);
    return (await response.json() as Preview).verses[0].text;
  };
  const verse = await getVerse(2, 255);
  const refrain = await getVerse(55, 13);
  for (const query of ["٢:٢٥٥", "۲:۲۵۵", "Ayat al-Kursi", verse]) {
    await page.goto("/");
    const input = page.getByLabel("Find a verse or search the encyclopedia");
    await input.fill(query);
    await input.press("Enter");
    await expect(page).toHaveURL(/quran\/?\?surah=2&ayah=255$/);
    await expect(page.locator(".quran-source-arabic")).toHaveText(verse);
  }
  await page.getByRole("link", { name: "Compare sources in Mizan" }).click();
  await expect(page.locator(".report-list li")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Optional human review" })).toBeVisible();
  const kafi = page.locator(".report-list li").filter({ hasText: "Al-Kāfī" });
  await kafi.getByRole("link", { name: "View archive record" }).click();
  await expect(page).toHaveURL(/turath\/#ayat-al-kursi-kafi-8-1-143-1$/);
  const target = page.locator("#ayat-al-kursi-kafi-8-1-143-1");
  await expect(target).toBeFocused();
  await expect(target).toContainText("Volume 8, book 1, chapter 143, hadith 1");
  await expect(target.getByRole("link", { name: "Read the original source" })).toHaveAttribute("href", "https://thaqalayn.com/hadith/8/1/143/1");
  await page.getByRole("link", { name: "Read Quran 2:255" }).click();
  await expect(page.locator(".quran-source-arabic")).toHaveText(verse);
  const jump = page.getByRole("textbox", { name: "Go to a verse" });
  await jump.fill(refrain); await jump.press("Enter");
  const matches = page.getByRole("list", { name: "Matching verses" });
  await expect(matches.getByRole("link", { name: "55:13", exact: true })).toBeVisible();
  await expect(matches.getByRole("link", { name: "55:16", exact: true })).toBeVisible();
  await matches.getByRole("link", { name: "55:16", exact: true }).click();
  await expect(page.locator(".quran-source-arabic")).toHaveText(refrain);
  await page.goto("/search/");
  const search = page.getByLabel("Search the collection");
  await search.fill("2:255"); await search.press("Enter");
  await expect(page.locator(".quran-source-arabic")).toHaveText(verse);
});

test("all sixteen topics connect each passage, comparison and source record", async ({ page }) => {
  test.setTimeout(100_000);
  const index = await (await page.request.get("/api/research/source-preview/")).json();
  expect(index.studies).toHaveLength(16);
  expect(index.editions).toHaveLength(16);
  for (const study of index.studies) {
    const edition=index.editions.find((e:{id:string})=>e.id===study.id);
    expect(edition.citations).toHaveLength(study.references.length);
    await page.goto("/mizan/#" + study.id);
    await expect(page.locator(".ai-edition")).toContainText(edition.analysis.answer);
    await page.locator(".ai-edition summary").click();
    await expect(page.locator(".ai-edition")).toContainText(edition.analysis.challenge);
    await expect(page.locator(".ai-edition code")).toHaveText(edition.digest);
    await expect(page.locator("article")).toHaveAttribute("id", study.id);
    await expect(page.locator(".reading-pair section")).toHaveCount(4);
    await expect(page.locator(".study-intro")).toContainText(study.comparison);
    await expect(page.locator(".report-list li")).toHaveCount(study.references.length);
    await page.getByText("Browse these sources in Turath").click();
    await expect(page.locator("article")).toHaveAttribute("id", study.id);
    await expect(page.locator(".reading-guide section")).toHaveCount(study.id === "imamate" ? 4 : 5);
    for (const reference of study.references) {
      const record = page.locator("#" + study.id + "-" + reference.id);
      await expect(record.locator("details a").first()).toBeAttached();
      await expect(record.getByText("View this source in the evidence matrix")).toHaveAttribute("href", "/mizan/#"+study.id+"-relation-"+reference.id);
      await expect(record).toContainText(reference.note);
      await expect(record.locator("h4 a")).toHaveAttribute("href", reference.url);
    }
    await page.locator(".study-links a").first().click();
    await expect(page.locator(".quran-source-english")).toHaveCount(1);
    await expect(page.locator(".verse-links a").first()).toHaveAttribute("href", "/mizan/#" + study.id);
    const words = page.locator(".word-notes li > bdi");
    const original = (await page.locator(".quran-source-arabic").innerText()).split(/\s+/u).filter(t => /\p{L}/u.test(t));
    expect(await words.allTextContents()).toEqual(original);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator(".verse-links a").last()).toHaveAttribute("href", "/turath/#" + study.id);
  }
});

test("Wilayah connects the passage and the transmission notes on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 825 });
  await page.goto("/mizan/#wilayah");
  await expect(page.locator(".reading-pair section")).toHaveCount(4);
  await page.locator(".reading-pair a").first().click();
  await expect(page.locator(".report-list li:focus")).toHaveCount(1);
  await page.getByText("Browse these sources in Turath").click();
  await expect(page.locator(".reading-guide section")).toHaveCount(5);
  await expect(page.locator(".reading-guide")).toContainText("12210");
  await page.getByRole("link", { name: "5:55 · Word by word" }).click();
  const words = page.locator(".word-notes li > bdi");
  await expect(words).toHaveCount(13);
  expect((await words.allTextContents()).join(" ")).toBe(await page.locator(".quran-source-arabic").textContent());
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
});

test("continue reading cycles through the sixteen studies without leaving the current pillar", async ({ page }) => {
  await page.goto("/turath/#straight-path");
  for (const topic of ["ayat-al-kursi", "wilayah", "purification", "thaqalayn", "mubahilah", "ghadir-khumm", "manzilah", "saqifah", "fadak", "imamate", "succession", "twelve-successors", "divine-justice", "infallibility", "occultation", "straight-path"]) {
    await page.getByRole("link", { name: /^Next study/ }).click();
    await expect(page.locator("article")).toHaveAttribute("id", topic);
    await expect(page.locator("article")).toBeFocused();
    await expect(page.locator(".reading-guide section")).toHaveCount(topic === "imamate" ? 4 : 5);
  }
});

test("source lookup links to both citations and specific research paragraphs", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const search = page.getByLabel("Find a verse or search the encyclopedia");
  await search.fill("Muslim ٢٤٠٨a");
  await search.press("Enter");
  const hits = page.locator(".evidence-results");
  await expect(hits.locator('a[href$="-muslim-2408a"]')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
  await hits.locator('a[href="/turath/#thaqalayn-muslim-2408a"]').click();
  await expect(page.locator("#thaqalayn-muslim-2408a")).toBeFocused();
  for (const kind of ["comparison", "transmission"]) {
    await page.goto("/search/?q=ring");
    await hits.locator('a[href*="wilayah-' + kind + '-"]').first().click();
    await expect(page.locator(".reading-guide section:focus")).toContainText(/ring/i);
  }
  await page.goto("/search/?q=zzzznosuchreport");
  await expect(page.getByText(/No matching sources/)).toBeVisible();
});

test("English words, phrases, pagination and direct research connections", async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({width:390,height:844});
  await page.goto("/quran/");
  const field = page.getByLabel("Go to a verse");
  await field.fill("mercy"); await field.press("Enter");
  const english = page.locator("#english");
  await expect(english.locator("li")).toHaveCount(10);
  await expect(english).toContainText("Translation by Talal Itani");
  const text = await english.locator("li").first().innerText();
  await english.getByText("Next page").click();
  await expect(english).toContainText("Page 2 of");
  expect(await english.locator("li").first().innerText()).not.toEqual(text);
  await page.getByLabel("Search the collection").fill("straight path");
  await page.getByLabel("Search the collection").press("Enter");
  await expect(page).toHaveURL(/q=straight%20path/);
  await english.getByRole("combobox",{name:"Match"}).selectOption("phrase");
  await expect(page).toHaveURL(/mode=phrase/);
  await english.getByRole("combobox",{name:"Chapter"}).selectOption("1");
  await expect(page).toHaveURL(/surah=1/);
  await english.getByText(/With studies/).click();
  await expect(english.locator("li")).toHaveCount(1);
  await expect(english.getByText("Quran 1:6")).toHaveAttribute("href","/quran/?surah=1&ayah=6");
  await expect(english.getByRole("link",{name:"Turath",exact:true})).toHaveAttribute("href","/turath/#straight-path");
  await english.getByRole("link",{name:"Mizan",exact:true}).click();
  await expect(page.locator(".balance")).toContainText("No directional rating");
  await page.goto("/search/?q=slumber&scope=linked");
  await english.getByRole("link",{name:"Turath",exact:true}).click();
  await expect(page.locator("#ayat-al-kursi-account")).toBeVisible();
  for (const bad of ["q=%25%25","q=mercy&page=0","q=a&q=b","q=mercy&surah=115","q=test&scope=private"]) {
    expect((await page.request.get("/api/quran/search/?"+bad)).status()).toBe(400);
  }
  const response = await page.request.get("/api/quran/search/?q=mercy");
  expect(response.headers()["cache-control"]).toContain("no-store");
});

test("all matrices and the deduplicated archive link back to the same witnesses",async ({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:825});
  const data = await (await page.request.get("/api/research/source-preview/")).json();
  for (const study of data.studies) {
    await page.goto("/mizan/#"+study.id+"-matrix");
    await expect(page.locator(".matrix li")).toHaveCount(study.references.length);
    await expect(page.locator(".balance figcaption")).toHaveText("No directional rating");
    for (const ref of study.references) {
      await expect(page.locator('.matrix a[href="/turath/#'+study.id+'-'+ref.id+'"]')).toHaveCount(1);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await page.goto("/mizan/#occultation-matrix");
  await page.locator("#occultation-relation-kafi-80").getByText("Inspect record").click();
  await expect(page.locator(".report-list li:focus")).toContainText("Attributed assessment");
  const record = page.locator(".report-list li:focus");
  await record.getByText("View this source in the evidence matrix").click();
  await expect(page.locator(".matrix li:focus")).toContainText("Inspect record");
  await page.locator(".matrix li:focus").getByText("Inspect record").click();
  const details = page.locator(".report-list li:focus details");
  await details.locator("summary").click();
  await page.locator('.report-list details[open] a[href*="-transmission-"]').first().click();
  await expect(page.locator(".reading-guide section:focus")).toBeVisible();
  await page.getByText("Browse the full archive").click();
  await expect(page.locator(".archive li")).toHaveCount(76);
  await page.getByLabel("Work or locator").fill("Muslim 2408a");
  await expect(page.locator(".archive li")).toHaveCount(1);
  await expect(page.locator(".archive li .study-links")).toHaveCount(2);
  await page.getByRole("button",{name:"Clear filters"}).click();
  await page.getByRole("combobox",{name:"Assessment"}).selectOption("attributed");
  await expect(page.locator(".archive")).toContainText("Darussalam");
  await expect(page.locator(".archive li")).not.toHaveCount(76);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  for (const url of ["/turath/#archive","/search/?q=mercy","/mizan/#wilayah"]) {
    await page.goto(url);
    await page.locator(".archive li,.english-results li,.matrix li").first().waitFor();
    const audit = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect(audit.violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
  }
});

test("pillar directories browse all sixteen studies and filter Turath accounts", async ({page})=>{
  for (const path of ["/mizan/","/turath/"]) {
    await page.goto(path);
    await expect(page.locator(".study-directory li")).toHaveCount(16);
    const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect(audit.violations.map(v=>[v.id,v.nodes[0].target])).toEqual([]);
  }
  await page.getByRole("button",{name:"Sermons"}).click();
  await expect(page.locator(".study-directory li")).toHaveCount(2);
  await page.getByRole("link",{name:"Ghadir Khumm",exact:true}).click();
  await expect(page.locator("#ghadir-khumm-account")).toBeVisible();
  await page.goto("/");
  await page.getByLabel("Find a verse or search the encyclopedia").fill("path");
  await page.getByLabel("Find a verse or search the encyclopedia").press("Enter");
  await expect(page.locator("#english li").first()).toBeVisible();
});

test("home shortcuts reach the scale and sources, shared reports compare uses and highlights keep original text", async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("link",{name:"Mizan scale for The Verse of Wilayah"}).click();
  await expect(page.locator("#wilayah-matrix")).toBeFocused();
  await page.goto("/");
  await page.getByRole("link",{name:"Turath sources for The Verse of Wilayah"}).click();
  await expect(page.locator("#wilayah-sources")).toBeFocused();
  await page.goto("/");
  await page.getByText("Browse the Turath archive").click();
  await page.getByLabel("Cited in more than one study").check();
  await expect(page.locator(".archive li")).toHaveCount(3);
  await expect(page.locator(".archive-use")).toHaveCount(6);
  await page.getByText("Clear filters").click();
  await expect(page.locator(".archive li")).toHaveCount(76);
  await page.goto("/search/?q=straight+path&mode=phrase");
  const verse = page.locator("#english li p[translate=no]").first();
  await expect(verse.locator("mark")).toHaveCount(2);
  const original = await (await page.request.get("/api/quran/search/?q=straight+path&mode=phrase")).json();
  expect(await verse.textContent()).toBe(original.verses[0].text);
});

test("Turath compares distinct witnesses within a study and shares the exact pair", async ({page}) => {
  await page.setViewportSize({width:320,height:825});
  await page.goto("/mizan/#fadak");
  await page.getByText("Compare two sources").click();
  const pair = page.locator(".source-pair");
  await expect(pair).toBeFocused();
  const first = pair.getByLabel("First source");
  const second = pair.getByLabel("Second source");
  await first.selectOption("bukhari-4240");
  await expect(second.locator('option[value="bukhari-4240"]')).toBeDisabled();
  await second.focus();
  await second.selectOption("muslim-1759a");
  await expect(page).toHaveURL(/#fadak-pair~bukhari-4240~muslim-1759a$/);
  await expect(second).toBeFocused();
  await page.reload();
  await expect(first).toHaveValue("bukhari-4240");
  await expect(second).toHaveValue("muslim-1759a");
  await expect(pair.locator("h4 a").last()).toHaveAttribute("href","https://sunnah.com/muslim:1759a");
  await expect(pair).toContainText("ʿUrwa");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await pair.getByText("Evidence row").last().click();
  await expect(page.locator("#fadak-relation-muslim-1759a")).toBeFocused();
  for (const id of ["bukhari-4240","kafi-80","unknown"]) {
    await page.goto("/turath/#fadak-pair~bukhari-4240~"+id);
    await expect(page.getByText("This comparison is unavailable.",{exact:false})).toBeFocused();
    await expect(pair).toHaveCount(0);
  }
  await page.goto("/turath/#archive");
  await page.getByLabel("Work or locator").fill("1759a");
  await page.getByText("Compare sources",{exact:true}).click();
  await expect(first).toHaveValue("muslim-1759a");
});

test("Mizan traces a Turath passage to its evidence and the same report in another study", async ({page}) => {
  await page.setViewportSize({width:320,height:825});
  await page.goto("/turath/#thaqalayn-transmission-1");
  await page.locator("#thaqalayn-transmission-1").getByText("View cited evidence").click();
  const matrix = page.locator(".matrix");
  await expect(matrix).toBeFocused();
  await expect(matrix.locator("li")).toHaveCount(1);
  await expect(matrix.locator("li")).toHaveAttribute("id","thaqalayn-relation-muslim-2408a");
  await expect(matrix.locator(".matrix-excerpt")).toContainText("A recollection at Khumm");
  await matrix.getByText(/Also cited in/).click();
  await expect(page.locator("#ghadir-khumm-relation-muslim-2408a")).toBeFocused();
  await page.goBack();
  await expect(matrix.locator("li")).toHaveCount(1);
  const select = matrix.getByLabel("Sources cited in");
  await select.selectOption("thaqalayn-comparison-2");
  await expect(matrix.locator("li")).toHaveCount(2);
  await page.reload();
  await expect(select).toHaveValue("thaqalayn-comparison-2");
  await expect(page.locator(".balance figcaption")).toHaveText("No directional rating");
  await expect(matrix.locator("li")).toHaveCount(2);
  await matrix.getByText("Show all sources").click();
  await expect(matrix.locator("li")).toHaveCount(5);
  await page.goto("/mizan/#thaqalayn-evidence~fadak-comparison-1");
  await expect(matrix.getByRole("status")).toContainText("unavailable");
  await expect(matrix.locator("li")).toHaveCount(0);
});

test("every argument and transmission matrix matches the passage citations exactly", async ({page}) => {
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:825});
  const response = page.waitForResponse(r => r.url().endsWith("/api/research/source-preview/"));
  await page.goto("/mizan/");
  const data = await (await response).json();
  expect(data.studies).toHaveLength(16);
  for (const study of data.studies) {
    for (const kind of ["compare","transmission"]) {
      expect(study.guide[kind].length).toBeGreaterThan(0);
      for (const [index, entry] of study.guide[kind].entries()) {
        const key = study.id+"-"+(kind === "compare" ? "comparison" : kind)+"-"+(index+1);
        const hash = study.id+"-evidence~"+key;
        await page.evaluate(h => { location.hash=h; },hash);
        await expect(page.locator(".matrix")).toHaveAttribute("id",hash);
        const expected = [...new Set<string>(entry.sources.map((id: string) => study.id+"-relation-"+id))].sort();
        expect(await page.locator(".matrix li").evaluateAll(rows => rows.map(row => row.id).sort())).toEqual(expected);
        await expect(page.locator(".matrix-excerpt h4")).toHaveText(entry.heading);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      }
    }
  }
});

test("English search and reader distinguish context citations from the study verse", async ({page}) => {
  await page.setViewportSize({width:320,height:825});
  await page.goto("/search/?q=aaron&scope=linked&surah=20");
  const context = page.locator("#english .context-links");
  await expect(context).toContainText("Manzilah");
  await context.getByText(/Mizan/).click();
  await expect(page.locator("#manzilah-comparison-3")).toBeFocused();
  await page.goto("/quran/?surah=20&ayah=30");
  await expect(page.locator(".context-links")).toHaveCount(1);
  await expect(page.locator(".word-notes")).toHaveCount(0);
  await page.locator(".context-links").getByText(/Turath/).click();
  await expect(page.locator("#manzilah-sources")).toBeFocused();
  await page.goto("/quran/?surah=5&ayah=55");
  await expect(page.locator(".verse-links")).toContainText("Wilayah");
  await expect(page.locator(".context-links")).toContainText("Ghadir");
  await expect(page.locator(".word-notes")).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("both pillars display verified passage text in place and fail closed on withdrawn context", async ({page}) => {
  test.setTimeout(60000);
  await page.setViewportSize({width:320,height:825});
  for (const pillar of ["mizan","turath"]) {
    await page.goto("/"+pillar+"/#manzilah");
    const panel = page.locator(".study-passages");
    for (const ayah of [29,30,31,32]) {
      const response = page.waitForResponse(r => r.url().endsWith("source-preview/?surah=20&ayah="+ayah));
      await panel.getByRole("button",{name:new RegExp("20:"+ayah+"$")}).click();
      const data = await (await response).json();
      await expect(panel.locator(".quran-source-arabic")).toHaveText(data.verses[0].text);
      await expect(panel.locator(".quran-source-english")).toHaveText(data.english.verses[0].text);
      await expect(panel).toContainText(data.english.credit);
      await expect(panel.locator(".quran-copyright-notice")).toHaveText(data.source.copyrightNotice);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    await panel.getByText("Open Quran 20:32").click();
    await expect(page).toHaveURL(/quran\/\?surah=20&ayah=32/);
  }
  await page.goto("/mizan/#manzilah-comparison-3");
  await expect(page.locator("#manzilah-comparison-3 .passage-links a")).toHaveCount(3);
  await page.route("**/source-preview/?surah=20&ayah=30",async route => {
    const response = await route.fetch();
    await route.fulfill({response,json:{...await response.json(),contexts:[]}});
  });
  await page.getByRole("button",{name:"Context 20:30"}).click();
  await expect(page.locator(".study-passages")).toContainText("passage is unavailable");
  await expect(page.locator(".study-verse")).toHaveCount(0);
});

test("Turath offers independent heritage accounts through collections, search and catalogue", async ({page}) => {
  await page.setViewportSize({width:320,height:825});
  await page.goto("/turath/");
  await page.getByRole("button",{name:"Letters",exact:true}).click();
  await expect(page.locator(".heritage-index a")).toHaveCount(2);
  await page.getByText(/A banquet in Basra/).click();
  const record = page.locator(".heritage-account");
  await expect(record).toBeFocused();
  await expect(record).toContainText("Letter 45");
  await expect(page.locator(".balance")).toHaveCount(0);
  await record.getByText("Related study · Fadak").click();
  await expect(page.locator("article#fadak")).toBeFocused();
  await page.goto("/search/?q=1572a");
  await page.locator(".evidence-results").getByText("The Birmingham Quran leaves").click();
  await expect(record).toContainText("568–645");
  await expect(record.locator('a[href*="birmingham.ac.uk"]')).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await record.getByText("Quran 20:1").click();
  await expect(page).toHaveURL(/quran\/\?surah=20&ayah=1/);
  await page.goto("/turath/#archive");
  await expect(page.locator(".archive [role=status]")).toContainText("80 of 80");
  await page.getByLabel("Work or locator").fill("preface");
  await page.locator(".heritage-index a").click();
  await expect(record).toContainText("three categories");
  await record.getByText(/Choosing a judge/).click();
  await expect(record).toContainText("Letter 53");
  await page.goto("/turath/#heritage-unlisted");
  await expect(page.getByText(/Record unavailable/)).toBeFocused();
});

test("English manuscript filter and reader use the same bounded Turath catalogue ranges", async ({page}) => {
  test.setTimeout(60000);
  await page.setViewportSize({width:320,height:825});
  await page.goto("/search/?q=the");
  const english=page.locator("#english");
  await english.getByText(/With manuscripts/).click();
  await expect(page).toHaveURL(/scope=manuscripts/);
  await expect(english.locator(".manuscript-links")).toHaveCount(10);
  await english.getByText("Next page").click();
  await expect(english).toContainText("Page 2 of");
  await english.locator(".manuscript-links a").first().click();
  await expect(page.locator("#heritage-mingana-1572a")).toBeFocused();
  await page.getByText("Quran 20:1").click();
  await expect(page.locator(".manuscript-links a")).toHaveAttribute("href","/turath/#heritage-mingana-1572a");
  for (const [chapter,start,end] of [[18,17,31],[19,91,98],[20,1,40]]) {
    await page.goto("/quran/?surah="+chapter);
    const links=page.locator(".quran-source-verse:has(.manuscript-links)");
    await expect(links).toHaveCount(end-start+1);
    expect(await links.evaluateAll(items=>items.map(el=>el.id))).toEqual(
      Array.from({length:end-start+1},(_,i)=>"verse-"+chapter+"-"+(i+start)));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
  await page.goto("/search/?q=slumber&scope=manuscripts");
  await expect(english).toContainText("No matching verse has a manuscript record");
});

test("Mizan shows citation overlap without assigning a finding", async ({page}) => {
  await page.setViewportSize({width:320,height:825});
  await page.goto("/mizan/#thaqalayn-matrix");
  await page.getByText("Compare the first two readings").click();
  const matrix = page.locator(".matrix");
  await expect(matrix).toContainText("share no catalogue record");
  await matrix.getByLabel("Compare citations with").selectOption("thaqalayn-comparison-3");
  await matrix.getByLabel("Sources cited in").selectOption("thaqalayn-comparison-2");
  await expect(page).toHaveURL(/thaqalayn-evidence~thaqalayn-comparison-2~thaqalayn-comparison-3$/);
  await page.reload();
  await expect(matrix.locator("li")).toHaveCount(3);
  await expect(matrix.locator("#thaqalayn-relation-muslim-2408a")).toContainText("Cited in both");
  await expect(matrix.locator("#thaqalayn-relation-kathir-4-59")).toContainText("Cited in A only");
  await expect(matrix.locator("#thaqalayn-relation-tirmidhi-3788")).toContainText("Cited in B only");
  await expect(page.locator(".balance figcaption")).toHaveText("No directional rating");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await matrix.getByLabel("Compare citations with").selectOption("thaqalayn-transmission-1");
  await matrix.getByText("Read in Turath").click();
  await expect(page.locator("#thaqalayn-transmission-1")).toBeFocused();
  for(const second of ["thaqalayn-comparison-2","wilayah-comparison-1","unknown"]) {
    await page.goto("/mizan/#thaqalayn-evidence~thaqalayn-comparison-2~"+second);
    await expect(matrix.getByRole("status")).toContainText("unavailable");
    await expect(matrix.locator("li")).toHaveCount(0);
  }
  await page.getByText("Scale labels and review").click();
  await expect(page.locator("#scale-guide dt")).toHaveCount(6);
  await expect(page.locator("#scale-guide")).toContainText("Inconclusive");
  await expect(page.locator("#scale-guide")).not.toContainText("Strongly");
});

test("review links verify the selected draft and reject stale or withdrawn records",async ({page})=>{
  for(const [path,id] of [["mizan","fadak"],["turath","heritage-letter-45"]]){
    await page.goto("/"+path+"/#"+id);
    await page.locator(".draft-version summary").click();
    const digest=await page.locator(".draft-version code").innerText();
    await page.getByText("Open version check").click();
    await expect(page.locator("#version-check")).toContainText("matches");
    await expect(page.locator("#version-check")).toBeFocused();
    await expect(page.locator("article#"+id)).toBeVisible();
    await page.goto("/"+path+"/#review~"+id+"~"+"0".repeat(64));
    await expect(page.locator("#version-check")).toContainText("unavailable");
    await expect(page.locator("article#"+id)).toHaveCount(0);
    await page.goto("/"+path+"/#review~unknown~"+digest);
    await expect(page.locator("#version-check")).toContainText("unavailable");
    await page.getByText("Browse current drafts").click();
    await expect(page.locator(".study-directory")).toBeVisible();
  }
});

test("Turath finds narrators and distinguishes shared labels from authentication", async ({page})=>{
  await page.goto("/turath/#archive");
  await page.getByLabel("Work or locator").fill("Uqayl");
  await expect(page.locator(".report-routes")).toHaveCount(2);
  await page.goto("/turath/#fadak-pair~bukhari-4240~muslim-1759a");
  await expect(page.locator(".source-pair")).toContainText("al-Layth, ʿUqayl, Ibn Shihāb, ʿUrwa, ʿĀʾishah");
  await expect(page.locator(".source-pair .report-routes")).toHaveCount(2);
});

test("English search leads directly to evidence, scales and mapped Turath records",async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/quran/");
  await page.getByLabel("Go to a verse").fill("slumber");
  await page.locator(".quran-reader-controls").getByRole("button",{name:"Search"}).click();
  const results = page.locator("#english");
  await expect(results.getByText("Source records").first()).toHaveAttribute("href","/turath/#ayat-al-kursi-sources");
  await results.getByText("Evidence matrix").first().click();
  const matrix = page.locator("#ayat-al-kursi-evidence");
  await expect(matrix).toBeVisible();
  await expect.poll(()=>matrix.evaluate(el=>el.getBoundingClientRect().top >= document.querySelector(".site-header")!.getBoundingClientRect().bottom)).toBeTruthy();
  await page.goto("/mizan/");
  await page.getByLabel("Find a study").fill("saqifah");
  await expect(page.locator(".study-directory li")).toHaveCount(1);
  await page.getByText("Inspect the scale").click();
  await expect(page.locator(".scale-preview figcaption")).toHaveText("No directional rating");
  await page.goto("/turath/#archive");
  await page.getByLabel("Has a transmission route").check();
  await expect(page.locator(".archive .report-routes")).toHaveCount(28);
  await page.getByText("Clear filters").click();
  await expect(page.getByLabel("Has a transmission route")).not.toBeChecked();
});
