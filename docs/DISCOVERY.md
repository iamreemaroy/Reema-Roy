# Discovery & recovery report

_Date: 29 November 2026_

## What was found

- The local project folder was **empty**.
- The live site at https://www.reemaroy.com was **still online**: GitHub Pages behind Cloudflare DNS. The `CNAME` pointed to `bizznist.github.io`.
- The original source code is still on GitHub in the **public repository `iamreemaroy/Reema-Roy`** (853 commits; Jekyll and hand-written HTML). The code was never actually lost.

Two backups were made locally. Both are excluded from Git and deployment:

| Folder | Contents |
| --- | --- |
| `_recovered/original-repo/` | Full clone of `iamreemaroy/Reema-Roy`, including history |
| `_recovered/live-site-mirror/` | Snapshot of the live site's pages, images, PDF and `deals.json` as served on 29 Nov 2026 |

## What was recovered and reused

| Content | Source | Used in |
| --- | --- | --- |
| Professional portrait (1254×1254) | `assets/img/profile/profile-2.webp` | Hero, About, Resume, Work With Me, author boxes, OG image |
| Resume (PDF + full text) | `assets/reema-roy-resume.pdf`, `resume.html` | Resume page, About timeline, stats |
| 12 blog articles (Markdown) | `blog/_posts/` | Blog — **same URLs as before** (`/blog/<slug>/`) |
| 12 blog cover images | `assets/blog/img/` | Same paths as before, plus responsive variants |
| 3 case studies + screenshots | `projects/*.html`, `assets/img/projects/` | Portfolio |
| 5 testimonials (verbatim) | Homepage | Home, Portfolio, Work With Me |
| 30 curated deals (affiliate) | `data/deals.json` | Deals page (1 delisted Amazon product removed) |
| Services copy | `services.html` | Services problem statements and "ideal for" lists |
| Social links, email, location | Site header and footer | Site settings |

## Rebuilt from scratch

The site was rebuilt with a new design system, all nine core pages, a CMS, global search, SEO, accessibility, a working contact form and a deployment pipeline. The old Bootstrap template was not reused.

## Issues found on the old site (fixed in the rebuild)

1. **The old contact form could not have worked.** It posted to `forms/contact.php`, and GitHub Pages cannot run PHP. Messages sent through it were very likely never delivered.
2. The old `/cms/` page was publicly accessible. It used GitHub login and exposed no secrets, but it is no longer needed.
3. Inconsistent experience claims: the old About page said "7+ years" in one place and "6+ years" in another. The rebuild uses **6+**, matching the resume.
4. YouTube link: the old site linked to `@iamreemaroy`, which now returns 404. The rebuild uses `@reemaroyofficial` (channel ID `UCIUIOY0BiVPAYTPDKCMJOLg`).
5. Two old case-study pages contained "Lorem ipsum" placeholder text. It was removed.

## Open items needing Reema's input

| # | Item | Why it matters |
| --- | --- | --- |
| 1 | **Web3Forms access key** | The contact form is built and tested but needs a free key to deliver email. See `DEPLOYMENT.md` |
| 2 | **BizzNist → Reema Roy** | Done: at your request, "BizzNist" was replaced with "Reema Roy" in the three client testimonials and the Amazon article. The Amazon affiliate tag `bizznist-21` in product links was left unchanged so commissions keep working |
| 3 | **Approved visual reference image** | The brief mentions an attached reference, but none was attached. The design follows the written direction (violet, magenta, serif display, layered gradients, arched portrait). Share the image if you'd like a closer match |
| 4 | **The Oorza** | `theoorza.com` no longer resolves in DNS. The case study now says the store is offline |
| 5 | **Thinkersklub** | No information found anywhere, so it was not added |
| 6 | **About-page story** | Written from resume facts. Please review the wording, since personal stories must not be invented |
| 7 | **Phone number** | The old site published +91 9210481163. The new site shows email only (privacy by default). Add it to `src/data/site.json` if wanted |
| 8 | **Google Analytics** | The old site used `G-5CJWPF4PDJ`. GA is now off by default and loads only after consent. Set `PUBLIC_GA_ID` to re-enable it |
| 9 | **YouTube videos** | The channel has no public videos yet. The section shows a "coming soon" card and fills in automatically after the weekly rebuild |
| 10 | **Legal pages** | Privacy and Terms are drafts written to match how the site works. A professional review is recommended |

## Update — resume refresh (29 Nov 2026)

- The site's resume, bio and stats were updated from `Reema_Roy_Technical_Program_Manager_Resume.docx.pdf`. That PDF replaces `public/assets/reema-roy-resume.pdf`, so the download link stays the same; the previous PDF is saved at `_recovered/reema-roy-resume-previous.pdf`.
- LinkedIn links now point to `linkedin.com/in/reemaroyofficial`. LinkedIn blocks automated reading, so profile content was **not** imported. Paste any LinkedIn "About" text you want used.
- **Mismatch to fix in the PDF itself:** the resume header still says `linkedin.com/in/iamreemaroy`.
- The two older certificates with credential links (Career Essentials in Project Management; Managing Projects with Microsoft 365) are no longer on the Resume page, because the new PDF doesn't list them. They still appear under Learning on the Deals page.

## Update — experience correction (4 Dec 2026)

- From the dates in the LinkedIn export (`Profile.pdf`), total professional experience is about 8 years 2 months (Feb 2018 – Dec 2026, excluding gaps). The site now says **8+ years** everywhere. "6+ years in technology & delivery" was confirmed and kept.
- Still saying 9+ (Reema to update): the resume PDF summary and the LinkedIn "About" summary.
- Hocalwire end date confirmed by Reema as **May 2025** (the resume is correct). Her LinkedIn profile still shows Oct 2024 and should be updated.
