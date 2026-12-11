# ReemaRoy.com — project notes for Claude

Personal brand site for **Reema Roy — Technology & Digital Solutions**. Astro 7 static site, hosted on GitHub Pages (repo `iamreemaroy/Reema-Roy`, Cloudflare DNS). **LIVE since 12 Dec 2026** at https://www.reemaroy.com (GitHub Pages via Actions, branch `main`; old site tagged `pre-astro-2026-11-29`). Never commit, push, deploy or touch DNS without Reema's explicit OK; every push to `main` redeploys. `gh` is installed and signed in as iamreemaroy. Resume PDF buttons are hidden (`showResumePdf: false` in `src/data/site.json`) until Reema sends the corrected PDF.

## Working style (keep credit use low)
- Reema is not a developer: explain in plain language, keep replies short.
- Make the requested change, then do a **quick check only**: `npm run build` + look at the changed page. Run full QA/Lighthouse only when she says "full QA" or before launch.
- Don't take full-page screenshots unless needed; prefer reading text/HTML.
- Preview: `npm run preview -- --port 4322` → http://localhost:4322 (launch config `astro-preview` in `.claude/launch.json`).

## Content rules (important)
- **Never invent** facts: years, clients, numbers, results, testimonials, certifications.
- Source of truth for career facts: `src/data/resume.json` (from her Dec 2026 resume + LinkedIn export).
  - **8+ years** professional experience (Feb 2018 → now), **6+** in technology & delivery. Never "9+".
  - Current role: Specialist, Technical Project Manager at **MSD** (ServiceNow ODM), since Jul 2026.
  - Hocalwire: Apr 2020 – **May 2025** (confirmed by Reema).
  - Key numbers: 150+ initiatives, 70+ enterprise CMS implementations (GNI), 30+ person teams, 1.5-year-delayed initiative recovered in 45 days.
- LinkedIn: `linkedin.com/in/reemaroyofficial`. YouTube: `@reemaroyofficial`. Email: royreema1997@gmail.com. Phone intentionally not shown.
- Testimonials are verbatim; "BizzNist" was replaced with "Reema Roy" at her request. Don't change the Amazon affiliate tag `bizznist-21` in deal links.
- Voice: warm, confident, specific, plain English; first person.

## Design rules
- Tokens in `src/styles/global.css` (violet/magenta palette, Fraunces serif headings, Plus Jakarta Sans body). Use tokens, not hard-coded values. Details: `docs/DESIGN-SYSTEM.md`.
- **First screen matters:** key content must be visible without scrolling at **1440×650** (her MacBook at normal zoom) and **390×844** (phone). Heroes use `svh`-based sizing.
- Inner pages: breadcrumb only — no repeated eyebrow label in the hero.
- Must stay free of horizontal overflow at 360/390/768/1024/1440.

## Where things are
- Pages: `src/pages/` · Components: `src/components/` · Layout/SEO: `src/layouts/BaseLayout.astro`
- Content: `src/content/` (blog, projects, testimonials, resources, deals) · Data: `src/data/` (site, services, resume)
- Resume PDF: `public/assets/reema-roy-resume.pdf` (same URL always)
- CMS config: `.pages.yml` (Pages CMS, untested until Reema logs in)
- Docs: `docs/` (DISCOVERY, ARCHITECTURE, DEPLOYMENT, TESTING-REPORT, CONTENT-GUIDE)
- Old site backup: `_recovered/` (not deployed, not committed — don't delete)

## Scripts
- `npm run build` — production build to `dist/`
- `npm run qa` — 56 automated checks (needs preview on :4322)
- `node scripts/fold.mjs http://localhost:4322 <outDir> 1440 650 /page/` — first-screen screenshot
- `node scripts/find-overflow.mjs <url> <width>` — find elements causing horizontal scroll

## Open items (waiting on Reema)
- Web3Forms key → `PUBLIC_WEB3FORMS_KEY` (contact form won't send without it)
- Resume PDF still says "9+ years" and old LinkedIn URL; LinkedIn still shows Hocalwire ending Oct 2024
- Approval to deploy (see `docs/DEPLOYMENT.md`)

## Consistency rules (set 6 Dec 2026)
- One look everywhere: serif headings with a **gradient italic word** (`.hl` / `.hl-grad`), **gradient icon badges** (`.icon-badge`), white rounded cards with soft shadow, equal-height card grids, left-aligned section heads, **no eyebrow labels** (hidden globally).
- Phones: 44px tap targets, no sideways scroll. Check with `node scripts/mobile-audit.mjs http://localhost:4322 390`.

## ALL PAGES LOCKED (set 12 Dec 2026) — make NO changes until Reema specifically says so
Every page and shared file is finished and approved (Home, About, Services, Portfolio, Blog, Resume, Work With Me, Contact, Search, legal pages, header/footer, styles, content, data). Do not edit, restyle, fix, "improve", rebuild or deploy anything unless Reema explicitly asks for that specific change. If she asks a question, answer only; don't change files. Read-only checks (build, `npm run qa`) are fine. Deals pages stay hidden in `src/pages/_deals/`.

## Deals section — HIDDEN (12 Dec 2026)
The Deals pages (hub, My toolkit, Curated finds) are kept in `src/pages/_deals/` (the underscore stops Astro building them) and removed from the menu, footer, search and sitemap. To bring them back: move the folder to `src/pages/deals/`, restore the "Deals" link in `Header.astro` and the footer, re-add resources to `search-index.json.ts` and update the Terms/Privacy wording. Data stays in `resources.json` (optional `affiliateUrl` per tool — Reema supplies real links) and `deals.json`.
