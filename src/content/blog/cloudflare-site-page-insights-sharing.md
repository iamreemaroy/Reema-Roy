---
slug: cloudflare-site-page-insights-sharing
title: "Cloudflare Page Insights Sharing: What Changes on 15 January 2027"
seoTitle: "Cloudflare Page Insights: Keep On or Off?"
description: "Cloudflare starts sharing page insights with search and AI services on 15 January 2027. See what is shared, what is not, and how to turn it off."
date: 2026-12-30T13:30:00.000Z
author: Reema Roy
category: Websites & SEO
tags:
  - Cloudflare
  - SEO
  - AI search
  - crawlers
  - site management
image: /assets/blog/img/cloudflare-site-page-insights-sharing.webp
imageAlt: "Illustrated cover: Cloudflare Page Insights Sharing: What Changes on 15 January 2027"
linkedin: "Cloudflare starts sharing information about your pages with search and AI services on 15 January, and the setting is on unless you switch it off. Here is what to check:"
---

A new switch has appeared in the Cloudflare dashboard, and it is on by default. It is called **Share site and page insights**. From 15 January 2027, Cloudflare will use it to tell participating search and AI services which pages exist on a site, whether they load, and whether they have changed.

For many site owners that will be welcome. For some it will not. Either way, it is a decision worth making on purpose, with about two weeks left before sharing begins for existing sites. The details below were checked against Cloudflare's announcement and documentation on 30 December 2026.

## The short version

| Question | Answer |
| --- | --- |
| What is the setting? | Share site and page insights |
| Where is it? | Agent Readiness, then Overview, in the Cloudflare dashboard |
| Which plans? | Every plan |
| Default | On, unless switched off |
| Existing sites | Sharing starts 15 January 2027 |
| New sites | Included from signup since 8 December 2026 |
| Does it block crawlers when off? | No |
| Does it share page text or images? | No |

## Why Cloudflare is doing this

Crawlers mostly find pages by following links. A page that nothing links to, such as a timetable, an events calendar or a deadline notice, can sit unnoticed for a long time. Cloudflare already sees requests for those pages pass through its network, so it knows they exist.

The company tested the idea with OpenAI in a research pilot that began in July 2026. It covered sites making up about 1% of Cloudflare's network, and Cloudflare reports that OpenAI discovered and indexed hundreds of millions of web pages it had not seen before. The 15 January change extends the approach to every site on Cloudflare.

There is a second aim: less wasted crawling. Cloudflare says that in November more than 30% of named crawler requests were redundant, fetching the same data more than once. A service that already knows a page is unchanged, broken or redirected could skip the visit. That saving is still being measured, so treat it as a goal and not a proven result. Cloudflare also says some sites may see more crawling at first, as newly found pages are indexed.

## What gets shared

The documentation describes two levels of information.

**About the whole domain:**

- Total requests and successful page views
- Requests by visitor country
- Responses by content type
- The share of requests that look automated
- Content and security categories for the domain
- The domain's registration date, from public records

**About individual HTML pages:**

- The hostname and path, without the query string
- Estimated number of requests, including status codes such as 404, 410, 500 or 503
- Country and device breakdowns, when there are enough different visitors
- Labels such as web page, login, checkout or RSS feed
- Verified phishing indicators
- For sampled pages, a shortened one-way fingerprint of the content, word and number counts, and whether it changed over periods from 1 hour to 30 days

That last item is worth reading twice. The text of a page is not handed over, but Cloudflare does process it to work out things like whether it changed and how long it is. The documentation says so plainly.

## What is not shared

Cloudflare says recipients do not get the text, images or files on your pages. They also get nothing about individual visitors: no IP addresses, cookies or accounts. Traffic figures are totals.

Addresses are filtered before sharing. Query strings are removed, so a link ending in a token is passed on without it. Addresses that look personal, such as password reset or unsubscribe links, are left out. So are scripts, stylesheets, images, redirects and many API endpoints.

Do not lean too hard on that filter. The documentation calls it best effort and says it will not catch every address meant for one person. If your site puts a name, an order number or a secret key in the path itself, fix that whatever you decide about this setting.

## The part many people will miss: the verifier

To check that a page can be reached, Cloudflare may request it, and may run its JavaScript to read it. These visits use the user agent **Cloudflare-Verifier**. The announcement says it will fetch pages Cloudflare already knows about, not follow links to explore a site. The 8 December announcement described the verifier as coming soon, so check your logs to see when it actually appears.

Here is the catch. The documentation says that when sharing is enabled, the verifier **ignores wildcard disallows** in robots.txt. So a rule like this will not stop it:

```
User-agent: *
Disallow: /drafts/
```

To keep the verifier out of a section, name it directly, or block it with a WAF rule:

```
User-agent: Cloudflare-Verifier
Disallow: /drafts/
```

Pages and sites where the verifier is blocked this way are excluded from insights. Remember too that robots.txt is a request to crawlers, not a lock. Anything private should sit behind a login.

## Your other controls still apply

Turning sharing on does not override WAF rules, bot management, AI Crawl Control or robots.txt rules aimed at search and AI crawlers. A crawler you have blocked stays blocked. The setting also leaves Crawler Hints, IndexNow, Bot Preference Sync, managed robots.txt and your own robots.txt file as they were.

Cloudflare says it shares insights with services whose crawlers follow its responsible AI bot principles: they identify themselves, state their purpose and respect site owners' choices.

## How to check or change the setting

In the dashboard:

1. Sign in and select the account and domain.
2. Open **Agent Readiness**, then **Overview**.
3. Find the **Share site and page insights** card.
4. Switch it on or off.
5. Repeat for every other domain. There is one setting per domain.

If you manage many domains, there are other routes. The Cloudflare CLI reads the value with this command:

```
cf zones settings get site_insights_sharing --zone example.com
```

The Zone Settings API and the Terraform provider use the same setting name, `site_insights_sharing`, with the values `on` and `off`. Changing it through the API needs a token with permission to edit zone settings.

Turning it off stops new insights from being shared. It does not recall what has already gone out. That is why anyone who wants to opt out should act **before 15 January**, when nothing has yet been sent for an existing site.

## Should you leave it on?

There is no single right answer. This table may help.

| Your site | Leaning | Reason |
| --- | --- | --- |
| Blog, portfolio or small business that wants to be found | Leave on | New and little-linked pages have a better chance of being discovered |
| Documentation or help centre that changes often | Leave on, watch logs | Change signals may help services revisit updated pages |
| Publisher cautious about AI services | Review first | Decide whether discovery by AI services fits your policy |
| Private tool, client portal or staging site | Turn off | There is nothing you want discovered |
| Site with personal data in addresses | Turn off and fix | Filtering will not catch everything |
| Client sites under contract | Ask the client | The choice belongs to whoever owns the data and the risk |

The leanings are general advice, not Cloudflare's guidance.

## What it will not do

Switching it on is not a ranking tactic. Cloudflare's own documentation is clear that discovery is not indexing. A service that learns a page exists may still choose not to crawl, index, rank or cite it. No extra traffic is promised.

It is also not instant. Insights are currently sent in batches that each summarise 24 hours. A price change made this morning is not announced this morning.

## A worked example

Imagine an agency looking after three domains through Cloudflare: its own marketing site, a client's online shop and a staging copy used for testing.

The marketing site has case studies that few other sites link to. The agency wants them found, so it leaves sharing on.

The shop belongs to someone else. The agency sends a two-line note explaining what would be shared and asking for a yes or no by 8 January. It also checks that order pages sit behind a login and that no order numbers appear in public paths.

The staging site should not be discoverable at all. The agency switches sharing off, confirms the site asks for a password, and records the change.

Finally, it notes the current crawler traffic and AI referrals for the first two sites. Without a starting figure, nobody can tell later whether anything moved.

## A checklist before 15 January

- List every domain you run on Cloudflare, including old and test ones.
- Check the setting on each, and write down the decision and who made it.
- Get client approval where the site is not yours.
- Look for personal details or tokens inside page paths.
- Protect private areas with a login, not only robots.txt.
- Name Cloudflare-Verifier in robots.txt or a WAF rule for sections it should not fetch.
- Record crawler and referral figures now, to compare later.
- Add a reminder for late January to check server load and logs.

## Common mistakes

**Assuming off means blocked.** Turning sharing off only stops Cloudflare sending insights. Crawlers you allow will still visit.

**Relying on a wildcard rule.** `User-agent: *` does not stop the verifier while sharing is on.

**Checking one domain and stopping.** The switch is set separately for each.

**Expecting a traffic jump.** If referrals rise in February, many things could explain it.

## Frequently asked questions

**Is any action required?**
No. Without any change, sharing begins on 15 January for existing sites.

**Is page content used for AI training?**
The insights are metadata, and page content is not shared with recipients. Cloudflare's post about the pilot says that research used metadata for search and discovery rather than sharing page content for model training. Access by training crawlers is controlled separately.

**Can it be switched back on later?**
Yes. It can be turned off or on again at any time.

**What if a site is not on Cloudflare?**
This setting does not apply to it.

**What if Cloudflare only handles DNS?**
The documentation says page observations come from requests passing through Cloudflare's network. If a site's traffic does not pass through it, check the dashboard and Cloudflare's documentation for that setup rather than assuming either way.

## Sources

- [Making sites using Cloudflare easier to find (Cloudflare Blog)](https://blog.cloudflare.com/ai-discovery/)
- [Share site and page insights (Cloudflare documentation)](https://developers.cloudflare.com/agent-readiness/features/page-insights/)
- [Cloudflare and OpenAI: making AI discovery better for everyone (Cloudflare Blog)](https://blog.cloudflare.com/cloudflare-openai-discovery-agentic-web/)
