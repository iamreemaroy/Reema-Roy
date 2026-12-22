---
slug: google-extended-ai-controls-explained
title: "Google-Extended Explained: What It Controls and What It Does Not"
seoTitle: "Google-Extended Explained: What It Controls"
description: "Google-Extended, the Search Console AI setting and nosnippet do different jobs. See what each one controls, how to set it, and how to choose for your site."
date: 2026-12-23T02:30:00.000Z
author: Reema Roy
category: Website Development
tags:
  - Google-Extended
  - AI Overviews
  - Robots.txt
  - SEO
  - Search Console
  - AI Training
image: /assets/blog/img/google-extended-ai-controls-explained.webp
imageAlt: "Illustrated cover: Google-Extended Explained: What It Controls and What It Does Not"
linkedin: "Google refreshed its guidance on AI controls for websites in late November. Here is what Google-Extended, the Search Console setting and nosnippet each do, and how to choose:"
---
Many site owners now ask the same question: can a website stay in Google Search but keep its content out of AI? The honest answer is that there is no single switch. Google offers several separate controls, and each one covers a different use of your pages.

Google updated its documentation on these controls on 24 November 2026. This guide explains them in plain English, based on that documentation (checked on 22 December 2026). Google's pages can change, so confirm the details in the sources at the end before you edit anything important.

## The two ways Google uses your content

Google's documentation describes two main ways crawled web content can be used for generative AI features:

- **Training.** Teaching future foundation models, such as the Gemini models, general language patterns and knowledge before the model is released.
- **Grounding.** Looking up fresh information from the Google Search index when someone asks a question, so the answer is more accurate and can link to supporting pages.

The two are independent. Training happens before a model is deployed. Grounding happens when a question is asked. Google offers separate controls for each, which is why one setting cannot do everything.

Google also describes where these uses show up: in AI features inside Search (such as AI Overviews and AI Mode), and in other Google products such as the Gemini app. That split matters, because the controls below are tied to it.

## The controls at a glance

| Control | Where you set it | What it covers |
|---|---|---|
| Search generative AI control | Search Console settings | Grounding and display of your content and links in AI features in Search and Discover, such as AI Overviews and AI Mode. Does not affect training. |
| Google-Extended | robots.txt file | Training of certain commercial generative AI products, and grounding in those products outside Search. |
| GoogleOther | robots.txt file | Google's generic crawler used for non-Search purposes such as one-off research crawls. |
| nosnippet, max-snippet, data-nosnippet | Page HTML or X-Robots-Tag header | How much text can be shown as a preview, including in AI Overviews and AI Mode. |
| noindex | Page HTML or X-Robots-Tag header | Keeps a page out of Google Search results entirely, including AI features in Search. |

Each row is worth a closer look.

## What Google-Extended does

Google-Extended is a standalone product token that lives in your robots.txt file. It lets you manage whether content Google has crawled is used to train future generations of foundation models behind commercially available Google generative AI products, and for grounding in those products when they are not part of Search.

Three details from Google's documentation are easy to miss:

1. **There is no separate Google-Extended crawler.** When Googlebot or another Google crawler fetches a page, it records the page's Google-Extended status. Google's systems then apply that status to limit later training and non-Search grounding.
2. **It does not affect Search.** Google states that Google-Extended does not change whether a site is included in Google Search and is not used as a ranking signal.
3. **It has limits.** It does not apply to systems used to detect spam, abuse and security threats, to specialized task-specific models, to accessibility, transcription and translation features, or to products already covered by other consents.

To block it for your whole site, the robots.txt entry looks like this:

```
User-agent: Google-Extended
Disallow: /
```

To block it for one section only, name the path instead:

```
User-agent: Google-Extended
Disallow: /members/
```

Google's documentation says each site owner is responsible for applying robots.txt controls on the domains where their content is published or syndicated. If your content appears on more than one domain, each one needs its own robots.txt rules.

## What Google-Extended does not do

This is where most mistakes happen. Disallowing Google-Extended:

- **does not remove your pages from Google Search.** Your Search visibility is unchanged.
- **does not stop AI Overviews or AI Mode from using your pages.** Google says those Search features are controlled by the Search generative AI control in Search Console, not by Google-Extended.
- **does not stop other sites' content being used.** Google notes that similar content on websites that have not disallowed the token can still be used for training or grounding.
- **does not guarantee you are never mentioned.** AI responses may still refer to or link to your site if other sites mention or link to it.

## The Search Console control for AI features in Search

If your goal is to limit how your content appears in AI Overviews, AI Mode and AI features in Discover, the setting is in Search Console, not in robots.txt. Google describes it as managing whether your content is used for grounding or displayed, including links, in those features.

Google lists an option that excludes the site's links and content from Search generative AI features. Google also says this control does not affect model training and is not used as a ranking or inclusion signal for other parts of Google Search.

## Page-level tools: nosnippet, max-snippet and data-nosnippet

Sometimes the goal is smaller than a whole site. You may be happy for a page to appear in Search but not want a long excerpt shown. Google's documentation points to three preview controls:

- **nosnippet** stops text previews for a page.
- **max-snippet** sets the maximum length of the text preview.
- **data-nosnippet** is an HTML attribute that marks a specific passage as not to be used.

Google notes that nosnippet and max-snippet also give you a way to prevent your content from being used as a direct input for AI Overviews and AI Mode. A meta tag in the page head looks like this:

```html
<meta name="robots" content="max-snippet:0">
```

Google also says that if you want to make paywalled content available while still controlling the preview, you can add paywalled-content structured data together with data-nosnippet or max-snippet.

## Noindex: the strongest option

If a page should not appear anywhere in Google Search, including AI features in Search, the control is the noindex rule. It tells Google not to index the page. This is a bigger step than the others, because the page disappears from Search results altogether. Use it for pages that should not be found, not as a way to opt out of AI.

If you are unsure how noindex differs from a robots.txt block, Google's Search Central documentation explains the difference between blocking crawling and blocking indexing.

## Which setting matches your goal?

Google's documentation gives example combinations. Here they are in a quick-reference format:

| Your goal | What to set |
|---|---|
| Stay fully in Search, AI features in Search, and allow training and grounding in other Google AI products | Make sure Googlebot can reach your site. Do not disallow Google-Extended and do not use the Search generative AI control to exclude your site. |
| Stay in Search and allow training, but opt out of AI features in Search | Use the Search generative AI control in Search Console to exclude your site. Do not disallow Google-Extended. |
| Stay in Search including AI Overviews and AI Mode, but limit training and grounding in other Google AI products | Disallow Google-Extended in robots.txt. |
| Stay in Search, opt out of AI features in Search, and limit training and grounding elsewhere | Use the Search generative AI control and disallow Google-Extended. |
| Limit snippet length or exclude one passage | Use max-snippet, data-nosnippet or nosnippet. |
| Keep a page out of Search completely | Use noindex. |

## A worked example

Imagine a small consulting site with two kinds of content: public how-to articles and a members-only resource area.

- **Articles:** the owner wants them found, linked and cited, so they stay open to Search and the AI features in Search. No exclusion is set.
- **Training:** the owner would rather not have the site used to train commercial AI products, so robots.txt disallows Google-Extended for the whole site.
- **Members area:** these pages are already behind a login. The owner adds a path rule for that folder as an extra layer and keeps the login as the real protection, because robots.txt is a request, not a lock.

This is only an illustration. Google's documentation points out that allowing training may improve its models' knowledge of topics where your content has expertise, and that allowing grounding lets AI features show links to your site, which can send visitors. Blocking removes those chances. Neither choice is wrong: it is a trade-off between visibility and control.

## What is coming next: one shared signal

On 30 October 2026, Google's Search Central blog announced plans to support a shared AI training control in robots.txt. It is based on work by the AIPREF working group at the IETF. The idea is that a site could state its training preference once, using a shared policy token, and have it understood by several AI providers instead of repeating separate rules for each.

According to that post:

- If a site uses the shared token to opt out of training and does not mention Google-Extended, Google plans to treat that as if Google-Extended were disallowed.
- Company-specific controls such as Google-Extended will keep working alongside the shared signal.
- Google says sites that specifically allow Google-Extended are eligible to appear in responses and receive clicks through grounding in Gemini Apps.
- Google's timing: the blog says Google aims to support the new control in 2027, and the documentation says early 2027.

This is a plan, not a live feature. Nothing needs to change today because of it, but it is worth knowing that the robots.txt approach is likely to grow.

## Common mistakes to avoid

1. **Expecting Google-Extended to remove you from AI Overviews.** It does not. Use the Search generative AI control for that.
2. **Blocking Googlebot to avoid AI.** That would take your site out of Search results. Googlebot is not the AI opt-out.
3. **Using noindex when you only want to opt out of training.** Noindex removes the page from Search entirely.
4. **Forgetting the other domains.** Rules apply per domain, so a blog on a subdomain or a separate domain needs its own robots.txt.
5. **Treating robots.txt as security.** It is a set of instructions for crawlers that choose to follow it. Private content needs a login.
6. **Assuming other companies follow Google's token.** Other AI companies publish their own crawler names and controls. Check each company's documentation.

## A short checklist

- Decide whether you want to be in AI features in Search, and whether you are happy for training and grounding in other Google AI products.
- If you want to limit training, add the Google-Extended rule to robots.txt.
- If you want to limit AI features in Search, use the Search generative AI control in Search Console.
- For a single page or passage, use max-snippet, data-nosnippet or nosnippet.
- Keep a copy of the old robots.txt, then open yoursite.com/robots.txt to confirm the new lines are live.

## Frequently asked questions

**Will blocking Google-Extended hurt Google rankings?**
Google states that Google-Extended is not used as a ranking signal and does not affect inclusion in Google Search.

**Does Google-Extended control AI Overviews?**
No. Google says AI Overviews and AI Mode are managed by the Search generative AI control in Search Console.

**Can a site opt out of training but keep AI features in Search?**
Yes. Disallow Google-Extended and leave the Search generative AI control unchanged.

**Does the new shared signal work today?**
Not yet. Google has said it plans to support it in 2027.

## Sources

- [How the Google-Extended Product Token Works (Google Crawling Infrastructure)](https://developers.google.com/crawling/docs/google-extended)
- [Control How Your Content Is Used for Generative AI at Google (Google Search Central)](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
- [Supporting a shared AI training control for websites (Google Search Central Blog, 30 October 2026)](https://developers.google.com/search/blog/2026/10/ai-training-control)
