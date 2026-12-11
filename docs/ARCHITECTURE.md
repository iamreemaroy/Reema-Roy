# Architecture

## Decisions in plain language

| Decision | Why |
| --- | --- |
| **Astro static site** | Every page is plain HTML built ahead of time, so it is fast, secure (no server to hack) and free to host. Astro lets us build reusable components and pull content from Markdown files. |
| **GitHub Pages hosting** (unchanged) | The domain already points there through Cloudflare. It costs nothing and keeps the existing setup. |
| **GitHub Actions build** | Each content change triggers an automatic build and deploy. A weekly scheduled build refreshes the YouTube section. |
| **Pages CMS** for editing | A free, browser-based editor that works on top of the GitHub repo. No admin panel is exposed on the public site, so there's no login page to attack. |
| **Web3Forms** for the contact form | Free (250 messages/month) and works on static hosting. It includes server-side validation and spam filtering. The form refuses to show "sent" unless the provider confirms delivery. |
| **Self-hosted fonts** (Fraunces + Plus Jakarta Sans) | No requests to Google Fonts, which is better for privacy and speed. |
| **Client-side search** | A JSON index generated at build time (`/search-index.json`, ~10 KB). No third-party search service. |
| **No UI framework** | Pages ship almost no JavaScript (small inline scripts for the menu, filters, search and form). |

## Structure

```
src/
  content.config.ts      Content schemas (validated at build time)
  content/
    blog/*.md            Articles (filename = URL slug)
    projects/*.md        Case studies
    testimonials.json    Verbatim recommendations
    resources.json       Toolkit on the Deals page (no affiliate links)
    deals.json           Curated affiliate products
  data/
    site.json            Contact details, social links, homepage stats
    services.json        Four service categories
    resume.json          Resume content (keep in sync with the PDF)
  layouts/
    BaseLayout.astro     <head>, SEO, JSON-LD, header, footer, consent
    LegalLayout.astro    Privacy / Terms
  components/            Header, Footer, Logo, Icon, cards, CTA, YouTube, ContactForm…
  lib/                   Helpers (dates, reading time, YouTube feed)
  pages/                 One file per route
  styles/global.css      Design tokens and shared styles
public/                  Images, resume PDF, favicon, CNAME, robots.txt
scripts/                 Image optimisation, screenshots, QA, link checks
_recovered/              Local backup of the old site (not deployed, not committed)
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about/` | About |
| `/services/` | Services (anchors: `#digital-strategy`, `#website-platforms`, `#project-delivery`, `#ai-automation`) |
| `/portfolio/`, `/portfolio/<slug>/` | Portfolio and case studies |
| `/blog/`, `/blog/<slug>/` | Blog and articles (slugs unchanged from the old site) |
| `/resume/` | Resume (+ `/assets/reema-roy-resume.pdf`) |
| `/deals/` | Deals & resources (supports the old `?category=` links) |
| `/contact/` | Contact (`?type=` preselects the enquiry type) |
| `/work-with-me/` | Collaboration landing page |
| `/search/` | Global search (`?q=`) — `noindex` |
| `/privacy/`, `/terms/` | Legal |
| `404.html` | Custom not-found page |
| `/rss.xml`, `/sitemap-index.xml`, `/search-index.json` | Feeds and indexes |

**Legacy redirects:** `/projects` and the three `/projects/<slug>` URLs from the old site redirect to `/portfolio/…`.

## SEO

- Every page has a unique title, a meta description, a canonical URL, Open Graph and Twitter tags, and a 1200×630 share image.
- **JSON-LD structured data:**

  | Applies to | Schema types |
  | --- | --- |
  | Every page | `Person`, `WebSite` |
  | Inner pages | `BreadcrumbList` |
  | Articles | `BlogPosting` |
  | Work With Me | `FAQPage` |
  | Services | `ItemList` of `Service` |
  | Case studies | `CreativeWork` |
  | Contact | `ContactPage` |

  No ratings, reviews or unverified business claims are included.
- Indexing files: `sitemap-index.xml` (excludes search, 404 and redirect pages) and `robots.txt`.

## Security

- **No secrets in source.** The only keys are public-by-design environment variables. See `.env.example`.
- **Safe rendering.** Content is rendered by Astro with HTML escaping, and the search UI escapes results before inserting them.
- **Spam protection.** The contact form uses a honeypot field, a minimum fill time, client-side validation, and server-side validation by Web3Forms.
- **Hardened external links.** They use `rel="noopener noreferrer"`, and affiliate links also carry `rel="sponsored"`.
- **No public admin area.** CMS access requires GitHub login with write access to the repo.
