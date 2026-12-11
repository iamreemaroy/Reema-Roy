// Flags common phone problems: sideways scroll, tiny tap targets, tiny text.
// Usage: node scripts/mobile-audit.mjs http://localhost:4322 [width]
import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://localhost:4322';
const w = Number(process.argv[3] || 390);
const pages = ['/', '/about/', '/services/', '/portfolio/', '/portfolio/hpbl-news-data-migration/', '/blog/', '/blog/how-to-use-ai-to-prep-for-job-interviews/', '/resume/', '/contact/', '/work-with-me/', '/search/', '/privacy/', '/nope/'];
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const ctx = await b.newContext({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
for (const p of pages) {
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: 'networkidle' });
  const r = await page.evaluate((W) => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !e.closest('[hidden]') && !e.closest('.sr-only'); };
    const small = [...document.querySelectorAll('a,button,select,input,textarea,summary')].filter(vis).filter((e) => { if (e.closest('p,li.prose,.prose') && e.tagName === 'A' && getComputedStyle(e).display === 'inline') return false; const r = e.getBoundingClientRect(); return (r.height < 40 || r.width < 40) && !(e.type === 'checkbox') && !e.closest('.hp') && !e.classList.contains('skip-link') && getComputedStyle(e).display !== 'inline'; }).map((e) => `${e.tagName.toLowerCase()}:${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 24)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
    const tiny = [...document.querySelectorAll('body *')].filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && vis(e) && parseFloat(getComputedStyle(e).fontSize) < 12).map((e) => `${e.tagName.toLowerCase()}.${e.className}`.slice(0, 40));
    return { overflow: document.documentElement.scrollWidth - W, small: [...new Set(small)].slice(0, 8), tiny: [...new Set(tiny)].slice(0, 5) };
  }, w);
  console.log(p.padEnd(52), 'overflow', r.overflow, '| small taps', r.small.length ? r.small.join('; ') : '-', '| tiny text', r.tiny.length ? r.tiny.join(',') : '-');
  await page.close();
}
await b.close();
