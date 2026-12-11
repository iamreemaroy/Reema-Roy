import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: Number(process.argv[3] || 390), height: 800 } });
await p.goto(process.argv[2], { waitUntil: 'networkidle' });
console.log(await p.evaluate(() => { const W = innerWidth; return [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > W + 1 && r.width > 0; }).slice(0, 12).map(e => e.tagName + '.' + [...e.classList].join('.') + ' right=' + Math.round(e.getBoundingClientRect().right)); }));
await b.close();
