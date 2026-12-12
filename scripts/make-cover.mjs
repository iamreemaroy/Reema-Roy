// Original illustrated cover: node scripts/make-cover.mjs <slug> <art>
// art: table | checklist | report | chat | migrate | redirect | stages | chart | people | search
import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { parse } from 'yaml';

const [slug, art] = process.argv.slice(2);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) throw new Error('Give the article slug.');
const md = await readFile(`src/content/blog/${slug}.md`, 'utf8');
const { title, category } = parse(/^---\n([\s\S]*?)\n---/.exec(md)[1]);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- Illustrations, drawn in a 380 x 400 box ----------
const rect = (x, y, w, h, fill, r = 12, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const bar = (x, y, w, fill = '#d8cbf0') => rect(x, y, w, 14, fill, 7);
const path = (d, stroke, w = 10) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tick = (x, y, ok = true) => `<circle cx="${x}" cy="${y}" r="20" fill="${ok ? '#1f9d63' : '#f02a91'}"/>` + path(ok ? `M${x - 9} ${y} l7 7 l12 -14` : `M${x - 7} ${y - 7} l14 14 M${x + 7} ${y - 7} l-14 14`, '#fff', 5);
const panel = rect(0, 0, 380, 400, '#ffffff', 28);
const window_ = (x, y, w, h) => rect(x, y, w, h, '#ffffff', 18) + rect(x, y, w, 34, '#e2d0fb', 14) + [18, 36, 54].map((d) => `<circle cx="${x + d}" cy="${y + 17}" r="5" fill="#8b2be2"/>`).join('');

const ART = {
  table: () => panel + ['#6815c8', '#8b2be2', '#c42ab6', '#f02a91'].map((c, i) => {
    const y = 34 + i * 86;
    return rect(30, y, 66, 66, c, 16) + `<text x="63" y="${y + 46}" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="700" fill="#fff">${'RAID'[i]}</text>` + bar(118, y + 14, 220) + bar(118, y + 40, 150, '#ece3f6');
  }).join(''),
  checklist: () => panel + bar(34, 34, 190, '#6815c8') + [0, 1, 2, 3].map((i) => tick(56, 100 + i * 74, i !== 2) + bar(96, 86 + i * 74, 240) + bar(96, 108 + i * 74, 160, '#ece3f6')).join(''),
  report: () => panel + bar(34, 34, 200, '#6815c8') + bar(34, 62, 120, '#ece3f6') + [['#1f9d63', 100], ['#e9a23b', 158], ['#d93a5b', 216]].map(([c, y]) => `<circle cx="56" cy="${y + 7}" r="18" fill="${c}"/>` + bar(92, y, 250)).join('') + [70, 110, 90, 135].map((h, i) => rect(46 + i * 80, 368 - h, 50, h, i === 3 ? '#c42ab6' : '#b592ee', 8)).join(''),
  chat: () => panel + rect(30, 36, 250, 80, '#f2e9ff', 22) + bar(54, 58, 190) + bar(54, 84, 130) + rect(90, 140, 260, 126, '#6815c8', 22) + [164, 190, 216].map((y, i) => bar(116, y, [200, 180, 120][i], '#cdb3f5')).join('') + rect(30, 300, 320, 62, '#fff', 31, 'stroke="#d8cbf0" stroke-width="3"') + bar(58, 324, 160, '#ece3f6') + `<circle cx="318" cy="331" r="22" fill="#f02a91"/>` + path('M310 331 h16 m-7 -7 l7 7 l-7 7', '#fff', 5),
  migrate: () => window_(0, 30, 170, 180) + window_(210, 190, 170, 180) + [88, 118, 148].map((y) => bar(24, y, 122)).join('') + [248, 278, 308].map((y) => bar(234, y, 122, '#c42ab6')).join('') + path('M190 80 C300 70 320 110 300 165 m-24 -18 l24 20 l18 -28', '#f8c5e8', 12),
  redirect: () => window_(30, 0, 320, 110) + bar(56, 62, 200, '#d93a5b') + `<text x="190" y="232" text-anchor="middle" font-family="Georgia, serif" font-size="96" font-weight="700" fill="#fff">301</text>` + path('M70 140 v60 m-20 -22 l20 22 l20 -22', '#f8c5e8') + path('M310 250 v30 m-20 -22 l20 22 l20 -22', '#f8c5e8') + window_(30, 296, 320, 104) + bar(56, 356, 240, '#1f9d63'),
  stages: () => panel + ['#8b2be2', '#6815c8', '#c42ab6'].map((c, i) => rect(30 + i * 55, 280 - i * 105, 210, 82, c, 18) + tick(70 + i * 55, 321 - i * 105) + bar(104 + i * 55, 314 - i * 105, 100, '#fff')).join(''),
  chart: () => panel + [110, 160, 135, 215, 270].map((h, i) => rect(40 + i * 64, 360 - h, 44, h, i === 4 ? '#f02a91' : '#8b2be2', 10)).join('') + path('M50 190 L126 140 L190 160 L254 90 L322 50', '#1f9d63', 8),
  people: () => panel + [[90, '#6815c8'], [190, '#c42ab6'], [290, '#8b2be2']].map(([x, c]) => `<circle cx="${x}" cy="130" r="36" fill="${c}"/>` + rect(x - 45, 180, 90, 90, c, 40)).join('') + bar(60, 310, 260) + bar(90, 340, 200, '#ece3f6'),
  search: () => window_(0, 20, 380, 340) + [90, 160, 230].map((y) => bar(30, y, 230, '#6815c8') + bar(30, y + 26, 300, '#ece3f6')).join('') + `<circle cx="282" cy="272" r="62" fill="#fff" stroke="#f02a91" stroke-width="16"/>` + path('M328 318 l44 44', '#f02a91', 22),
};
if (!ART[art]) throw new Error(`Choose an illustration: ${Object.keys(ART).join(', ')}`);

const lines = [''];
for (const word of title.split(/\s+/)) {
  if (lines.at(-1) && (lines.at(-1) + ' ' + word).length > 20) lines.push(word);
  else lines[lines.length - 1] = `${lines.at(-1)} ${word}`.trim();
}
const size = lines.length > 3 ? 46 : 56;
const top = 345 - ((lines.length - 1) * size * 1.2) / 2;
const label = category.toUpperCase();

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2e0a6b"/><stop offset="0.6" stop-color="#6815c8"/><stop offset="1" stop-color="#c42ab6"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1100" cy="70" r="200" fill="#f02a91" opacity="0.28"/>
  <circle cx="80" cy="610" r="170" fill="#a66be8" opacity="0.22"/>
  <rect x="80" y="70" rx="24" width="${label.length * 15 + 56}" height="48" fill="#ffffff"/>
  <text x="108" y="102" font-family="Helvetica, Arial, sans-serif" font-size="21" font-weight="700" fill="#c4136e" letter-spacing="1">${esc(label)}</text>
  ${lines.map((l, i) => `<text x="80" y="${top + i * size * 1.2}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="#ffffff">${esc(l)}</text>`).join('')}
  <g transform="translate(740 130)">${ART[art]()}</g>
  <text x="80" y="570" font-family="Helvetica, Arial, sans-serif" font-size="24" font-weight="700" fill="#f8c5e8">reemaroy.com</text>
</svg>`;

await mkdir('public/assets/blog/img/sized', { recursive: true });
const image = sharp(Buffer.from(svg));
await image.clone().webp({ quality: 88 }).toFile(`public/assets/blog/img/${slug}.webp`);
for (const w of [480, 960]) await image.clone().resize(w).webp({ quality: 84 }).toFile(`public/assets/blog/img/sized/${slug}-${w}.webp`);
console.log(`/assets/blog/img/${slug}.webp`);
