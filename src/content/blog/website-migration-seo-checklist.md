---
slug: website-migration-seo-checklist
title: "Website Migration Checklist: Protect Your SEO"
seoTitle: "Website Migration SEO Checklist"
description: "A website migration checklist to protect search traffic: URL mapping, 301 redirects, Search Console, testing and monitoring, based on Google guidance."
date: 2026-12-18T02:30:00.000Z
author: Reema Roy
category: Website Development
tags:
  - Website migration
  - Technical SEO
  - Redirects
  - Search Console
linkedin: "Moving your website? The traffic you lose is usually decided before launch day.\n\nA migration checklist covering URL mapping, redirects and testing:"
image: /assets/blog/img/website-migration-seo-checklist.webp
imageAlt: "Illustrated cover: Website Migration Checklist: Protect Your SEO"
---

Moving a website to a new domain, platform or URL structure can go smoothly or quietly lose traffic for months. The difference is usually preparation. This checklist follows [Google's guidance for site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

## Expect some movement

Google says rankings may fluctuate while it recrawls and reindexes a site. For a medium-sized site it can take a few weeks or more for new URLs to appear in results, and longer for larger sites. Tell stakeholders this before the move, not after.

## Change one thing at a time

Google recommends not changing everything at once. If you plan a new domain, a new content system and a new design, do them in separate steps. When something breaks, you will know which change caused it.

If your traffic has quiet periods, move during one of them.

## Before the move

1. **List the current URLs.** Use your sitemap, analytics, Search Console and server logs.
2. **Map each old URL to its new one.** Point pages to their closest match, not all to the home page.
3. **Decide what is being removed.** Content that is not moving should return a 404 or 410 error on the new site.
4. **Move images and downloads too.** They may already receive visits and links.
5. **Check robots.txt and noindex rules.** Blocks used during development must not reach the live site.
6. **Verify both sites in Search Console,** including the www and non-www versions.
7. **Keep analytics and verification working.** Make sure tracking code and verification files are on the new site.
8. **Check server capacity.** Google may crawl the new site more heavily for a while.

## The URL map

| Old URL | New URL | Action |
|---|---|---|
| /services.html | /services/ | 301 redirect |
| /blog/post-12 | /blog/go-live-checklist/ | 301 redirect |
| /old-offer | none | 404 or 410 |

These are examples. A spreadsheet like this becomes your test script.

## On the day

- Turn on permanent server-side redirects from old to new URLs.
- Test the most visited pages first, then a sample of everything else.
- Check that redirects go straight to the final page, not through a chain.
- Update internal links, canonical tags and sitemaps to the new URLs.
- Submit the new sitemap in Search Console.
- If the domain changed, use the Change of Address tool. It is not meant for a simple move from HTTP to HTTPS.

Google states that 301 and other permanent redirects do not cause a loss in PageRank, so there is no reason to avoid them.

## After the move

Watch both old and new URLs. Look for:

- Pages returning errors that should redirect.
- Important pages missing from the index.
- A drop in visits to particular sections rather than the whole site.
- Forms, search and payments that stopped working.

Keep redirects for at least 180 days, and longer if old URLs still get visits from Google. Keeping them permanently is often simplest.

## Who does what

A migration crosses several roles. Name one owner for the URL map, one for redirects, one for testing and one for monitoring. Agree who can decide to reverse the move, and what would trigger that.

## The shortest version

Map every URL, redirect permanently, test before and after, keep watching. Most lost traffic comes from skipping the first of these.

## A simple test plan

Before launch, take the URL map and check it in three groups.

**Most visited pages.** Open every one of these by hand. Confirm the redirect lands on the matching page and that the content, title and images are there.

**A sample of the rest.** Pick pages from each section and type, such as articles, products, categories and downloads.

**Things that are not pages.** Forms, search, sitemaps, feeds, tracking and any scheduled jobs. These are easy to forget because nobody visits them directly.

Record pass or fail beside each line. Repeat the same list on launch day and again a week later.

## Deciding whether to go live

Set the conditions in advance. For example: every high-traffic page redirects correctly, forms deliver messages, no development block remains in robots.txt, and someone can restore the old site if needed.

If one of these fails, moving the date is usually cheaper than recovering lost visibility. Put the decision and its reason in writing, so the next discussion starts from facts.

## Sources

- [Google Search Central: how to move a site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google Search Central: redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
