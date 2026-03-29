// install: npm i -D @playwright/test
// run: node collect-google-links.js (with "type": "module" in package.json) or use .cjs syntax

import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch(); // use { headless: false } to watch
  const page = await browser.newPage();
  await page.goto('https://www.google.com', { waitUntil: 'domcontentloaded' });

  // Accept consent banner if present (varies by region)
  try {
    await page.getByRole('button', { name: /Accept all|I agree|Agree/i }).click({ timeout: 2000 });
  } catch (_) { /* no consent dialog */ }

  // Collect links
  const links = await page.$$eval('a', anchors =>
    anchors
      .map(a => a.href)
      .filter(h => h && h.startsWith('http'))
  );

  // Deduplicate
  const unique = Array.from(new Set(links));
  console.log('Total unique links:', unique.length);
  console.log(unique);

  await browser.close();
})();