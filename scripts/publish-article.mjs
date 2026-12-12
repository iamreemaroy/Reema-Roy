// Checks one new article, then schedules it on the live site:
//   node scripts/publish-article.mjs <slug> [--check] [--update]
// --update replaces an article that is already on the website (only when the owner asks).
// Only that article and its cover are committed, on top of the latest main branch.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';

const [slug, ...flags] = process.argv.slice(2);
const check = flags.includes('--check');
const update = flags.includes('--update');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '')) throw new Error('Give the article slug.');
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });

const file = `src/content/blog/${slug}.md`;
const cover = `public/assets/blog/img/${slug}.webp`;
const files = [file, cover, ...[480, 960].map((w) => `public/assets/blog/img/sized/${slug}-${w}.webp`)];
const text = readFileSync(file, 'utf8');
const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
const d = parseYaml(m[1]);
const body = m[2];
const prose = body.replace(/```[\s\S]*?```/g, '');
const words = body.split(/\s+/).filter(Boolean).length;
const days = (Date.parse(d.date) - Date.now()) / 86400000;

const problems = [
  d.slug !== slug && 'slug in the header differs from the file name',
  (!d.title || d.title.length > 110) && 'title missing or over 110 characters',
  (!d.seoTitle || d.seoTitle.length > 47) && 'seoTitle missing or over 47 characters',
  (!d.description || d.description.length < 120 || d.description.length > 160) && `description must be 120-160 characters (${d.description?.length})`,
  d.draft === true && 'article is still a draft',
  !update && !(days > 0 && days <= 14) && 'date must be in the future, within 14 days',
  (words < 750 || words > 2000) && `length must be 750-2000 words (${words})`,
  (d.image !== cover.slice('public'.length) || !d.imageAlt) && 'cover image path or description missing',
  files.some((f) => !existsSync(f)) && 'cover files missing: run scripts/make-cover.mjs',
  /\bReema\b/i.test([d.title, d.seoTitle, d.description, d.imageAlt, d.linkedin, body].join(' ')) && "uses the owner's name",
  /\b(MSD|Merck)\b/.test(text) && 'mentions the employer',
  /\b(I|I'm|I've|I'd|my|My)\b|I’(m|ve|d)\b/.test(prose) && 'claims personal experience (first person)',
  /<\/?[a-zA-Z]/.test(prose.replace(/`[^`\n]*`/g, '')) && 'contains raw HTML',
  /\]\(http:\/\//.test(body) && 'has a non-https link',
  /tag=|utm_|affiliate/i.test(body) && 'has tracking or affiliate links',
  /\b(TODO|TBD|lorem ipsum)\b/i.test(body) && 'has unfinished text',
].filter(Boolean);

for (const [, url] of body.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)) {
  const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) }).catch(() => null);
  if (!res || res.status === 404 || res.status === 410) problems.push(`broken link: ${url}`);
}

run('git', ['fetch', '-q', 'origin', 'main']);
if (!update && run('git', ['ls-tree', '--name-only', 'origin/main', file]).trim()) problems.push('an article with this address is already on the website');
if (problems.length) {
  console.error('NOT PUBLISHED:\n- ' + problems.join('\n- '));
  process.exit(1);
}

const dir = join(mkdtempSync(join(tmpdir(), 'rr-publish-')), 'site');
run('git', ['worktree', 'add', '-q', '--detach', dir, 'origin/main']);
try {
  for (const f of files) cpSync(f, join(dir, f));
  symlinkSync(join(process.cwd(), 'node_modules'), join(dir, 'node_modules'));
  run('npm', ['run', 'build'], dir);
  if (check) console.log('All checks passed (nothing published).');
  else {
    run('git', ['add', ...files], dir);
    run('git', ['commit', '-q', '-m', `Blog: ${update ? 'update' : 'schedule'} "${d.title}" for ${new Date(d.date).toISOString().slice(0, 10)}\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`], dir);
    run('git', ['push', '-q', 'origin', 'HEAD:main'], dir);
    console.log(`SCHEDULED: ${d.title} — goes live at the 09:00 IST rebuild on or after ${new Date(d.date).toISOString()}`);
  }
} finally {
  run('git', ['worktree', 'remove', '--force', dir]);
}

// Bring this folder up to date when it can be done without touching anything else.
if (!check) {
  try {
    for (const f of files) rmSync(f);
    run('git', ['merge', '-q', '--ff-only', 'origin/main']);
  } catch {
    run('git', ['checkout', 'origin/main', '--', ...files]);
    console.log('Note: this folder was not fast-forwarded to main.');
  }
}
