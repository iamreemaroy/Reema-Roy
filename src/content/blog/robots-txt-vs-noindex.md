---
slug: robots-txt-vs-noindex
title: "Robots.txt vs Noindex: Which One Keeps a Page Out of Google?"
seoTitle: "Robots.txt vs Noindex: Which One to Use"
description: "Robots.txt controls crawling and noindex controls indexing. Learn which to use, why combining them can backfire, and how to check that your choice worked."
date: 2026-12-25T02:30:00.000Z
author: Reema Roy
category: Website Development
tags:
  - SEO
  - Technical SEO
  - Robots.txt
  - Noindex
  - Website Development
image: /assets/blog/img/robots-txt-vs-noindex.webp
imageAlt: "Illustrated cover: Robots.txt vs Noindex: Which One Keeps a Page Out of Google?"
linkedin: "Blocking a page in robots.txt does not guarantee it stays out of Google. Here is how robots.txt and noindex differ, and when to use each:"
---
There is a page on the website that should not show up in Google. Someone adds a line to robots.txt, and a while later the address is still in the search results. This is a common and understandable mistake, because "block Google" sounds like it should mean "hide from Google".

The two tools do different jobs. **Robots.txt controls crawling**: which addresses a crawler may request. **Noindex controls indexing**: whether a page may appear in search results.

## The short answer

- To keep a page out of Google results, use **noindex**, and let Google crawl the page so it can see that rule.
- To stop crawlers spending requests on parts of your site, use **robots.txt**.
- To keep something private, use **password protection**. Neither of the other two is a security control.

## What robots.txt does

Robots.txt is a plain text file at the root of a site. It tells crawlers which paths they may access, and Google describes its main use as managing crawl traffic so a server is not overloaded.

It is not a way to keep a web page out of Google. If other pages link to a blocked address, Google can still index that address without ever visiting it. The result may then appear with no description, because Google has not read the page.

Two more limits matter:

- Following robots.txt is voluntary. Reputable search engines respect it, but other crawlers may not.
- Different crawlers can interpret the syntax differently.

Media files are a partial exception. Robots.txt can stop images, video and audio files from appearing in Google results, although it does not stop people or other sites from linking to them.

## What noindex does

Noindex is a rule attached to a single page or file. When Google crawls the page and finds it, Google leaves that page out of its search results, even if other sites link to it.

There are two ways to add it. For a normal web page, put a meta tag inside the `<head>` section:

```html
<meta name="robots" content="noindex">
```

For files that have no `<head>`, such as PDFs, send it as an HTTP response header instead:

```
X-Robots-Tag: noindex
```

Many content management systems offer a setting for this, so you may not need to edit any code. Writing `noindex` inside robots.txt does not work: Google does not support that rule there. Other search engines may also treat noindex differently from Google.

## Why using both can backfire

It feels safer to block a page in robots.txt **and** add noindex. It is not.

If robots.txt stops Google from fetching the page, Google never reads the noindex rule. The address can stay in search results because of links pointing to it. The fix is to remove the robots.txt block for that page and leave noindex in place.

## Which one should you use?

| Situation | Use | Why |
| --- | --- | --- |
| A thank-you page that should not appear in search | noindex | The page stays usable but is left out of results |
| A PDF that should not be listed | X-Robots-Tag header | A PDF cannot hold a meta tag |
| Crawlers requesting endless filtered or sorted addresses | robots.txt | The goal is to manage crawling |
| A staging site or private client area | Password protection | Only real access control keeps it private |
| A page that must disappear from Google quickly | Removals tool, then a permanent fix | Waiting for a recrawl can take a long time |

One caution on resource files: do not block scripts or style sheets that Google needs in order to understand your pages.

## A worked example

Imagine a small training company with three problems. The details are invented to show the method.

1. **The booking confirmation page appears in search.** Add noindex to that page. Make sure robots.txt does not block it.
2. **The internal search results create many near-identical addresses**, and server logs show crawlers requesting them constantly. Disallow that path in robots.txt.
3. **A folder of draft course material is reachable by anyone with the link.** Put it behind a password. Listing the folder in robots.txt would not protect it, and the file is public, so it would also reveal where the folder is.

The robots.txt file for the second problem could look like this:

```
User-agent: *
Disallow: /search/

Sitemap: https://www.example.com/sitemap.xml
```

## Robots.txt rules that catch people out

- The file must be called `robots.txt` and sit at the root, for example `https://www.example.com/robots.txt`. A copy in a subfolder is not used.
- Each subdomain needs its own file. So does a different protocol or port.
- Paths are case-sensitive.
- Save it as UTF-8 plain text. A word processor can add characters such as curly quotes that cause problems.
- Anything you do not disallow can be crawled.
- A group that starts with `User-agent: *` does not cover Google's AdsBot crawlers. Those have to be named.

## When a page has to go quickly

The Removals tool in Google Search Console can take a page out of results quickly. The removal is temporary, lasting about six months, so follow it with a permanent fix: delete the page or its content, password-protect it, or add noindex. Check other versions of the address too, such as ones with different capitals or query strings.

Do not use robots.txt as the permanent fix.

## How to check that it worked

- [ ] Open `/robots.txt` in a private browser window and confirm it loads.
- [ ] Check the robots.txt report in Search Console.
- [ ] Use URL Inspection to see the page as Google fetched it, and confirm the noindex rule is there.
- [ ] Confirm that no robots.txt rule blocks a page that relies on noindex.
- [ ] Watch the Page indexing report, which shows pages excluded by noindex.

Be patient. Google has to crawl the page again before noindex takes effect, and for less prominent pages that can take months. You can request a recrawl through URL Inspection.

## The one question to ask

Before editing anything, ask what you actually want to stop. If it is **crawling**, use robots.txt. If it is **appearing in results**, use noindex and keep the page crawlable. If it is **anyone seeing it at all**, use a password.

## Sources

- [Google Search Central: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google Search Central: Block search indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google Search Central: Create and submit a robots.txt file](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)
- [Google Search Central: Removing information from Google](https://developers.google.com/search/docs/crawling-indexing/remove-information)
