import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, writeFile } from 'node:fs/promises';

test('published preview routes hydrate without errors and meet automated accessibility checks', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(`${page.url()}: ${error.message}`));
  const reports = [];
  await mkdir('outputs/screenshots', { recursive: true });
  for (const route of ['/', '/wiki/straight-path/', '/library/src_demo/', '/quran/', '/mizan/', '/turath/', '/timeline/', '/calendar/', '/contribute/', '/studio/', '/search/?q=test', '/methodology/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    reports.push({ route, violations: result.violations, incomplete: result.incomplete.map(item => item.id) });
    expect(result.violations, `Accessibility violations on ${route}`).toEqual([]);
    if (route === '/') await page.screenshot({ path: 'outputs/screenshots/home-desktop.png', fullPage: true });
    if (route === '/wiki/straight-path/') await page.screenshot({ path: 'outputs/screenshots/article-desktop.png', fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'outputs/screenshots/home-mobile.png', fullPage: true });
  await writeFile('outputs/accessibility.json', JSON.stringify(reports, null, 2));
  expect(errors).toEqual([]);
});

test('home, article and exact citation with keyboard focus restoration', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ṣirāṭ al-Mustaqīm');
  await page.getByRole('link', { name: 'The meaning of the name', exact: true }).click();
  const citation = page.getByRole('button', { name: 'Inspect the demonstration citation [1]', exact: true });
  await citation.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('edn_demo');
  await expect(dialog).toContainText('Fictional edition · demonstration section 1');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(citation).toBeFocused();
  await page.getByRole('button', { name: 'Book', exact: true }).click();
  await expect(page.locator('.toc')).toBeHidden();
  await page.getByRole('button', { name: 'Research', exact: true }).click();
  await expect(page.locator('.toc')).toBeVisible();
});

test('Quran source reader shows an honest unavailable state without substitute text', async ({ page }) => {
  await page.route('**/api/quran/source-preview/**', route => route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ configured: false, status: 'unavailable', error: 'SOURCE_PREVIEW_UNAVAILABLE', message: 'The source text is not connected in this test environment.' }) }));
  await page.goto('/quran/');
  await expect(page.getByRole('heading', { name: 'The source text is unavailable.' })).toBeVisible();
  await expect(page.getByText('No demonstration verse or generated text is substituted.', { exact: true })).toBeVisible();
  await expect(page.locator('.quran-source-arabic')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Explore the word demonstration' })).toHaveCount(0);
  await page.getByRole('textbox', { name: 'Go to a verse', exact: true }).fill('not-a-reference');
  await page.getByRole('button', { name: 'Open verse', exact: true }).click();
  await expect(page.locator('.quran-reference-error')).toContainText('Enter an exact surah:ayah reference');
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

test('Mizan source details, empty relation, Turath alternatives and shared chronology', async ({ page }) => {
  await page.goto('/demo/mizan/');
  await expect(page.getByText('Pending scholarly review', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Inspect the evidence', exact: true }).first().click();
  await expect(page.locator('.evidence-row-detail')).toContainText('No historical dependency family evaluated');
  await page.getByLabel('Evidence relation').selectOption('supports');
  await expect(page.getByRole('heading', { name: 'No supporting evidence in this specimen' })).toBeVisible();
  await page.goto('/demo/turath/');
  await page.getByRole('button', { name: 'Variants', exact: true }).click();
  await expect(page.locator('.date-assertion')).toHaveCount(2);
  await page.goto('/timeline/');
  await expect(page.locator('.date-assertion')).toHaveCount(2);
  await expect(page.locator('.date-assertion').first()).toContainText('10 Muharram');
  await expect(page.locator('.date-assertion').last()).toContainText('11 Muharram');
  await page.getByRole('link', { name: 'View the same event in the calendar' }).click();
  await expect(page.locator('.date-assertion')).toHaveCount(2);
  await page.getByRole('button', { name: 'Day 11, fictional event date assertion', exact: true }).click();
  await expect(page.locator('.date-assertion')).toHaveCount(1);
  await page.getByRole('button', { name: 'Show both alternatives', exact: true }).click();
  await expect(page.locator('.date-assertion')).toHaveCount(2);
  await page.getByRole('button', { name: 'Date list', exact: true }).click();
  await expect(page.locator('.date-assertion')).toHaveCount(2);
  await expect(page.getByText('year unknown', { exact: false }).first()).toBeVisible();
});

test('public search is empty, fixtures opt in, unknown references and AI abstention', async ({ page }) => {
  await page.goto('/search/?q=src_demo');
  await expect(page.locator('.search-result')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'No approved research results yet.' })).toBeVisible();
  await page.getByLabel('Include demonstration records').check();
  await expect(page.locator('.search-result')).toHaveCount(1);
  await page.locator('.search-result').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Demonstration source A');
  await page.goto('/search/?q=unlisted-source');
  await page.getByLabel('Include demonstration records').check();
  await expect(page.locator('.search-result')).toHaveCount(0);
  await expect(page.locator('.ai-abstention')).toContainText('does not contain sufficient evidence');
});

test('contribution review rejects self-review, hashes snapshots, resets approval and never publishes', async ({ page }) => {
  await page.goto('/demo/contribute/');
  await page.getByRole('button', { name: 'Fill with the example contribution' }).click();
  await page.getByRole('button', { name: 'Save private demo draft' }).click();
  await page.getByRole('button', { name: 'Submit revision for review' }).click();
  await expect(page.locator('output')).toHaveText(/^[a-f0-9]{64}$/);
  const firstHash = await page.locator('output').textContent();
  await page.getByRole('button', { name: 'Approve demo revision', exact: true }).click();
  await expect(page.locator('p[role="status"]')).toContainText('Self-review blocked');
  await page.getByLabel('Simulated identity').selectOption('reviewer');
  await page.getByRole('button', { name: 'Approve demo revision', exact: true }).click();
  await expect(page.locator('p[role="status"]')).toContainText('Publication remains disabled');
  await expect(page.getByRole('button', { name: 'Publish · disabled' })).toBeDisabled();
  await page.getByRole('link', { name: 'Edit as a new revision' }).click();
  await page.getByLabel('Research note').fill('A revised fictional note. No historical claim is made.');
  await page.getByRole('button', { name: 'Save private demo draft' }).click();
  await expect(page.locator('.review-log')).toHaveCount(0);
  await page.getByRole('button', { name: 'Submit revision for review' }).click();
  expect(await page.locator('output').textContent()).not.toBe(firstHash);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'No draft in this tab.' })).toBeVisible();
});

test('mobile menu, reduced motion, a fixed cream palette and reflow across key widths', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  const menu = page.getByRole('navigation', { name: 'Mobile primary' });
  await menu.getByRole('link', { name: 'Quran', exact: true }).focus();
  await page.keyboard.press('Escape');
  await expect(menu).not.toBeVisible();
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
    for (const route of ['/', '/wiki/straight-path/', '/calendar/', '/contribute/']) {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow, `${route} overflows at ${width}px`).toBe(false);
    }
  }
});
