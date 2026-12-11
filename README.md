# ReemaRoy.com — website source

Personal brand, portfolio, services and content website for **Reema Roy — Technology & Digital Solutions**.
Built with [Astro](https://astro.build) as a fast static site, hosted free on GitHub Pages, with content editable through [Pages CMS](https://pagescms.org).

## Quick start

```bash
npm install
```

```bash
npm run dev
```

Opens the site at http://localhost:4321 with live reload.

```bash
npm run build
```

Produces the production site in `dist/`.

```bash
npm run preview
```

Serves the built `dist/` at http://localhost:4321 (QA scripts expect port 4322: `npm run preview -- --port 4322`).

Requires Node.js 22.23 or newer.

## Where things live

| What | Where |
| --- | --- |
| Pages (routes) | `src/pages/` |
| Shared layout, header, footer, SEO | `src/layouts/BaseLayout.astro`, `src/components/` |
| Design tokens & global styles | `src/styles/global.css` (see `docs/DESIGN-SYSTEM.md`) |
| Blog articles (Markdown) | `src/content/blog/` |
| Portfolio case studies (Markdown) | `src/content/projects/` |
| Testimonials, toolkit, deals | `src/content/*.json` |
| Site settings, services, resume | `src/data/*.json` |
| Images & downloadable files | `public/` |
| CMS configuration | `.pages.yml` |
| Deployment workflow | `.github/workflows/deploy.yml` |

## Documentation

- [docs/DISCOVERY.md](docs/DISCOVERY.md) — what was recovered from the old site and what is still open
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — technical decisions and structure
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — colours, type, spacing, components
- [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) — how to add articles, projects and more (CMS)
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — deploy, environment variables, domain, backup and rollback
- [docs/TESTING-REPORT.md](docs/TESTING-REPORT.md) — QA results, Lighthouse scores, screenshots

## Quality scripts

| Command | What it does |
| --- | --- |
| `npm run qa` | 56 automated checks against a running preview (links, SEO tags, form states, filters, search, accessibility basics) |
| `npm run check:external` | Checks every external link in the build |
| `npm run images` | Regenerates optimised images from the recovered originals |
