// Original branded cover: node scripts/make-cover.mjs <slug>
// Reads the title and category from the article; writes the cover and its small sizes.
import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { parse } from 'yaml';

const slug = process.argv[2];
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) throw new Error('Give the article slug.');
const md = await readFile(`src/content/blog/${slug}.md`, 'utf8');
const { title, category } = parse(/^---\n([\s\S]*?)\n---/.exec(md)[1]);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const lines = [''];
for (const word of title.split(/\s+/)) {
  if (lines.at(-1) && (lines.at(-1) + ' ' + word).length > 26) lines.push(word);
  else lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim();
}
const size = lines.length > 3 ? 56 : 66;
const top = 340 - ((lines.length - 1) * size * 1.2) / 2;
const label = category.toUpperCase();

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2e0a6b"/><stop offset="0.6" stop-color="#6815c8"/><stop offset="1" stop-color="#c42ab6"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1080" cy="80" r="220" fill="#f02a91" opacity="0.28"/>
  <circle cx="90" cy="600" r="180" fill="#a66be8" opacity="0.22"/>
  <rect x="80" y="70" rx="24" width="${label.length * 15 + 56}" height="48" fill="#ffffff"/>
  <text x="108" y="102" font-family="Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="#c4136e" letter-spacing="1">${esc(label)}</text>
  ${lines.map((l, i) => `<text x="80" y="${top + i * size * 1.2}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join('')}
  <text x="80" y="570" font-family="Helvetica, Arial, sans-serif" font-size="26" font-weight="700" fill="#f8c5e8">Reema Roy · reemaroy.com</text>
</svg>`;

await mkdir('public/assets/blog/img/sized', { recursive: true });
const image = sharp(Buffer.from(svg));
await image.clone().webp({ quality: 88 }).toFile(`public/assets/blog/img/${slug}.webp`);
for (const w of [480, 960]) await image.clone().resize(w).webp({ quality: 84 }).toFile(`public/assets/blog/img/sized/${slug}-${w}.webp`);
console.log(`/assets/blog/img/${slug}.webp`);
