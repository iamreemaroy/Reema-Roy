// Posts to LinkedIn through LinkedIn's official API.
//   node scripts/linkedin-post.mjs                  what became due in the last 24 hours
//   node scripts/linkedin-post.mjs --slug <slug>    one article
//   node scripts/linkedin-post.mjs --service <id>   one services post (must be approved)
//   add --dry-run to print the posts without sending anything
// Needs the LINKEDIN_ACCESS_TOKEN environment variable (a GitHub secret), except for a dry run.
import { readFileSync, readdirSync } from 'node:fs';

const SITE = 'https://www.reemaroy.com';
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] || '' : '');
const dry = args.includes('--dry-run');
const token = process.env.LINKEDIN_ACCESS_TOKEN;

const unquote = (v = '') => {
  v = v.trim();
  if (v.startsWith('"')) return JSON.parse(v);
  return v.startsWith("'") ? v.slice(1, -1).replaceAll("''", "'") : v;
};

function article(slug) {
  const front = readFileSync(`src/content/blog/${slug}.md`, 'utf8').split(/^---$/m)[1];
  // Takes folded (indented continuation) lines into account.
  const get = (key) => unquote((front.match(new RegExp(`^${key}:(.*(?:\\n[ \\t]+.*)*)`, 'm'))?.[1] || '').replace(/\n[ \t]+/g, ' '));
  const title = get('title');
  const description = get('description');
  const link = `${SITE}/blog/${slug}/`;
  return {
    name: `article ${slug}`, date: Date.parse(get('date')), draft: get('draft') === 'true',
    title, description, link, text: `${get('linkedin') || `${title}\n\n${description}`}\n\n${link}`,
  };
}

const services = () => JSON.parse(readFileSync('social/linkedin-services.json', 'utf8')).map((p) => ({
  name: `service post ${p.id}`, id: p.id, date: Date.parse(p.date), draft: p.approved !== true,
  title: p.title, description: p.summary, link: `${SITE}${p.link}`, text: `${p.text}\n\n${SITE}${p.link}`,
}));

const slug = opt('--slug');
const serviceId = opt('--service');
let queue;
if (slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('That is not an article address.');
  queue = [article(slug)];
} else if (serviceId) {
  queue = services().filter((p) => p.id === serviceId);
  if (!queue.length) throw new Error(`No services post called ${serviceId}.`);
} else {
  const slugs = readdirSync('src/content/blog').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  queue = [...slugs.map(article), ...services()].filter((p) => p.date <= Date.now() && Date.now() - p.date < 24 * 3600e3);
}
queue = queue.filter((p) => {
  if (p.draft) console.log(`Skipped ${p.name}: ${p.id ? 'not approved yet' : 'still a draft'}.`);
  else if (!dry && p.date > Date.now()) console.log(`Skipped ${p.name}: its date has not arrived.`);
  else return true;
  return false;
});

if (!queue.length) {
  console.log('Nothing to post.');
} else if (dry) {
  for (const p of queue) console.log(`--- ${p.name} (not sent) ---\n${p.text}\n`);
} else if (!token) {
  console.log('LinkedIn is not connected yet (no LINKEDIN_ACCESS_TOKEN secret). Nothing was posted.');
} else {
  const api = async (url, init = {}) => {
    const res = await fetch(url, { ...init, headers: { Authorization: `Bearer ${token}`, 'X-Restli-Protocol-Version': '2.0.0', ...init.headers } });
    if (res.status === 401) throw new Error('LinkedIn refused the access key. It lasts 60 days: create a new one and update the LINKEDIN_ACCESS_TOKEN secret.');
    if (!res.ok) throw new Error(`LinkedIn error ${res.status}: ${(await res.text()).slice(0, 500)}`);
    return res;
  };
  const me = await (await api('https://api.linkedin.com/v2/userinfo')).json();
  for (const p of queue) {
    let live = false;
    for (let attempt = 0; attempt < 10 && !live; attempt++) {
      if (attempt) await new Promise((done) => setTimeout(done, 15000));
      live = (await fetch(p.link)).ok;
    }
    if (!live) throw new Error(`${p.link} does not load, so ${p.name} was not posted.`);
    await api('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author: `urn:li:person:${me.sub}`,
        lifecycleState: 'PUBLISHED',
        specificContent: {
          'com.linkedin.ugc.ShareContent': {
            shareCommentary: { text: p.text },
            shareMediaCategory: 'ARTICLE',
            media: [{ status: 'READY', originalUrl: p.link, title: { text: p.title }, description: { text: p.description } }],
          },
        },
        visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
      }),
    });
    console.log(`Posted ${p.name} to LinkedIn.`);
  }
}
