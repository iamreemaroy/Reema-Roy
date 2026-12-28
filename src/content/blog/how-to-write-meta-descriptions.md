---
slug: how-to-write-meta-descriptions
title: "How to Write Meta Descriptions That Get Clicked"
seoTitle: "How to Write Meta Descriptions That Get Clicks"
description: "Meta descriptions do not rank pages, but they can earn the click. Learn what Google says about snippets, how to write one and how to fix weak ones."
date: 2026-12-28T05:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Meta description
  - Snippets
  - On-page SEO
  - Search results
  - Click-through rate
linkedin: "A meta description will not push a page up the results, but it can decide whether someone clicks or scrolls past.\n\nWhat Google says about snippets and how to write better ones:"
image: /assets/blog/img/how-to-write-meta-descriptions.webp
imageAlt: "Illustrated cover: How to Write Meta Descriptions That Get Clicked"
---

Every search result has three visible parts: a title link, a web address and a short block of text underneath. That block of text is the snippet, and for many pages it decides whether a searcher clicks or moves on to the next result.

The meta description is a tag that lets you suggest what that text should say. It is one of the most misunderstood parts of on-page SEO, because people expect it to do too much, or they dismiss it as useless. The truth sits in between. This guide explains what Google says about snippets, how to write a description that is worth showing, and how to find and fix the weak ones on a site.

## What a meta description is

A meta description is an HTML tag placed in the head of a page. It holds a short summary of the page, usually one or two sentences. In the page source it looks like this:

```html
<meta name="description" content="A plain-English summary of what this page covers.">
```

Visitors never see the tag on the page itself. It exists for search engines, and for other tools that read a page, such as some social and messaging apps.

## What Google actually says about snippets

Google's documentation is clear on several points, and they change how you should approach the work.

- **Snippets are mostly built from the page content.** Google generates them automatically, and it sometimes uses the meta description when that describes the page better than the on-page text does.
- **You cannot ask Google to change a snippet by hand.** Google states that it cannot manually change snippets for individual sites. The levers you have are the quality of the page text and the meta description.
- **There is no stated length limit.** Google truncates snippets as needed, typically to fit the width of the device. The practical lesson is to put the most useful words first.
- **Google Search does not use the meta keywords tag.** It lists this among the things not to focus on, so a list of keywords in the tag does nothing for your rankings.
- **Descriptions should be unique and accurate.** Google advises writing a different description for each page, summarising the page's most relevant points, and avoiding keyword lists or text that does not describe the page.

The Starter Guide describes a good meta description as short, unique to one page and covering the most relevant points. It also calls the title link and the snippet the most visually significant parts of a result, which is why they are worth your effort.

## Do meta descriptions help rankings?

Google's documentation describes the snippet as something that helps people decide whether a page matches what they need. It does not present the meta description as a ranking signal, so treat it as a tool for the click, not for the position.

The click still matters. Two pages that appear next to each other can get different numbers of visits because one describes the page better. A page that matches the question clearly and promises something specific has an advantage when a searcher is scanning a list of similar results.

## A simple formula for writing one

There is no single correct template, but descriptions that earn clicks tend to do the same four things.

1. **Start with the answer or the benefit.** Put the most useful words first, because the end may be cut off.
2. **Match the search intent.** If people searching this phrase want steps, say that steps are inside. If they want a comparison, say what is compared.
3. **Be specific.** A number of steps, a named tool, a clear outcome or a stated audience gives the reader a reason to choose your result.
4. **Stay honest.** Describe what the page truly contains. Pages that promise more than they deliver may win a click and lose the visitor, and a mismatch with the page also makes it less likely that Google keeps using your text.

### Before and after examples

These examples are illustrations, not real pages.

| Weak | Better |
|---|---|
| "Welcome to our blog. Read our latest posts about websites, SEO and more." | "Step-by-step guide to moving a WordPress site to a new host without losing rankings, with a pre-move checklist." |
| "SEO tips, SEO guide, best SEO, SEO for beginners, SEO 2027" | "Learn what to fix first on a small site: titles, descriptions, speed and internal links, in plain English." |
| "Click here to learn more about our services." | "Fixed-scope website audits for small businesses: what we check, how long it takes and what you get at the end." |

The weak versions share a pattern. They are generic, repeat the same phrase or say nothing about what the page offers. The better versions tell the reader exactly what is inside.

## Writing for different types of pages

The same formula adapts to different page types.

- **Articles and guides:** name the question the page answers and what the reader will be able to do afterwards.
- **Service pages:** say who the service is for, what is included and what the next step is.
- **Product or category pages:** describe the range, the key differences and anything that helps a buyer decide, without a list of keywords.
- **Home page:** use a site-level description that explains what the site is about in a sentence or two. Google's documentation specifically suggests site-level descriptions for the home page.
- **Pages with facts that matter:** Google's guidance says that facts such as the author or date can be worth including where they are relevant to the page.

## Common mistakes

- **Leaving it empty.** If there is no description, Google builds the snippet from the page. That can work, but it can also pull a stray sentence from a menu, a cookie notice or the middle of the text.
- **Duplicating it across pages.** The same description on fifty pages tells searchers nothing about any one of them, and Google advises unique descriptions per page.
- **Keyword stuffing.** A list of keywords reads as spam and does not describe the page.
- **Writing it for the algorithm.** A description is read by a person deciding whether to click. Write it for them.
- **Copying the first paragraph.** The opening of a page often introduces the topic gently. A description should be sharper, since it competes for attention with the results around it.
- **Expecting full control.** Google may show a different snippet for a different search, because the best part of a page depends on the query. That is normal and not a fault in your tag.

## How to find and fix weak descriptions

You do not need special software to do a basic audit.

1. **Search for your own pages.** Type `site:yourdomain.com` into Google and read the snippets as a visitor would. Look for repeated text, cut-off sentences and descriptions that do not match the page.
2. **Check Search Console.** The Performance report shows clicks, impressions and click-through rate per page. Pages with many impressions and few clicks are good candidates for a better title and description.
3. **Look at the source.** Open a page, view its source and search for `name="description"`. Check that the tag exists once and says something useful.
4. **Use your CMS settings.** Many content management systems have a field for the description, often through an SEO plugin or a built-in setting. Google's own documentation notes that CMS users may need to look up where their system keeps these settings.
5. **Prioritise.** Start with your most important pages: the home page, your main service pages and your best-performing articles. Rewrite those first.
6. **Be patient.** After a change, Google has to crawl the page again. Documentation for title links mentions that changes can take from a few days to a few weeks to show up, and snippets follow a similar pattern.

## Controls you should know exist

Google supports tags that limit how a snippet appears, and they are worth knowing so you do not use them by accident.

- **nosnippet** stops a text snippet from being shown for the page.
- **max-snippet** sets a maximum number of characters for the text snippet.
- **data-nosnippet** marks parts of a page that should not be used in a snippet.

Use them only when you have a real reason, such as content you do not want excerpted. For most sites, leaving them off is the right choice.

## A quick checklist

- One description per page, different from every other page.
- The key point comes first.
- It matches what the page really covers.
- It says who the page is for or what the reader gets.
- It reads like a person wrote it for another person.
- No keyword list, no vague filler.
- Checked in Google after a few weeks, and rewritten if clicks stay low.

## Frequently asked questions

**How long should a meta description be?**
Google states no length limit and truncates snippets to fit the device. Put the important words first and keep it to a sentence or two, as the Starter Guide describes.

**Will Google always show the meta description?**
No. Google builds snippets mostly from page content and uses the meta description when it describes the page better. The text shown can change from one search to another.

**Is the meta keywords tag still worth filling in?**
Google Search does not use it. You can leave it out.

**Should every page have a different description?**
Yes. Google advises unique descriptions, and unique text helps searchers tell similar results apart.

**Can site owners ask Google to change a snippet?**
Not directly. Google says it cannot manually change snippets for individual sites. Improve the page text and the description, then wait for a recrawl.

**Do descriptions affect rankings?**
Google does not present them as a ranking signal. Their value is in making the result more useful to the person deciding whether to click.

## Key takeaway

Write each meta description as a small, honest promise: what is on this page, and why it suits this searcher. Make it unique, put the best words first and skip the keyword list. Then check how your pages appear in search, and rewrite the ones that get impressions without clicks. It is a small piece of work with a visible payoff.

Facts in this guide were checked against Google's documentation on 28 December 2026.

## Sources

- [Control your snippets in search results (Google Search Central)](https://developers.google.com/search/docs/appearance/snippet)
- [Influence your title links in search results (Google Search Central)](https://developers.google.com/search/docs/appearance/title-link)
- [SEO Starter Guide (Google Search Central)](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
