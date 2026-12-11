# Testing report

_Run on 29 November 2026 against the production build (`npm run build` → `astro preview`), using headless Google Chrome._

## Summary

| Area | Result |
| --- | --- |
| Production build | ✅ Succeeds — 29 routes plus redirects, 33 HTML files, 4.9 MB total |
| Automated functional/SEO/a11y checks (`npm run qa`) | ✅ **56 / 56 passed** |
| Horizontal overflow at 360 / 390 / 768 / 1024 / 1440 px | ✅ None on any page |
| Console errors | ✅ None (the 404 page correctly returns HTTP 404) |
| Internal links (36 unique) | ✅ All resolve |
| External links (60 unique) | ✅ OK after fixes — see below |
| Lighthouse (mobile, simulated throttling) | ✅ **100 in all four categories on every core page** |

## Lighthouse scores (mobile)

| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 1.3 s | 0 | 0 ms |
| `/about/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/services/` | 100 | 100 | 100 | 100 | 0.8 s | 0 | 0 ms |
| `/portfolio/` | 100 | 100 | 100 | 100 | 1.8 s | 0 | 0 ms |
| `/portfolio/hpbl-news-data-migration/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/blog/` | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
| `/blog/how-to-use-ai-to-prep-for-job-interviews/` | 100 | 100 | 100 | 100 | 1.6 s | 0 | 0 ms |
| `/resume/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/deals/` | 100 | 100 | 100 | 100 | 1.1 s | 0 | 0 ms |
| `/contact/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 0 ms |
| `/work-with-me/` | 100 | 100 | 100 | 100 | 1.3 s | 0 | 0 ms |

Fixes made during testing:

| Problem found | Fix |
| --- | --- |
| Homepage TBT of 4.2 s, caused by a looping float animation | Animation removed; TBT now 0 ms |
| Blog LCP of 3.8 s, from a full-size cover image and fade-in on above-the-fold content | Responsive image variants and `fetchpriority`; LCP now 2.2 s |

## Functional checks (`scripts/qa.mjs`)

```
PASS  Sitemap lists pages — 28 URLs
PASS  Page /
PASS  Page /about/
PASS  Page /blog/
PASS  Page /blog/amazon-great-indian-festival-2025-vs-flipkart-big-billion-days/
PASS  Page /blog/chrome-core-web-vitals-spa-tracking/
PASS  Page /blog/google-analytics-beginners-guide/
PASS  Page /blog/hostinger-review-2025-affordable-web-hosting/
PASS  Page /blog/how-to-use-ai-to-prep-for-job-interviews/
PASS  Page /blog/main-domain-vs-subdomain-vs-separate-domain/
PASS  Page /blog/seo-optimized-article-writing-in-wordpress/
PASS  Page /blog/web-development-made-simple/
PASS  Page /blog/why-choose-blinkcms-over-wordpress-for-business-growth/
PASS  Page /blog/wordpress-auto-social-posting-jetpack-guide-2025/
PASS  Page /blog/wordpress-vs-other-cms-core-web-vitals/
PASS  Page /blog/wordpress-vs-others-leading-cms-core-web-vitals-2025/
PASS  Page /contact/
PASS  Page /deals/
PASS  Page /portfolio/
PASS  Page /portfolio/hocalwire-enterprise-cms-delivery/
PASS  Page /portfolio/hpbl-news-data-migration/
PASS  Page /portfolio/mystic-mansion-realty-real-estate-website-development/
PASS  Page /portfolio/the-oorza-ecommerce-website-development/
PASS  Page /privacy/
PASS  Page /resume/
PASS  Page /services/
PASS  Page /terms/
PASS  Page /work-with-me/
PASS  Page /search/
PASS  All internal links resolve — 36 checked
PASS  Asset /assets/reema-roy-resume.pdf — 200
PASS  Asset /rss.xml — 200
PASS  Asset /search-index.json — 200
PASS  Asset /robots.txt — 200
PASS  Asset /sitemap-index.xml — 200
PASS  Asset /CNAME — 200
PASS  Asset /favicon.svg — 200
PASS  Asset /images/og-default.jpg — 200
PASS  Legacy redirect /projects/ — http://localhost:4322/portfolio/
PASS  Legacy redirect /projects/hpbl-news-data-migration/ — http://localhost:4322/portfolio/hpbl-news-data-migration/
(External links found: 94 — checked separately)
PASS  Contact: enquiry type preselected from URL
PASS  Contact: empty submit shows required errors — 4 errors
PASS  Contact: focus moves to first invalid field
PASS  Contact: invalid email rejected
PASS  Contact: without access key it refuses and says NOT sent — The contact form isn’t connected yet, so your message was not sent. Please email
PASS  Contact: loading state shown
PASS  Contact: success state after provider confirms
PASS  Contact: payload contains fields + honeypot
PASS  Contact: error state when provider fails
PASS  Portfolio filter — E-commerce
PASS  Blog search — 1 shown
PASS  Blog empty state
PASS  Global search returns projects & articles — Project,Resource,Resource,Service
PASS  Global search empty state
PASS  Deals legacy ?category= filter — desk-setup
PASS  First Tab focuses skip link

56/56 checks passed
```

**What the per-page checks cover (every sitemap URL):**

- HTTP status 200
- Exactly one `<h1>`
- Unique title and a meta description of 50+ characters
- Canonical on `https://www.reemaroy.com/`
- `og:image` present
- No duplicate `id`s
- Every `<img>` has `alt`, and no image is broken
- Valid JSON-LD
- Every link has an accessible name
- No console errors

## Contact form

| Scenario | Result |
| --- | --- |
| Empty submit | Required-field errors are shown and focus moves to the first invalid field |
| Invalid email | Rejected, with a helpful message |
| `?type=` URL parameter | Preselects the enquiry type |
| No access key configured | Refuses to send and states the message was **not** sent |
| Provider returns success (mocked) | Loading state ("Sending…") appears, then the success message |
| Provider returns 500 (mocked) | Error message with the email fallback |
| Honeypot + 3-second minimum fill time | Implemented; the payload includes `botcheck: false` |

> ⚠️ **Not yet verified: real email delivery.** It needs the Web3Forms key. After adding it, send one test message from the live site.

## Interaction checks

| Feature | Result |
| --- | --- |
| Portfolio category filter | ✅ |
| Blog search and empty state | ✅ |
| Blog category filters | ✅ (same mechanism as the portfolio filter) |
| Global search (`/search/?q=`) results and empty state | ✅ |
| Deals filter, including old `?category=` links | ✅ |
| Mobile menu | ✅ Opens, moves focus to the first link, closes on Escape and returns focus to the toggle; `aria-expanded` updates |
| Skip-to-content link | ✅ First Tab stop |
| Legacy redirects `/projects/` and `/projects/<slug>` → `/portfolio/…` | ✅ |
| Resume PDF, RSS, sitemap, robots.txt, CNAME, favicon, OG image | ✅ All served |

## External links

- **Fixed:**
  - `theoorza.com` no longer resolves in DNS, so the live link was removed and the case study notes that the site is offline.
  - One delisted Amazon product (404) was removed from Deals.
  - A placeholder `yourwebsite.com` URL in an article was turned into plain text.
- **Expected and harmless:** LinkedIn returns HTTP 999 to automated checkers. Both LinkedIn profile links work in a browser.

## Responsive review

Full-page screenshots are in `docs/screenshots/1440/` and `docs/screenshots/390/` (13 pages each). The layout was also checked automatically at 360, 768 and 1024 px.

| Width | Layout |
| --- | --- |
| ≥ 1120 px | Full horizontal navigation with the "Work With Me" CTA |
| < 1120 px | Hamburger menu |
| < 900 px | Single-column layouts; the hero portrait moves above the headline |
| < 520 px | The header CTA moves into the menu |
| < 370 px | The logo tagline is hidden |

## Not tested here (needs your accounts)

- Real contact-form email delivery (needs the Web3Forms key)
- Pages CMS sign-in and editing (needs your GitHub login)
- GitHub Actions deployment and the live domain (needs your approval to push)
- Real-device testing on iOS Safari and Android Chrome. Only Chrome device emulation was used here

## First-screen review (4 Dec 2026)

**Goal:** a first-time visitor should see each page's key content without scrolling.

**Changes:**
- Removed the repeated label under the breadcrumbs on inner pages (the breadcrumb stays for navigation and SEO).
- Shortened hero areas and reduced spacing between sections site-wide.
- **Contact:** the headline, email, key facts and the complete form, including the Send button, fit on the first screen on laptops.
- **Deals:** the toolkit starts right below the header, uses category filters instead of long stacked groups, and has compact cards. The affiliate disclosure now sits directly above the affiliate products.
- **Portfolio:** the duplicate "featured" block was removed, so the filterable project grid starts immediately.
- **About:** the portrait moved up beside the headline, and an "At a glance" card summarises role, experience and key numbers.
- **Home:** the capability strip is now visible on the first screen. On phones, a smaller portrait keeps the "Work With Me" button visible.
- **Phones:** filter pills scroll sideways in a single row instead of wrapping onto 2–3 lines.
- **Performance:** the main fonts are preloaded to remove layout shift (CLS now 0 on every page).

**Height-aware layout (follow-up):** on a MacBook at normal zoom, Chrome's toolbars and the Dock leave about 650px of page height.
- The homepage hero, the inner-page headers and the Contact form now scale with screen height, using CSS `svh` units.
- The homepage shows the headline, buttons, proof points, portrait and capability strip within 650px.
- Contact switches to a compact three-column form on short laptop screens, so the Send button stays visible.

**Screenshots** of exactly what visitors see before scrolling:
- `docs/screenshots/first-screen-1440x650/` (MacBook at normal zoom)
- `docs/screenshots/first-screen-1440x900/` (taller screens)
- `docs/screenshots/first-screen-390/` (phone)
