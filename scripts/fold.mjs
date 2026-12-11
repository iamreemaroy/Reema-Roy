// Captures only the first screen ("above the fold") of each page.
// Usage: node scripts/fold.mjs <baseUrl> <outDir> <width> <height> <path...>
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const [base, out, w, h, ...paths] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce' });
for (const p of paths) {
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: 'networkidle' });
  const name = (p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home') + `-${w}.png`;
  await page.screenshot({ path: `${out}/${name}` });
  await page.close();
}
await browser.close();
console.log('done');
