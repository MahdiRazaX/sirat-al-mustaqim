import {test,expect} from "@playwright/test";
for(const width of [390,1280]){
 test("prophet comparisons return to the precise evidence question and distinguish verse coverage at "+width,async({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width,height:850});
  await page.goto("/quran/tafsir/?q=2:249");
  await expect(page.getByLabel("Tafsir coverage")).toContainText("68 of 68 distinct verses in the Prophets and Imam Ḥusayn evidence questions");
  await page.locator('a[href="/quran/2/249/#tafsir"]').click();
  await expect(page.getByText("The river as a test, not a denial of water",{exact:true})).toBeVisible();
  await page.locator('a[href="/prophets/husayn/?path=water&evidence=TH-WATER-01#TH-WATER-01"]').click();
  await expect(page.locator("#TH-WATER-01")).toHaveAttribute("open","");
  await expect(page.locator("#PH-TAL-01")).not.toHaveAttribute("open","");
  await expect(page.locator("#TH-WATER-01").getByRole("link",{name:"Quran 2:249 →",exact:true})).toBeVisible();
  await page.locator("#TH-WATER-01").getByRole("link",{name:"Tafsir 2:249 →",exact:true}).click();
  await expect(page.getByText("The river as a test, not a denial of water",{exact:true})).toBeVisible();
  await page.locator('a[href="/prophets/husayn/?path=dawud&evidence=PH-TAL-01#PH-TAL-01"]').click();
  await expect(page.locator("#PH-TAL-01")).toHaveAttribute("open","");
  await expect(page.getByLabel("Reading path")).toHaveValue("dawud");
  await page.goto("/quran/19/1/#tafsir");
  await expect(page.getByText("Opening letters and a disputed attributed interpretation",{exact:true})).toBeVisible();
  await expect(page.locator('a[href="https://al-khechin.com/article/682"]')).toBeVisible();
  await page.locator('a[href="/prophets/husayn/?path=zakariyya&evidence=PH-ZAK-01#PH-ZAK-01"]').click();
  await expect(page.locator("#PH-ZAK-01")).toHaveAttribute("open","");
  await page.locator("#PH-ZAK-01").getByRole("link",{name:"Tafsir 19:3 →",exact:true}).click();
  await expect(page.getByText("Hidden prayer and the difference between privacy and volume",{exact:true})).toBeVisible();
  await page.goto("/quran/21/86/#tafsir");
  await expect(page.getByText("Mercy and righteousness without fixing a disputed identity",{exact:true})).toBeVisible();
  await expect(page.locator('a[href="https://almiras.org/roots/tafsir/ibn-kathir/21-2"]')).toBeVisible();
  await page.goto("/quran/11/86/#tafsir");
  await expect(page.getByText("Lawful remainder and the title Baqiyyat Allāh",{exact:true})).toBeVisible();
  await expect(page.locator('a[href="https://thaqalayn.com/hadith/1/4/107/2"]')).toBeVisible();
 });
}
