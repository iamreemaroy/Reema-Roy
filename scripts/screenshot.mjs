// Full-page screenshots using the locally installed Google Chrome.
// Usage: node scripts/screenshot.mjs <baseUrl> <outDir> <width> <path...>
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const [base, out, width, ...paths] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const w = Number(width);
const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
for (const p of paths) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(base + p, { waitUntil: 'networkidle' });
  await page.evaluate(async () => {
    document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-visible'));
    document.querySelectorAll('img[loading=lazy]').forEach((i) => i.setAttribute('loading', 'eager'));
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const name = (p.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home') + `-${w}.png`;
  await page.screenshot({ path: `${out}/${name}`, fullPage: true });
  console.log(`${name}  overflow=${overflow}px  errors=${errors.length ? errors.join(' | ') : 0}`);
  await page.close();
}
await browser.close();
