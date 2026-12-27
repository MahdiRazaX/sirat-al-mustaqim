import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 360, height: 800 } });

test("an unlicensed build keeps the studies accessible without substituting Quran text", async ({ page }) => {
  await page.goto("/explore/");
  await page.getByLabel("Verse, Arabic word or English term").fill("٢٤:٣٥");
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await expect(page.locator("#results [role=status]")).toContainText("verified Quran snapshot is unavailable");
  await expect(page.locator(".fw-verse")).toHaveCount(0);
  await page.getByRole("link", { name: "Read the source studies" }).click();
  await page.locator('.fw-themes a[href="/explore/light/"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The niche, the lamp and the glass");
});

test("the light study connects Quran, commentaries, Mizan and the precise report", async ({ page }) => {
  await page.goto("/explore/light/");
  await expect(page.getByRole("link", { name: "Quran 24:35" })).toHaveAttribute("href", "/quran/?surah=24&ayah=35");
  await page.getByText("Read the tafsir on 24:35").click();
  await expect(page.getByRole("navigation", { name: "Twelver Shia commentary on 24:35" }).locator("a")).toHaveCount(4);
  await expect(page.getByRole("navigation", { name: "Sunni commentary on 24:35" }).locator("a")).toHaveCount(2);
  await expect(page.locator('aside a[href="/mizan/purification/"]')).toBeVisible();
  await page.locator('#texts a[href="/turath/library/?q=1/4/13/5"]').click();
  await expect(page.locator(".fw-reports article")).toHaveCount(1);
  await expect(page.locator('.fw-reports a[href="https://thaqalayn.com/hadith/1/4/13/5"]')).toBeVisible();
  await expect(page.locator('.fw-reports a[href="https://thaqalayn.com/ar/hadith/1/4/13/5"]')).toBeVisible();
  await page.locator('.fw-reports a[href="/explore/light/"]').click();
  await expect(page).toHaveURL(/\/explore\/light\/$/);
});

test("the report index accepts encoded pointers and Arabic digits and declines missing reports", async ({ page }) => {
  await page.goto("/turath/library/?q=1%2F4%2F13%2F5");
  const query=page.getByLabel("Title, author, translator or reference");
  await expect(query).toHaveValue("1/4/13/5");
  await expect(page.locator(".fw-reports article")).toContainText("1/4/13/5");
  await page.getByRole("link", { name: "All works" }).click();
  await expect(page.locator(".fw-books article").first()).toBeVisible();
  await query.fill("١/٤/٦٤/١");
  await query.press("Enter");
  await expect(page.locator(".fw-reports article")).toContainText("1/4/64/1");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  await query.fill("1/4/64/9999");
  await query.press("Enter");
  await expect(page.getByRole("status")).toContainText("No report at this location");
  await expect(page.locator(".fw-reports article")).toHaveCount(0);
});

test("readers can distinguish the two named witnesses before following a citation", async ({page})=>{
  await page.goto("/explore/");
  await page.getByRole("link",{name:/Textual comparisons · 6/}).click();
  await page.locator('#witnesses [href="/explore/trusts/"]').click();
  await page.getByRole("link",{name:"Compare reports"}).click();
  const pair=page.locator("#compare");
  await expect(pair.locator("section")).toHaveCount(2);
  await expect(pair.getByRole("link",{name:/Mālik/})).toHaveAttribute("href","https://sunnah.com/malik/46/3");
  await expect(pair.getByRole("link",{name:/3786/})).toHaveAttribute("href","https://sunnah.com/tirmidhi:3786");
  await expect(pair).toContainText("intervening transmitters");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
