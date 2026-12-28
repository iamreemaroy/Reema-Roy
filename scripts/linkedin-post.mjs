// Posts to LinkedIn through LinkedIn's official API.
//   node scripts/linkedin-post.mjs                  what became due in the last 24 hours
//   add --only articles|services to limit that (each article posts at its own slot; add --at HH:MM, UTC, for one slot; services at 6 PM IST)
//   node scripts/linkedin-post.mjs --slug <slug>    one article
//   node scripts/linkedin-post.mjs --service <id>   one services post (must be approved)
//   add --dry-run to print the posts without sending anything
// Needs the LINKEDIN_ACCESS_TOKEN environment variable (a GitHub secret), except for a dry run.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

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
  // Changes made with the admin's LinkedIn buttons.
  const own = (existsSync('social/linkedin-articles.json') ? JSON.parse(readFileSync('social/linkedin-articles.json', 'utf8')) : {})[slug] ?? {};
  return {
    name: `article ${slug}`, date: Date.parse(get('date')), draft: get('draft') === 'true' || own.skip === true,
    title, description, link, image: get('image'), text: `${own.text || get('linkedin') || `${title}\n\n${description}`}\n\n${link}`,
  };
}

const services = () => JSON.parse(readFileSync('social/linkedin-services.json', 'utf8')).map((p) => ({
  name: `service post ${p.id}`, id: p.id, date: Date.parse(p.date), draft: p.approved !== true || p.deleted === true,
  title: p.title, description: p.summary, image: '/images/og-default.jpg', link: `${SITE}${p.link}`, text: `${p.text}\n\n${SITE}${p.link}`,
}));

const slug = opt('--slug');
const serviceId = opt('--service');
// LinkedIn takes JPG, PNG or GIF, so the site's WebP covers are converted before upload.
async function jpeg(image) {
  const file = `public${image}`;
  if (!image?.startsWith('/') || image.includes('..') || !existsSync(file)) return null;
  const { default: sharp } = await import('sharp');
  return sharp(file).resize({ width: 1200, withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 88 }).toBuffer();
}
// LinkedIn's post format treats these characters as markup unless escaped. #hashtags are left alone.
const plain = (text) => text.replace(/[\\|{}@\[\]()<>*_~]|#(?!\w)/g, '\\$&');
// Monthly API versions work for a year, so use the one from two months ago.
const apiVersion = () => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - 2); return d.toISOString().slice(0, 7).replace('-', ''); };

let queue;
if (slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('That is not an article address.');
  queue = [article(slug)];
} else if (serviceId) {
  queue = services().filter((p) => p.id === serviceId);
  if (!queue.length) throw new Error(`No services post called ${serviceId}.`);
} else {
  const slugs = readdirSync('src/content/blog').filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  const only = opt('--only');
  queue = [...(only === 'services' ? [] : slugs.map(article)), ...(only === 'articles' ? [] : services())].filter((p) => p.date <= Date.now() && Date.now() - p.date < 24 * 3600e3);
  // Five articles a day, one per publishing slot: each slot's run (--at HH:MM, UTC) posts only the article dated at that slot.
  const at = opt('--at');
  if (only === 'articles' && at) queue = queue.filter((p) => new Date(p.date).toISOString().slice(11, 16) === at);
}
queue = queue.filter((p) => {
  if (p.draft) console.log(`Skipped ${p.name}: ${p.id ? 'not approved yet' : 'a draft, or deleted in the admin'}.`);
  else if (!dry && p.date > Date.now()) console.log(`Skipped ${p.name}: its date has not arrived.`);
  else return true;
  return false;
});

if (!queue.length) {
  console.log('Nothing to post.');
} else if (dry) {
  for (const p of queue) {
    const picture = await jpeg(p.image);
    console.log(`--- ${p.name} (not sent) ---\n${p.text}\n[picture: ${picture ? `${p.image} (${Math.round(picture.length / 1024)} KB as JPG)` : 'none'}]\n`);
  }
} else if (!token) {
  console.log('LinkedIn is not connected yet (no LINKEDIN_ACCESS_TOKEN secret). Nothing was posted.');
} else {
  const api = async (url, init = {}) => {
    const res = await fetch(url, { ...init, headers: { Authorization: `Bearer ${token}`, 'X-Restli-Protocol-Version': '2.0.0', ...init.headers } });
    if (res.status === 401) throw new Error('LinkedIn refused the access key. It lasts 60 days: create a new one and update the LINKEDIN_ACCESS_TOKEN secret.');
    if (!res.ok) throw new Error(`LinkedIn error ${res.status}: ${(await res.text()).slice(0, 500)}`);
    return res;
  };
  const json = (body, headers = {}) => ({ method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

  async function postWithPicture(author, p) {
    const picture = await jpeg(p.image);
    if (!picture) throw new Error('no cover file');
    const versioned = { 'Linkedin-Version': apiVersion() };
    const { value } = await (await api('https://api.linkedin.com/rest/images?action=initializeUpload', json({ initializeUploadRequest: { owner: author } }, versioned))).json();
    await api(value.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: picture });
    await new Promise((done) => setTimeout(done, 5000)); // give LinkedIn a moment to process it
    await api('https://api.linkedin.com/rest/posts', json({
      author,
      commentary: plain(p.text),
      visibility: 'PUBLIC',
      distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
      content: { article: { source: p.link, thumbnail: value.image, title: p.title, description: p.description } },
      lifecycleState: 'PUBLISHED',
      isReshareDisabledByAuthor: false,
    }, versioned));
  }

  async function postLinkOnly(author, p) {
    await api('https://api.linkedin.com/v2/ugcPosts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        author,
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
  }

  const me = await (await api('https://api.linkedin.com/v2/userinfo')).json();
  for (const p of queue) {
    let live = false;
    for (let attempt = 0; attempt < 10 && !live; attempt++) {
      if (attempt) await new Promise((done) => setTimeout(done, 15000));
      live = (await fetch(p.link)).ok;
    }
    if (!live) throw new Error(`${p.link} does not load, so ${p.name} was not posted.`);
    const author = `urn:li:person:${me.sub}`;
    try {
      await postWithPicture(author, p);
    } catch (error) {
      // A post without a picture is better than a missed morning.
      console.log(`Could not attach the picture (${error.message}). Posting with the link only.`);
      await postLinkOnly(author, p);
    }
    console.log(`Posted ${p.name} to LinkedIn.`);
  }
}
