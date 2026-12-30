---
slug: google-search-the-entire-web-ends-january-2027
title: "Google Programmable Search Changes on 1 January 2027: What to Check"
seoTitle: "Programmable Search Changes 1 January 2027"
description: "Google's full-web option for Programmable Search has a 1 January 2027 deadline. See who is affected, what stays free and how to check your site."
date: 2026-12-30T12:00:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Site Search
  - Programmable Search Engine
  - Custom Search JSON API
  - Website Development
  - Google
image: /assets/blog/img/google-search-the-entire-web-ends-january-2027.webp
imageAlt: "Illustrated cover: Google Programmable Search Changes on 1 January 2027: What to Check"
linkedin: "A Google search deadline lands on 1 January 2027 and some website search boxes are in scope. Here is how to check yours:"
---

If the search box on a website, intranet or app is powered by Google's Programmable Search Engine (many people still call it Google Custom Search), there is a date to check now: **1 January 2027**.

Google announced on 20 January 2026 that engines set to "Search the entire web" need to move to something else by that date, and that users of the Custom Search JSON API have the same deadline for their transition. A search box limited to a short list of your own sites is a different case, and Google keeps it.

This guide separates those cases and gives a check you can finish in one sitting. Details were checked against Google's pages on 30 December 2026.

## What Google announced

Programmable Search Engine lets a site owner build a search box that looks through one website, a chosen group of sites, or (until now) the wider web. In its January post, the product team said it is moving to "more focused" products. The post sorts users into three groups.

| How you use it today | What Google says |
| --- | --- |
| Search Element querying 50 or fewer domains | The Search Element remains the recommended solution, using the free "Sites to search" feature |
| Search Element querying more than 50 domains, or set to "Search the entire web" | Move to an alternative by 1 January 2027 |
| Custom Search JSON API | Move to an alternative by 1 January 2027 |

The Search Element is the piece of JavaScript you paste into a page to show a Google-powered search box and results. The JSON API is different: your code sends a request and receives results as data, then you decide how to display them.

One change has already happened. Since 20 January 2026, every **new** engine has had to use "Sites to search". The full-web option has only remained on engines that already had it.

## Who needs to act

Work through these in order.

**You embed a Google search box that searches only your own website.** This is the "Sites to search" case. Google's post does not ask you to move. It is still worth opening the settings once to confirm that the full-web option is off.

**Your search box covers several of your sites.** Count distinct domains, not pages. Google's help page says the URL patterns cannot come from more than 50 distinct domains. It also says search engines registered for eligible nonprofits, accredited educational institutions and government agencies are exempt from that limit, after registration.

**Your search box shows results from across the web.** This is the setting with the deadline. It includes engines that list a few favoured sites but also have the full-web switch turned on.

**Your application calls the Custom Search JSON API.** Treat this as affected even if it only searches a handful of sites. The post names API users as a group and suggests Vertex AI Search as an alternative for up to 50 domains. Those who need full web search are asked to contact Google to register interest in a separate full web search solution.

**Your site uses its platform's built-in search.** As general guidance, a standard content management system search that queries your own database does not depend on Programmable Search. A theme or plugin may have replaced it with a Google box, though, so check the page rather than assume.

## Why this is easy to miss

A search box is the sort of feature that gets set up once and left alone. The person who created the engine may have moved on, the engine may sit under a personal Google account, and the code on the page is only a short snippet with an ID in it. Nothing about that snippet tells you whether the full-web switch is on.

API use is harder still to spot. It can sit inside a research tool, a chatbot, a content script or an internal dashboard that nobody thinks of as "the website".

## How to check your setup

### 1. Find every place that uses it

Search your code base, tag manager and CMS for these strings:

- `cse.google.com` (the script behind an embedded search box)
- `gcse-search` or `gcse-searchbox` (the markup that places it on a page)
- `googleapis.com/customsearch` (calls to the JSON API)

Also check serverless functions, scheduled jobs and automation tools, where an API key may be stored outside the main repository.

### 2. Check the engine settings

Google's help page gives these steps for existing engines:

1. Open your list of search engines and choose the one to edit.
2. Under **Overview**, scroll to **Search features**.
3. Next to **Augment results**, look at the **Search the entire web** toggle.

Read this before touching it: once the toggle is switched off, it **cannot be switched back on**. If people rely on full-web results today, plan the replacement first. Note the current settings and take screenshots.

### 3. Count your domains

Open the list under "Sites to search" and group the entries by domain. Ten patterns on one domain count as one domain. If you are close to 50, check which entries still matter and remove the dead ones.

### 4. Record who owns it

Write down the engine ID, the Google account that controls it, where the code appears, where any API key lives and who will maintain it. Five minutes here saves a long hunt later.

## Choosing a replacement

The right choice depends on what people actually search for.

| What you need | Option to look at |
| --- | --- |
| Search across your own sites, 50 domains or fewer | Keep the Search Element with "Sites to search" |
| Programmatic results from up to 50 domains | Vertex AI Search, now being renamed Agent Search |
| Search of your own content only | Your CMS or platform's own search, or a dedicated site search product |
| Results from the whole web | Contact Google about its full web search solution, or assess another provider |

On the name: Google Cloud's documentation now says Vertex AI Search is being renamed to **Agent Search**, and that pages are still being updated. You may see both names for the same product.

### What a move to Agent Search involves

Google publishes a migration guide for a related but narrower product, the Custom Search **Site Restricted** JSON API. It is not the same API as the one above, but its steps show what setting up website search in Agent Search looks like:

1. Turn on Agent Search in a Google Cloud project.
2. Create a search app for site search, with Enterprise edition features on. The guide says these are required for website search.
3. Create a data store of type Website Content and enter the URL patterns to include.
4. Deploy it with the search widget, which needs no code, or through the API.

Two points from that guide matter for planning. Authentication changes: the guide says Agent Search mostly requires OAuth 2.0, and if you want to keep using an API key you need to call the `searchLite` method. Some advanced features, such as generated summaries, also need domain verification and add indexing costs.

Check the current Agent Search pricing page before committing. Do not assume the bill will look like your old one.

## A worked example

Picture a training company with three things to check. This is an illustration, not a real case.

- **A search box on its help centre.** It is set to search one domain and the full-web toggle is off. Action: none beyond recording the owner.
- **A "find resources" box on a student portal.** It lists twelve favoured sites but has "Search the entire web" on. Action: decide whether learners need web-wide results. If the twelve sites are enough, test the engine's results in a copy first (a new engine can only use "Sites to search"), then switch the toggle off on the live one.
- **A script that calls the JSON API** every week to look for new pages mentioning a course name. Action: this needs a replacement, because it depends on web-wide results. Until one is in place, someone should own a manual check.

The same company has three different answers, which is why an inventory comes before any decision.

## If you cannot finish before 1 January

- Fix the public-facing search first. A broken or thin results box is what visitors notice.
- Put a plain fallback on the page: a link list of the most used sections, or your platform's own search.
- Make API-based jobs fail loudly. An empty result set should raise an alert, not quietly produce an empty report.
- Test again in the first working week of January, on desktop and phone, using the ten queries people type most.

## Common mistakes

**Assuming the whole product is closing.** The post keeps the Search Element for site-specific search across up to 50 domains.

**Switching the toggle off to "see what happens".** It cannot be reversed.

**Checking only the website.** API calls often live in internal tools.

**Testing with one query.** Narrowing an engine changes what comes back. Test real questions, including misspellings and product names.

**Forgetting privacy and terms pages.** If you change provider, the description of what happens to search queries may need updating. Ask whoever owns those pages.

## FAQ

### Is Google Programmable Search Engine shutting down?

Not according to the January 2026 post. It changes what the product covers: site-specific search across up to 50 domains stays, while the full-web option and the Custom Search JSON API have the 1 January 2027 transition date.

### Do new engines still offer full-web search?

No. Since 20 January 2026, new engines must use "Sites to search".

### Is the site-restricted box still free?

Google's post calls "Sites to search" a free feature. Its overview page, last updated 21 August 2024, lists the Standard Search Element as free with ads, so check the current terms for your account if ads matter.

### Does this affect how Google ranks a site?

Nothing in the announcement is about ranking in Google Search. It concerns the search tool you add to your own pages or applications.

## Sources

- [Programmable Search Engine blog: updates to web search products (20 January 2026)](https://programmablesearchengine.googleblog.com/2026/01/updates-to-our-web-search-products.html)
- [Programmable Search Engine Help: sites to search and full-web options](https://support.google.com/programmable-search/answer/12397162)
- [Google for Developers: Programmable Search Engine overview](https://developers.google.com/custom-search/docs/overview)
- [Google Cloud: migrate from Custom Search Site Restricted JSON API](https://docs.cloud.google.com/generative-ai-app-builder/docs/migrate-from-cse)
- [Google Cloud: Agent Search advanced features](https://docs.cloud.google.com/generative-ai-app-builder/docs/about-advanced-features)
