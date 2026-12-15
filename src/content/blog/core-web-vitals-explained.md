---
slug: core-web-vitals-explained
title: "Core Web Vitals Explained in Plain English"
seoTitle: "Core Web Vitals Explained in Plain English"
description: "What LCP, INP and CLS mean, the scores Google calls good, how to check your own pages and which fixes to try first. A guide for website owners."
date: 2026-12-22T02:30:00.000Z
author: Reema Roy
category: Website Development
tags:
  - Core Web Vitals
  - SEO
  - Page Speed
  - Website Performance
  - LCP
  - INP
  - CLS
image: /assets/blog/img/core-web-vitals-explained.webp
imageAlt: "Illustrated cover: Core Web Vitals Explained in Plain English"
linkedin: "A page can feel slow or jumpy long before anyone reports it. Here is a plain-English guide to the three Core Web Vitals and what to fix first:"
---

Core Web Vitals are three measurements of how a web page feels to real visitors. They ask three simple questions. Does the main content show up quickly? Does the page respond when someone taps or clicks? Does it stay still while someone is reading it?

This guide explains each measurement, the scores to aim for, where to find your own numbers and what to fix first. No coding knowledge is needed to follow it.

## The three Core Web Vitals at a glance

| Metric | What it checks | Good | Needs improvement | Poor |
|---|---|---|---|---|
| LCP (Largest Contentful Paint) | Loading | 2.5 seconds or less | Over 2.5, up to 4 seconds | Over 4 seconds |
| INP (Interaction to Next Paint) | Responsiveness | 200 milliseconds or less | Over 200, up to 500 milliseconds | Over 500 milliseconds |
| CLS (Cumulative Layout Shift) | Visual stability | 0.1 or less | Over 0.1, up to 0.25 | Over 0.25 |

**LCP** is the time it takes for the largest image or block of text on the first screen to appear. On many pages that is a banner image or the main headline.

**INP** looks at how long the page takes to show a visual response after a click, tap or key press. It considers interactions across the whole visit and reports one of the slowest. INP replaced an older metric called First Input Delay in 2024.

**CLS** scores how much visible content jumps around unexpectedly. It is a number without a unit. A button that moves just as someone is about to tap it is the classic example.

## How a page passes

Google does not use an average. It looks at the 75th percentile of page loads, with mobile and desktop measured separately. In plain words, at least three out of every four visits need to be in the "good" range. A page passes when all three metrics meet that bar.

### A worked example

Suppose a page had 20 visits on phones, and the LCP times are lined up from fastest to slowest. These figures are invented purely to show the method.

- 15th fastest visit (the 75th percentile): 2.9 seconds
- Average of all 20 visits: 2.2 seconds

The average looks fine, because many fast visits pull it down. The 75th percentile is 2.9 seconds, so the page is in "needs improvement" for LCP on mobile. The slower visits are the ones to investigate.

## Do Core Web Vitals affect Google rankings?

Yes, but they are one input among many. Google says its ranking systems use Core Web Vitals and recommends reaching good scores. It also says that good scores do not guarantee a top position, and that it still aims to show the most relevant content even when the page experience is weaker.

The practical reading: fix poor scores because they affect both visitors and search, but do not chase a perfect score at the cost of useful content.

## Where to check your scores

There are two kinds of data, and mixing them up causes a lot of confusion.

- **Field data** comes from real visitors. This is what shows whether a page passes.
- **Lab data** comes from a test run in a controlled setting. It helps with finding causes, but it does not replace field data.

Useful tools:

1. **PageSpeed Insights.** Enter a page address. The top section shows real-visitor data where enough exists, and the lower section shows a lab test. If there is not enough data for one page, it may show data for the whole site, so check which one is on screen.
2. **Search Console.** The Core Web Vitals report shows how pages on a verified site are performing.
3. **Lighthouse.** A lab tool built into Chrome's developer tools. It cannot measure INP, because nobody is clicking during the test. A lab measure called Total Blocking Time is the suggested stand-in.

Real-visitor reports in PageSpeed Insights and Search Console cover roughly the previous 28 days. A fix released today will therefore take a few weeks to show fully. Note the release date so the team can compare like with like.

## What to fix when LCP is slow

Find out which element is the LCP element first. Then work through the likely delays.

- **The browser finds the main image late.** Make sure it is referenced directly in the page's HTML, give it high priority, and never lazy-load it.
- **Something blocks the screen from drawing.** Cut down large stylesheets and scripts that load before the content.
- **The image or font is too heavy.** Resize images to the size actually displayed, compress them and use modern formats such as WebP or AVIF.
- **The server is slow to respond.** Reduce redirects and use caching or a content delivery network.

## What to fix when INP is slow

A slow response usually means the browser is busy with something else.

- Remove or delay scripts that are not needed, including old third-party widgets.
- Ask developers to break long tasks into smaller ones.
- Show the visible response first, such as opening the menu, and do background work afterwards.
- Keep very large, complex page layouts under control.

## What to fix when CLS is high

- Set a width and height on images and videos so space is held before they load.
- Reserve space for adverts, embeds and banners.
- Avoid inserting new content above what someone is already reading.
- Check how web fonts load, since a late font swap can push text around.

## A short checklist for site owners

- [ ] Pick the pages that matter most: home, top landing pages, product or service pages and checkout or contact forms
- [ ] Check each one for mobile and desktop separately
- [ ] Write down which metric fails and whether the data is for the page or the whole site
- [ ] Group pages that share a template, since one fix may help all of them
- [ ] Give the developer the metric, the page, the device type and the report, not just "the site is slow"
- [ ] Record the release date of each fix
- [ ] Recheck after about four weeks
- [ ] Test again after adding any new plugin, advert or tracking script

Start with anything marked poor on the busiest pages. Moving an important page out of the poor range is usually worth more than polishing a page that already passes.

## Sources

- [web.dev: Web Vitals](https://web.dev/articles/vitals)
- [Google Search Central: Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience)
- [web.dev: Optimize Largest Contentful Paint](https://web.dev/articles/optimize-lcp)
- [web.dev: Getting started with measuring Web Vitals](https://web.dev/articles/vitals-measurement-getting-started)
