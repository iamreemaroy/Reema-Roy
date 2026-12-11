// Checks every external link found in the built site (dist/).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk('dist');
const urls = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/href="(https?:\/\/[^"]+)"/g)) {
  const u = m[1].replace(/&amp;/g, '&');
  if (!/reemaroy\.com|linkedin\.com\/sharing|x\.com\/intent|wa\.me|fonts\./.test(u)) urls.add(u);
}
const out = await Promise.all([...urls].map(async (u) => {
  try {
    const r = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh) link-check' } });
    return [r.status, u];
  } catch (e) { return ['ERR', u]; }
}));
const bad = out.filter(([s]) => s === 'ERR' || s >= 400);
console.log(`${urls.size} external links, ${bad.length} not OK:`);
bad.forEach(([s, u]) => console.log(s, u.slice(0, 120)));
