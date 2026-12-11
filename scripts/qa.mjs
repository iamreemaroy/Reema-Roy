// Automated QA against a running build (npm run preview).
// Usage: node scripts/qa.mjs http://localhost:4322
import { chromium } from 'playwright-core';
const BASE = process.argv[2] || 'http://localhost:4322';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); };

// ---------- 1. Crawl every page from the sitemap ----------
const sm = await (await fetch(`${BASE}/sitemap-0.xml`)).text();
const pages = [...sm.matchAll(/<loc>https:\/\/www\.reemaroy\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
pages.push('/search/');
ok('Sitemap lists pages', pages.length > 25, `${pages.length} URLs`);
const internal = new Set();
const external = new Set();
const titles = new Map();
for (const p of pages) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
  const info = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    return {
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.content ?? '',
      canonical: document.querySelector('link[rel=canonical]')?.href ?? '',
      og: !!document.querySelector('meta[property="og:image"]'),
      h1: document.querySelectorAll('h1').length,
      dupIds: ids.filter((id, i) => ids.indexOf(id) !== i),
      imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
      brokenImgs: [...document.querySelectorAll('img')].filter((i) => i.complete && i.naturalWidth === 0 && !i.src.includes('amazon')).map((i) => i.src),
      links: [...document.querySelectorAll('a[href]')].map((a) => a.href),
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].every((s) => { try { JSON.parse(s.textContent); return true; } catch { return false; } }),
      emptyLinks: [...document.querySelectorAll('a')].filter((a) => !a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')).length,
    };
  });
  const problems = [];
  if (res.status() !== 200) problems.push(`status ${res.status()}`);
  if (info.h1 !== 1) problems.push(`${info.h1} h1`);
  if (!info.desc || info.desc.length < 50) problems.push('weak description');
  if (!info.canonical.startsWith('https://www.reemaroy.com/')) problems.push('canonical');
  if (!info.og) problems.push('no og:image');
  if (info.dupIds.length) problems.push(`duplicate ids: ${info.dupIds.join(',')}`);
  if (info.imgsNoAlt) problems.push(`${info.imgsNoAlt} img without alt`);
  if (info.brokenImgs.length) problems.push(`broken images: ${info.brokenImgs.join(',')}`);
  if (!info.jsonld) problems.push('invalid JSON-LD');
  if (info.emptyLinks) problems.push(`${info.emptyLinks} links without accessible name`);
  if (errors.length) problems.push(`console: ${errors.join(' | ')}`);
  if (titles.has(info.title)) problems.push(`duplicate title with ${titles.get(info.title)}`);
  titles.set(info.title, p);
  ok(`Page ${p}`, problems.length === 0, problems.join('; '));
  info.links.forEach((l) => (l.startsWith(BASE) ? internal.add(l.split('#')[0]) : /^https?:/.test(l) && external.add(l)));
  await page.close();
}

// ---------- 2. Internal links & assets ----------
let bad = [];
for (const l of internal) {
  const r = await fetch(l, { redirect: 'manual' });
  if (r.status >= 400) bad.push(`${l} → ${r.status}`);
}
ok('All internal links resolve', bad.length === 0, bad.length ? bad.join(', ') : `${internal.size} checked`);
for (const a of ['/assets/reema-roy-resume.pdf', '/rss.xml', '/search-index.json', '/robots.txt', '/sitemap-index.xml', '/CNAME', '/favicon.svg', '/images/og-default.jpg']) {
  const r = await fetch(BASE + a);
  ok(`Asset ${a}`, r.status === 200, String(r.status));
}
for (const old of ['/projects/', '/projects/hpbl-news-data-migration/']) {
  const page = await ctx.newPage();
  await page.goto(BASE + old);
  await page.waitForURL(/portfolio/, { timeout: 5000 }).catch(() => {});
  ok(`Legacy redirect ${old}`, page.url().includes('/portfolio/'), page.url());
  await page.close();
}
console.log(`(External links found: ${external.size} — checked separately)`);

// ---------- 3. Contact form ----------
{
  const page = await ctx.newPage();
  await page.goto(`${BASE}/contact/?type=Job%20opportunity`, { waitUntil: 'networkidle' });
  ok('Contact: enquiry type preselected from URL', (await page.inputValue('#cf-type')) === 'Job opportunity');
  await page.click('[data-submit]');
  const errs = await page.$$eval('.field-error', (els) => els.filter((e) => e.textContent.trim()).length);
  ok('Contact: empty submit shows required errors', errs >= 4, `${errs} errors`);
  ok('Contact: focus moves to first invalid field', (await page.evaluate(() => document.activeElement.id)) === 'cf-name');
  await page.fill('#cf-name', 'QA Tester');
  await page.fill('#cf-email', 'not-an-email');
  await page.click('[data-submit]');
  ok('Contact: invalid email rejected', (await page.textContent('#cf-email-err')).includes('valid email'));
  await page.fill('#cf-email', 'qa@example.com');
  await page.fill('#cf-subject', 'QA test');
  await page.selectOption('#cf-type', 'Project enquiry');
  await page.fill('#cf-message', 'This is an automated QA test message, please ignore.');
  await page.waitForTimeout(3100);
  const hasKey = !!(await page.getAttribute('[data-contact-form]', 'data-key'));
  if (!hasKey) {
    await page.click('[data-submit]');
    const s = await page.textContent('[data-status]');
    ok('Contact: without access key it refuses and says NOT sent', s.includes('not') && !s.toLowerCase().includes('has been sent'), s.trim().slice(0, 80));
  }
  // Success path with a mocked provider response (no real email is sent)
  await page.evaluate(() => (document.querySelector('[data-contact-form]').dataset.key = 'qa-test-key'));
  let payload;
  await page.route('**/api.web3forms.com/**', async (route) => { payload = route.request().postDataJSON(); await new Promise((r) => setTimeout(r, 400)); route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }); });
  await page.click('[data-submit]');
  ok('Contact: loading state shown', (await page.textContent('[data-submit-label]')).includes('Sending'));
  await page.waitForSelector('.cform__status.is-success', { timeout: 5000 }).catch(() => {});
  ok('Contact: success state after provider confirms', !!(await page.$('.cform__status.is-success')));
  ok('Contact: payload contains fields + honeypot', payload?.email === 'qa@example.com' && payload?.botcheck === false && payload?.enquiry_type === 'Project enquiry');
  // Error path
  await page.unroute('**/api.web3forms.com/**');
  await page.route('**/api.web3forms.com/**', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{"success":false,"message":"Server error"}' }));
  await page.fill('#cf-name', 'QA Tester'); await page.fill('#cf-email', 'qa@example.com'); await page.fill('#cf-subject', 'QA error test'); await page.selectOption('#cf-type', 'Something else'); await page.fill('#cf-message', 'Another automated QA message to test errors.');
  await page.click('[data-submit]');
  await page.waitForSelector('.cform__status.is-error', { timeout: 5000 }).catch(() => {});
  ok('Contact: error state when provider fails', !!(await page.$('.cform__status.is-error')));
  await page.close();
}

// ---------- 4. Filters & search ----------
{
  const page = await ctx.newPage();
  await page.goto(`${BASE}/portfolio/`, { waitUntil: 'networkidle' });
  await page.click('[data-filter="E-commerce"]');
  const vis = await page.$$eval('[data-filter-list] > li', (l) => l.filter((x) => !x.hidden).map((x) => x.dataset.category));
  ok('Portfolio filter', vis.length >= 1 && vis.every((c) => c === 'E-commerce'), vis.join(','));
  await page.goto(`${BASE}/blog/`, { waitUntil: 'networkidle' });
  await page.fill('#blog-q', 'hostinger');
  await page.waitForTimeout(200);
  const hits = await page.$$eval('.bsr__item', (l) => l.length);
  ok('Blog search finds articles on the blog page', page.url().endsWith('/blog/') && hits >= 1, `${hits} found`);
  await page.fill('#blog-q', 'zzzzqqq');
  await page.waitForTimeout(200);
  ok('Blog search empty state says no articles', await page.isVisible('[data-blog-empty]') && (await page.textContent('[data-blog-empty]')).includes('No articles found'));
  await page.goto(`${BASE}/blog/`, { waitUntil: 'networkidle' });
  const p1 = await page.$$eval('.blog-list > li', (l) => l.length);
  await page.click('.pager a[rel="next"]');
  await page.waitForLoadState('networkidle');
  const p2 = await page.$$eval('.blog-list > li', (l) => l.length);
  ok('Blog pagination opens page 2 on its own address', page.url().endsWith('/blog/page/2/') && p1 === 9 && p2 >= 1, `${p1} + ${p2}, ${page.url()}`);
  await page.click('.topics a:nth-of-type(2)');
  await page.waitForLoadState('networkidle');
  ok('Blog topic page', page.url().includes('/blog/topic/'), page.url());
  await page.goto(`${BASE}/search/?q=migration`, { waitUntil: 'networkidle' });
  await page.waitForSelector('.result', { timeout: 4000 }).catch(() => {});
  const r = await page.$$eval('.result', (l) => l.map((x) => x.querySelector('.result__type').textContent));
  ok('Global search returns projects & articles', r.includes('Project') && r.length > 1, r.join(','));
  await page.fill('[data-search-input]', 'qqqqzzzz');
  await page.waitForTimeout(300);
  ok('Global search empty state', await page.isVisible('[data-search-empty]'));
  await page.close();
}

// ---------- 5. Keyboard: skip link ----------
{
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  ok('First Tab focuses skip link', (await page.evaluate(() => document.activeElement.className)).includes('skip-link'));
  await page.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
