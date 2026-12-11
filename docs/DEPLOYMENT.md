# Deployment, environment & rollback

> **Nothing has been deployed, committed or changed on GitHub, Cloudflare or DNS.** Every step below needs your approval.

## Current production setup (inspected 29 Nov 2026)

| Item | Value |
| --- | --- |
| Domain | `www.reemaroy.com` (apex `reemaroy.com` → GitHub Pages IPs 185.199.108–111.153) |
| DNS | Cloudflare (`alfred.ns.cloudflare.com`, `amanda.ns.cloudflare.com`) |
| `www` record | CNAME → `bizznist.github.io` |
| Hosting | GitHub Pages, repository **`iamreemaroy/Reema-Roy`**, branch-based Jekyll build |
| Email (MX) | None configured for the domain. Mail goes to `royreema1997@gmail.com` |

**No DNS changes are needed.** The new site deploys to the same GitHub Pages repository and keeps the same `CNAME` (`public/CNAME`).

## Environment variables

Set these as **repository variables**: GitHub → repo → Settings → Secrets and variables → Actions → **Variables**.

| Name | Required | Purpose |
| --- | --- | --- |
| `PUBLIC_WEB3FORMS_KEY` | **Yes, for the contact form** | Web3Forms access key. Public by design — it can only send to the inbox that created it |
| `PUBLIC_GA_ID` | Optional | Google Analytics 4 ID (old site: `G-5CJWPF4PDJ`). When set, a consent banner appears and GA loads only after acceptance |
| `PUBLIC_FORM_ENDPOINT` | Optional | Override the form endpoint (for example, to switch to Formspree) |

### Getting the Web3Forms key (about 2 minutes)

1. Visit https://web3forms.com and enter **royreema1997@gmail.com** (or whichever inbox should receive enquiries).
2. Copy the access key from the confirmation email.
3. Add it as the `PUBLIC_WEB3FORMS_KEY` variable (see above).
4. For local testing, copy `.env.example` to `.env` and paste the key there.

Until the key is set, the form validates normally. On submit, it says clearly that the message was **not** sent and shows your email address instead.

## Deploying (first time)

1. **Back up first** (see Backup below).
2. In the existing repository `iamreemaroy/Reema-Roy`, create a branch, for example `astro-rebuild`. Replace its contents with this project, which already has a `.gitignore` that excludes `_recovered/`, `node_modules/` and `dist/`.
3. Push the branch and review it.
4. In **Settings → Pages**, change **Source** from "Deploy from a branch" to **"GitHub Actions"**.
5. Merge `astro-rebuild` into `main`. The workflow `.github/workflows/deploy.yml` builds and publishes the site.
6. Check that **Settings → Pages → Custom domain** still shows `www.reemaroy.com`, with **Enforce HTTPS** ticked.
7. Smoke-test the live site:

   | Area | Check |
   | --- | --- |
   | Core pages | All 9 load |
   | Contact | Send one real test message |
   | Downloads | Resume PDF downloads |
   | Old URLs | An old blog URL works, and `/projects/hpbl-news-data-migration` redirects |

## Domain configuration checklist

- [ ] `public/CNAME` contains `www.reemaroy.com` (done)
- [ ] GitHub Pages custom domain = `www.reemaroy.com`, HTTPS enforced
- [ ] Cloudflare `www` CNAME → `bizznist.github.io` (unchanged — **do not edit**)
- [ ] Cloudflare apex A records → 185.199.108.153 / .109 / .110 / .111 (unchanged)
- [ ] Cloudflare SSL mode = **Full** (not Flexible) to avoid redirect loops
- [ ] Optional: in Google Search Console, submit `https://www.reemaroy.com/sitemap-index.xml`

## Backup

Before deploying, keep these:

1. **A tag on the current site:**
   ```bash
   git -C _recovered/original-repo tag pre-astro-2026-11-29
   ```
   Push the tag to GitHub, or simply rely on the full local clone in `_recovered/original-repo/`.
2. **The live snapshot** in `_recovered/live-site-mirror/`.
3. **A zip copy of `_recovered/`** stored outside this folder, for example in iCloud or Google Drive.

## Rollback

If anything goes wrong after deploying:

1. **Fastest:** in Settings → Pages, switch **Source** back to "Deploy from a branch", then select `main` and `/ (root)`. Push the old code back with:
   ```bash
   git revert <merge-commit>
   ```
   Alternatively, push the `pre-astro-2026-11-29` tag's tree to `main`. The old Jekyll site returns within a few minutes.
2. **Content-only mistakes:** every CMS save is a commit. Revert that single commit on GitHub, and the workflow redeploys automatically.

## Hosting compatibility notes

- The output is plain static files in `dist/`, so it also works on Cloudflare Pages, Netlify or any shared host if you ever move. Upload `dist/`.
- `404.html` is served automatically by GitHub Pages for unknown URLs.
- Redirects are HTML meta-refresh pages, because GitHub Pages has no server-side redirect rules.
