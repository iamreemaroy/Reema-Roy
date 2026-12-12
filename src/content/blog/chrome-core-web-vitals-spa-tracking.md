---
slug: chrome-core-web-vitals-spa-tracking
title: "Soft Navigations in Chrome: Core Web Vitals for SPAs"
seoTitle: "Soft Navigations: Core Web Vitals for SPAs"
description: "Chrome now measures soft navigations by default. What that means for Core Web Vitals on single-page apps, and how to start measuring each screen."
date: 2025-08-04T06:57:00.000Z
author: Reema Roy
category: Website Development
tags:
  - Core Web Vitals
  - Single-page applications
  - Soft navigations
  - JavaScript SEO
  - Web performance
image: /assets/blog/img/soft-navigation-api-in-chrome.webp
imageAlt: "Cover image for an article about measuring Core Web Vitals on single-page applications"
featured: false
updated: 2026-12-13T02:30:00.000Z
---

If your website is a single-page application (SPA), built with a framework such as React, Vue or Angular, much of what visitors experience has been hard to measure. Chrome now has a built-in answer.

**What changed:** this article first covered an early Chrome trial. According to [Chrome's soft navigation documentation](https://developer.chrome.com/docs/web-platform/soft-navigations), the feature is now switched on by default from Chrome 151.

## What is a soft navigation?

On a traditional website, clicking a link loads a new page. In many SPAs, JavaScript swaps the content and changes the address while the browser stays on the same document. That is a soft navigation.

Chrome counts one when three things are true:

1. A user action starts it.
2. The visible URL changes.
3. Something visibly new is painted on screen.

Chrome notes that this definition will not match every site's idea of a new page, so expect some cases that are counted or missed unexpectedly.

## Why it matters for Core Web Vitals

Core Web Vitals are three measures of real user experience. [Google's guidance](https://web.dev/articles/vitals) sets these targets, judged at the 75th percentile of page loads, separately for mobile and desktop:

| Metric | What it measures | Good |
|---|---|---|
| LCP (Largest Contentful Paint) | Loading | 2.5 seconds or less |
| INP (Interaction to Next Paint) | Responsiveness | 200 milliseconds or less |
| CLS (Cumulative Layout Shift) | Visual stability | 0.1 or less |

Without soft navigation support, a visit that moved through five screens could be recorded as one page. A slow third screen was easy to miss, and problems were often credited to the first URL the visitor landed on.

## What Chrome now provides

- A **soft-navigation** performance entry each time one is detected, with the new URL.
- **interaction-contentful-paint** entries, used to work out LCP after a soft navigation.
- A **navigationId** on performance entries, so each measurement can be tied to the right screen.

One detail catches people out: timings are still counted from the original full page load. To get the LCP of a soft navigation, subtract that navigation's start time.

## The easiest way to measure it

Most teams should not build this by hand. Chrome's documentation describes using the open-source web-vitals library with soft navigation reporting turned on:

```
onLCP(sendToAnalytics, {reportSoftNavs: true});
onINP(sendToAnalytics, {reportSoftNavs: true});
onCLS(sendToAnalytics, {reportSoftNavs: true});
```

Here `sendToAnalytics` stands for your own reporting function. If you use a monitoring service, ask whether it supports soft navigations yet.

## What about Google's public data?

Chrome has added experimental soft navigation metrics to the Chrome User Experience Report (CrUX), and says it plans to make them stable in May 2027. Treat the experimental numbers as a guide, not as your official score.

## A worked example

An online shop loads its home page quickly. Visitors then open a category, a product and the basket without a full reload. Before, the team saw one healthy loading score. With soft navigation reporting, they see each screen separately and find that the product screen is slow because its main image arrives late. Now they know what to fix.

## Questions site owners ask

**Do I need to change my application?** Usually not, if a click already updates the address and shows new content. If screens change without a new URL, they will not count as separate navigations.

**Will my scores get worse?** They may look different. Screens that were hidden inside one long visit are now measured on their own, so compare like with like and give yourself a few weeks of data before judging.

**Does this replace lab testing?** No. Lab tools help you find and fix a problem. Field data tells you what real visitors experienced. Use both.

**What should I fix first?** Start with the screens people use most that miss a target, such as a product page or the first screen after signing in.

## Checklist

- Confirm your app changes the URL when the main content changes.
- Update the web-vitals library or ask your monitoring provider about support.
- Report soft navigations separately at first, so old and new figures are not mixed.
- Expect page counts and averages to shift once each screen is measured.
- Test in more than one browser. Chrome's support table does not list Firefox or Safari.

## Sources

- [Chrome for Developers: measuring soft navigations](https://developer.chrome.com/docs/web-platform/soft-navigations)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
