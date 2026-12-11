// Generates web-optimised image variants from the recovered originals.
// Usage: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const SRC = '_recovered/original-repo/assets/img';
const jobs = [
  { in: 'profile/profile-2.webp', out: 'public/images/portrait/reema-roy', widths: [480, 800, 1200], q: 78 },
  { in: 'projects/hpbl-news-main-block.webp', out: 'public/images/projects/hpbl-news', widths: [640, 1200, 1800], q: 72 },
  { in: 'projects/mmr-main-page.webp', out: 'public/images/projects/mystic-mansion-realty', widths: [640, 1200, 1800], q: 72 },
  { in: 'projects/mmr-featured-block.webp', out: 'public/images/projects/mystic-mansion-realty-listings', widths: [640, 1200, 1800], q: 72 },
  { in: 'projects/the-oorza.webp', out: 'public/images/projects/the-oorza-logo', widths: [500], q: 80 },
  { in: 'projects/hocalwire.webp', out: 'public/images/projects/hocalwire-logo', widths: [200], q: 85 },
  { in: 'projects/mmr.webp', out: 'public/images/projects/mystic-mansion-realty-logo', widths: [500], q: 80 },
  { in: 'projects/hpbl-news.webp', out: 'public/images/projects/hpbl-news-logo', widths: [304], q: 85 },
];
for (const j of jobs) {
  mkdirSync(j.out.split('/').slice(0, -1).join('/'), { recursive: true });
  for (const w of j.widths) {
    const file = `${j.out}-${w}.webp`;
    const info = await sharp(`${SRC}/${j.in}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: j.q }).toFile(file);
    console.log(file, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
  }
}
// Social share image (1200x630) with portrait
const portrait = await sharp(`${SRC}/profile/profile-2.webp`).resize(630, 630).toBuffer();
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3D0C82"/><stop offset=".6" stop-color="#6815C8"/><stop offset="1" stop-color="#E0257F"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<circle cx="980" cy="120" r="260" fill="#F02A91" opacity=".25"/>
<text x="70" y="200" font-family="Georgia, serif" font-size="78" fill="#fff">Reema Roy</text>
<text x="72" y="270" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#F8C5E8" letter-spacing="2">TECHNOLOGY &amp; DIGITAL SOLUTIONS</text>
<text x="72" y="380" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#fff">Technical project delivery · Websites &amp; CMS</text>
<text x="72" y="425" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#fff">Digital strategy · AI &amp; automation</text>
<text x="72" y="545" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#F8C5E8">reemaroy.com</text></svg>`;
const mask = Buffer.from(`<svg width="430" height="530"><path d="M0 215 A215 215 0 0 1 430 215 V530 H0 Z" fill="#fff"/></svg>`);
const arch = await sharp(portrait).resize(430, 530, { fit: 'cover', position: 'top' }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
await sharp(Buffer.from(svg)).composite([{ input: arch, left: 720, top: 100 }]).jpeg({ quality: 82 }).toFile('public/images/og-default.jpg');
console.log('og image done');

// Responsive variants for blog images (originals stay at their old URLs for SEO)
import { readdirSync } from 'node:fs';
const BLOG = 'public/assets/blog/img';
mkdirSync(`${BLOG}/sized`, { recursive: true });
for (const f of readdirSync(BLOG).filter((f) => f.endsWith('.webp'))) {
  for (const w of [480, 960]) {
    await sharp(`${BLOG}/${f}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${BLOG}/sized/${f.replace(/\.webp$/, '')}-${w}.webp`);
  }
}
console.log('blog variants done');
