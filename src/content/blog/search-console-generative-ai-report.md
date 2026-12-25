---
slug: search-console-generative-ai-report
title: "Search Console Generative AI Report: Clicks, CTR and Impression Share"
seoTitle: "Search Console Generative AI Report Explained"
description: "What the Search Console generative AI report shows for AI Overviews and AI Mode: clicks, CTR, impression share, query groups, API access and limits."
date: 2026-12-31T02:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Search Console
  - AI Overviews
  - AI Mode
  - SEO
  - CTR
  - Impression Share
image: /assets/blog/img/search-console-generative-ai-report.webp
imageAlt: "Illustrated cover: Search Console Generative AI Report: Clicks, CTR and Impression Share"
linkedin: "Search Console now shows clicks and click-through rate from AI Overviews and AI Mode, not only impressions. Here is how to read the report and what it still leaves out:"
---
A page can show up in an AI answer, but does anyone click? In December 2026, Google Search Console started answering part of it. The generative AI performance reports, which had focused on impressions, now show clicks and average click-through rate (CTR) too.

This guide explains what the report covers, what each number means, how to use it, and where its limits are. It is based on Google's announcements of 1 and 9 December 2026 and its help documentation, checked on 25 December 2026. Some features are still rolling out, so your own account may look different.

## What changed in December 2026

On 1 December 2026, Google announced four Search Console updates:

1. **Clicks and CTR** in the generative AI performance reports for Search and for Discover.
2. **AI query groups and impression share**, shown in the Search Console Insights report.
3. **Generative AI reporting for platform properties**, which covers verified YouTube, Instagram, TikTok and X accounts.
4. **Property groups**, a combined overview of a brand's related website and social properties.

On 9 December 2026, Google added generative AI performance data and platform properties to the Search Console API.

Older articles may still say that Search Console shows only impressions for AI features. That was true of the reports at first, but it is out of date now.

## What the report covers

The Search version of the report includes clicks and impressions from two features:

- AI Overviews
- AI Mode

Google says it expects to add to this list over time. Discover has its own separate generative AI report.

The report does **not** include data from experiments in Search Labs, from the Gemini app, or from other Google products outside Search. A link to your page inside a Gemini app answer will not appear here.

## The metrics in plain English

| Metric | What it means | Where to find it |
|---|---|---|
| Impressions | How many times links to your site were shown to a user in a generative AI feature | Generative AI performance report |
| Clicks | How many times a user clicked through to your site from such a feature | Generative AI performance report |
| CTR | Clicks divided by impressions | Generative AI performance report |
| Query groups | Sets of similar searches that led to your site appearing | Insights report |
| Impression share | The share of AI responses for a query group that included at least one link to your site | Insights report |

## How to open and read the report

Sign in to Search Console, choose your property and open the generative AI performance report for Search results. Google's help page, linked in the sources below, also has a direct link to it.

You will see a chart and a table. The chart shows total clicks, total impressions and CTR for the period. The newest data can be preliminary, shown as a dotted line, and may still change.

The table can be grouped four ways:

- **Pages:** the final URL that the AI feature linked to, after any redirects. Most data is assigned to the canonical URL rather than a duplicate.
- **Countries:** where the search came from.
- **Dates:** by day, week or month. All dates use Pacific Time.
- **Devices:** desktop, tablet or mobile.

You can also filter by search type. **Web: text-based** covers typed queries. **Web: multimodal** covers searches that use images, such as Google Lens, Circle to Search on Android or an uploaded picture.

### Why the chart and table totals may not match

The chart counts by property. If two pages from your site appear in the same AI response, the chart counts one impression. When the table is grouped by page, it counts by page instead. A difference between the two totals is expected and is not a reason to report a bug.

## Query groups and impression share

AI searches are often long and unique, so Google says it cannot show individual queries while meeting its privacy standards. Instead, the Insights report groups similar queries together.

A new card for generative AI features lists **top**, **trending up** and **trending down** query groups. Each group shows its impressions and, when it has more than 100 impressions, an impression share.

Impression share is a range, not an exact figure. There are five bands: 0–20%, 20–40%, 40–60%, 60–80% and 80–100%. A band of 20–40% means your site was linked in roughly that portion of the AI responses Google showed for the queries in that group.

Google is rolling this card out gradually, starting with a subset of properties. If you do not see it, that alone does not mean something is wrong with your site.

## A worked example

Google's API announcement includes a sample response for a made-up site, `example.com`, over November. The figures are Google's illustration, not real results:

| Page | Clicks | Impressions | CTR |
|---|---|---|---|
| `/guide` | 420 | 12,500 | 3.36% |
| `/overview` | 185 | 5,000 | 3.70% |

The CTR column is simple arithmetic: 420 divided by 12,500 is 0.0336, or 3.36%.

Here is how a site owner might read it:

- `/guide` brings more visitors, more than twice as many as `/overview`.
- `/overview` earns a slightly higher share of clicks each time it is shown.
- The gap between 3.36% and 3.70% is small. On its own it is not strong proof that one page is written better.

A sensible next step is to open both pages beside each other. Check which questions each one answers directly, whether the facts are current, and whether the page offers something a short AI summary cannot, such as a template, a comparison or a detailed walkthrough. Then look at the same two pages again for a later period before drawing a conclusion.

## Five ways to use the data

Google's guide to optimising for generative AI features suggests several uses. Put into a routine, they look like this:

1. **Study high-CTR pages.** Ask what they do well, such as answering related follow-up questions, and whether weaker pages could do the same.
2. **Separate steady pages from spikes.** Use compare mode to set a recent period against the one before. Note which pages keep earning impressions and which surged once, perhaps on news or a season.
3. **Watch trending-up query groups.** They can point to interests that are growing among your audience and suggest what to write next.
4. **Check impression share on core topics.** If it is low for a subject central to your business, review whether your content on it is current and complete.
5. **Include social channels.** If you publish video or social posts for the same brand, verify those accounts as platform properties and compare.

Google's guide is also clear about what not to do. Making many pages for every variation of a query, mainly to influence rankings or AI responses, breaks its scaled content abuse policy. It also says Search does not use `llms.txt` files and that no special schema markup is needed for AI features.

## Getting the data through the API

Developers can now request the same figures from the Search Analytics API by adding an optional `scope` setting with the value `generativeAi`. Google's sample request looks like this:

```
{
  "startDate": "2026-11-01",
  "endDate": "2026-11-30",
  "type": "web",
  "scope": "generativeAi",
  "dimensions": ["page"],
  "rowLimit": 10
}
```

Points to know before building a dashboard:

- Data is available for text-based Web, multimodal Web and Discover search types.
- History goes back to 18 May 2026.
- Average position and query-level breakdowns are not included.
- If a property has no generative AI impressions for the period, the response contains no rows.
- Existing API integrations keep working without changes.

## Property groups

A property group is built automatically when your account has at least two related, verified properties, and at least one of them is a platform property. Two websites alone do not qualify. The group appears at the top of the property selector and shows total clicks and impressions across the properties, plus how each one contributes to the generative AI figures.

In the first release you do not create these groups yourself, and Google is rolling them out gradually to a subset of users.

## If you cannot see the report

Google's help page says the report was rolled out to all properties worldwide by 31 August 2026. If it is still missing, check these:

- **Too few impressions.** This is the usual reason. A small or new site may not yet have enough.
- **Your site is excluded.** Search Console has a setting that controls whether your site is used in Search generative AI features. If the site is excluded, it is not eligible to be shown there.
- **The page is not indexed or cannot show a snippet.** Google says a page needs both to appear in these features.

Even when all requirements are met, Google does not guarantee that a page will be shown.

## Common mistakes

- **Adding AI figures to the normal totals.** The generative AI data is part of the Web search type in the main Performance report. Adding the two together counts it twice.
- **Expecting a list of exact queries.** The report offers query groups, not individual searches.
- **Looking for average position.** It is not part of this data.
- **Reading impression share as a ranking.** It shows how often a link to your site was included, not where it sat.
- **Judging from a few days.** Recent data can be preliminary, and small numbers swing widely.
- **Comparing chart and table totals.** They can count in different ways.

## A monthly checklist

| Step | Question to answer |
|---|---|
| Totals | Did AI impressions, clicks and CTR rise or fall against the previous period? |
| Pages | Which five pages brought the most clicks? |
| Outliers | Which pages have many impressions but very few clicks? |
| Topics | Which query groups are trending up or down, if the card is available? |
| Action | Which one or two pages will be improved this month? |

Keep the notes in one place, so next month's review starts from evidence rather than memory.

## FAQ

### Is AI Overview traffic separate from normal search traffic?

The generative AI report shows it separately, but it is also included in the Web search type of the main Performance report.

### Can the report show which search led to a click?

No. Query groups in the Insights report describe the themes of searches, not individual queries.

### Does the report cover the Gemini app?

No. It does not include the Gemini app or other Google products outside Search.

### Is a low CTR a problem?

Not by itself. Compare similar pages over the same period and look at the trend before changing anything.

### Do small sites get this data?

The reports are available worldwide, but a property needs enough generative AI impressions for data to appear.

## Sources

- [Google Search Central Blog: Search generative AI and property group performance](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- [Google Search Central Blog: Generative AI data and platform properties in the Search Console API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)
- [Search Console Help: Generative AI performance report (Search)](https://support.google.com/webmasters/answer/16984139)
- [Google Search Central: Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google Search Central: Controls for generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
