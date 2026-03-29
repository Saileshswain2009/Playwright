import { test, expect } from '@playwright/test';

test('count and print all link names on Google page', async ({ page }) => {
  // 1) Go to Google
  await page.goto('https://www.google.com/', { waitUntil: 'domcontentloaded' });

  // 2) Handle consent banner if it appears (selector can vary by region)
  const consentButton = page.locator('button:has-text("I agree"), button:has-text("Accept all"), div[role="button"]:has-text("I agree")');
  if (await consentButton.first().isVisible().catch(() => false)) {
    await consentButton.first().click({ timeout: 3000 }).catch(() => {});
  }

  // 3) Collect all <a> elements
  const links = page.locator('a');

  // Count
  const total = await links.count();
  console.log(`Total <a> elements found: ${total}`);

  // 4) Iterate and print non-empty visible link texts
  
// 4) Collect visible non-empty link texts
  const names = [];

  //const names: string[] = [];
  for (let i = 0; i < total; i++) {
    const link = links.nth(i);
    // Only consider visible links (optional but useful on Google)
    if (await link.isVisible().catch(() => false)) {
      const txt = (await link.innerText().catch(() => '')).trim();
      if (txt) names.push(txt);
    }
  }

  console.log(`Non-empty visible link names (${names.length}):`);
  for (const n of names) console.log(n);

  // Optional assertion just to keep the test “green”
  await expect(total).toBeGreaterThan(0);
});
