---
slug: 301-vs-302-redirects-explained
title: "301 vs 302 Redirects Explained for Site Owners"
seoTitle: "301 vs 302 Redirects Explained Simply"
description: "What 301, 302, 307 and 308 redirects mean, when to use a permanent or temporary one, and the mistakes that confuse visitors and search engines."
date: 2026-12-19T02:30:00.000Z
author: Reema Roy
category: Website Development
tags:
  - 301 redirect
  - 302 redirect
  - Technical SEO
  - Website management
linkedin: "301 or 302? One question settles most cases: is the old address coming back?\n\nRedirects explained for site owners:"
image: /assets/blog/img/301-vs-302-redirects-explained.webp
imageAlt: "Illustrated cover: 301 vs 302 Redirects Explained for Site Owners"
---

A redirect sends visitors from one web address to another. They usually do not notice. Search engines do, and the type you choose tells them what you mean.

## The main difference

[Google's redirect documentation](https://developers.google.com/search/docs/crawling-indexing/301-redirects) splits redirects into two groups:

- **Permanent** redirects ask Google to show the new address in search results.
- **Temporary** redirects ask Google to keep showing the original address.

So the question is simple: is the old address coming back?

## The common codes

| Code | Meaning | Use it when |
|---|---|---|
| 301 | Moved permanently | A page or site has a new address for good |
| 308 | Permanent redirect | As 301, when the request method must stay the same |
| 302 | Found (temporary) | The change is short-lived |
| 307 | Temporary redirect | As 302, when the request method must stay the same |

The "request method" point matters mostly to developers. A 307 or 308 keeps a form submission as a submission, while some older behaviour with 301 and 302 can change it into a normal page request.

## When to use a permanent redirect

- You changed a page's address.
- You moved to a new domain.
- You moved from HTTP to HTTPS.
- You merged two similar articles into one.
- You want www and non-www to lead to one version.

Google recommends a permanent server-side redirect whenever possible if you need to change the address shown in search results.

## When to use a temporary redirect

- A page is briefly unavailable and you want to show an explanation.
- You are sending visitors to a short campaign page.
- You are testing something and expect to reverse it.

## Server-side first

A server-side redirect happens before the page loads. It is the clearest signal. Where you cannot configure the server, an instant meta refresh or a JavaScript redirect can work. Google treats an instant meta refresh as permanent and a delayed one as temporary, and says JavaScript redirects should be used only when the other options are not possible.

Many platforms, such as hosted shop or blog services, have a redirect setting built in, so you may not need to edit any files.

## A simple server example

For an Nginx server, a permanent redirect can look like this:

```
location = /old-page {
    return 301 https://www.example.com/new-page;
}
```

Test on a staging copy first. A mistake in server rules can affect the whole site.

## Mistakes to avoid

- **Sending everything to the home page.** Visitors lose their place. Point to the closest matching page.
- **Chains.** A to B to C is slower and harder to maintain. Point A straight to C.
- **Loops.** A to B and back to A leaves visitors with an error.
- **Temporary redirects left for years.** If the move is permanent, say so.
- **Removing redirects too soon.** Old links in emails, documents and other websites keep being clicked.
- **Leaving internal links unchanged.** Update your own links to the new address.

## How to check a redirect

Open the old address in a browser and confirm you land on the right page. Then open the browser's developer tools, choose the network view and reload: the first request shows the status code. Search Console's URL Inspection tool shows how Google sees an address.

## Keep a list

Record each redirect with the old address, new address, type, date and reason. In a year it will answer questions that memory cannot.

## Three everyday examples

**A renamed service page.** A business changes "/web-design/" to "/websites/". The old page is not coming back, so use a 301 and update menus and internal links.

**A seasonal offer.** A shop sends visitors from its usual offers page to a festival page for two weeks. The usual page will return, so use a 302 and remove it when the offer ends.

**Two overlapping articles.** A site has two posts answering the same question. Combine the useful parts into the stronger one and add a 301 from the other. Readers and links then arrive at one complete page.

## If traffic drops after a change

Check these in order:

1. Does each old address still redirect, with the status code you expect?
2. Does it land on a page about the same subject?
3. Is the new page blocked by robots.txt or marked noindex?
4. Do internal links and the sitemap show the new addresses?

Search engines need time to process changes, so compare over weeks instead of a single day. Fix clear errors immediately, and avoid changing the addresses a second time while you wait, because that adds another step for everyone following old links.

## Sources

- [Google Search Central: redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
- [Google Search Central: how to move a site](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
