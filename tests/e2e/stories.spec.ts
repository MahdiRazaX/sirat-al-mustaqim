import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("a phone reader can move between episodes, inspect an edition and return to a chapter",async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto("/turath/stories/");
  await expect(page.locator(".chronicle-volume")).toHaveCount(3);
  await page.locator(".chronicle-action").click();
  await expect(page.locator(".chronicle h1")).toContainText("Mubāhalah");
  await page.locator(".chronicle-line button",{hasText:"The cloak"}).click();
  await page.locator('.chronicle-items a[href="#umm-salamah"]').click();
  await expect(page).toHaveURL(/#umm-salamah$/);
  await page.locator("#umm-salamah summary").click();
  await expect(page.locator('#umm-salamah a[href="https://thaqalayn.com/hadith/1/4/64/1"]')).toBeVisible();
  await page.locator('#umm-salamah a[href="#contents"]').click();
  await expect(page.locator('.chronicle-line button[aria-pressed="true"]')).toHaveText("The cloak");
  await expect(page.locator('.chronicle-heading a')).toHaveAttribute("href","/contribute/?study=mubahilah");
  await expect(page.locator(".chronicle-passage")).toHaveCount(16);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1);
  const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(audit.violations).toEqual([]);
});

test("deep links select the correct chapter and keep its alternative accounts together",async({page})=>{
  await page.goto("/turath/stories/karbala/#negotiation");
  await expect(page.locator('.chronicle-line button[aria-pressed="true"]')).toHaveText("The camp");
  await page.locator("#negotiation summary").click();
  await expect(page.locator("#negotiation details li")).toHaveCount(2);
  await expect(page.locator("#negotiation details a").last()).toHaveAttribute("href","https://ablibrary.net/book_content/b/6254/313");
  await page.locator('.chronicle-edition a[href="/turath/stories/prophet/"]').click();
  await expect(page.locator(".chronicle-passage")).toHaveCount(12);
  await page.locator(".chronicle-action").click();
  await expect(page).toHaveURL(/#welcome$/);
});
