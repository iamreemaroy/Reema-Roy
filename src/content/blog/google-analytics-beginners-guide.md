---
slug: google-analytics-beginners-guide
title: "Google Analytics for Beginners: What, Why and How"
seoTitle: "Google Analytics 4 for Beginners: A Simple Guide"
description: "New to Google Analytics? Learn what it is, how GA4 works and why it matters, with simple setup steps and practical tips for beginners."
date: 2025-09-02T12:59:00.000Z
author: Reema Roy
category: Website Development
tags:
  - Google Analytics
  - GA4
  - Website analytics
  - GA4 setup
  - Beginners
image: /assets/blog/img/google-analytics.webp
imageAlt: "Cover image for “Google Analytics - What, Why & How : Everything
  Every New User Should Know”"
featured: false
updated: 2026-12-13T02:30:00.000Z
---

Google Analytics is a free tool that shows how people find and use your website or app: how many visit, where they come from, what they view and which actions they take. The current version is Google Analytics 4 (GA4).

## From Universal Analytics to GA4

The older version, Universal Analytics, organised data mainly around sessions. It stopped processing new data in July 2023. GA4 records **events** instead: a page view, a scroll, a download and a purchase are all events. One property can cover both a website and an app.

## The words you will meet

| Term | Meaning |
|---|---|
| Event | Something that happened, such as a click or page view |
| Key event | An event you mark as important, such as a contact form sent |
| Session | A period during which someone uses your site |
| Engaged session | A session longer than 10 seconds, with a key event, or with 2 or more page views |
| Engagement rate | The share of sessions that were engaged |
| Bounce rate | The share of sessions that were not engaged |

These definitions come from [Google's engagement rate help page](https://support.google.com/analytics/answer/12195621). What older guides call "conversions" inside Analytics are now [key events](https://support.google.com/analytics/answer/9267568).

## Who counts as a user?

[Google describes several user measures](https://support.google.com/analytics/answer/12253918):

- **Total users:** everyone who triggered any event in the period.
- **Active users:** those who engaged with the site or app.
- **New users:** people visiting for the first time.
- **Returning users:** people who had started at least one earlier session.

Because these are counted differently, they will not always add up neatly. That is normal.

## How to set it up

Following [Google's setup guide](https://support.google.com/analytics/answer/9304153):

1. Go to analytics.google.com and create an account.
2. Create a property, choosing your time zone and currency.
3. Add a **web data stream** with your website address.
4. Install the Google tag immediately after the `<head>` on every page, or add it through Google Tag Manager or your website platform.
5. Check the Realtime report. Data can take up to 30 minutes to start appearing.

## Turn on enhanced measurement

[Enhanced measurement](https://support.google.com/analytics/answer/9216061) collects common actions without extra code, including page views, scrolls to near the bottom of a page, clicks to other websites, site searches, video plays, file downloads and form interactions. Check which options are on, so you know what you are collecting.

## Privacy comes first

Analytics uses cookies. Tell visitors what you collect in your privacy policy, ask for consent where the law requires it, and never send names, email addresses or other personal details into Analytics.

## A worked example

A freelance designer wants to know which pages bring enquiries. They set up GA4 and mark the "contact form sent" event as a key event. After a month, they see that a portfolio page gets modest traffic but leads to many of the enquiries, while a popular blog post leads to none. They link to the portfolio from that post and check again the following month.

The lesson: decide what success looks like first, then measure it.

## Reports to open first

- **Realtime:** confirms that data is arriving and shows current activity.
- **Acquisition:** shows the channels that bring visitors, such as search, social media, referrals or direct visits.
- **Engagement:** shows which pages and events people interact with.

Menu names can differ between accounts, so use the search box in Analytics if you cannot find one.

## Beginner mistakes to avoid

- Installing the tag twice, which can count page views twice.
- Marking too many events as key events, so none of them stands out.
- Forgetting to check the site again after a redesign or platform change.
- Reading one day of numbers as a trend. Compare weeks or months instead.

## A simple weekly check

- Where did visitors come from?
- Which pages did they land on?
- Were key events recorded?
- Did anything change sharply, and why?
- What is one thing to improve this week?

## Common questions

**Is GA4 free?** Yes, the standard version is free. A paid enterprise version, Analytics 360, also exists.

**Why do numbers differ from other tools?** Tools define visits and users differently, and cookie choices and blockers affect what gets recorded.

**Can I make my own reports?** Yes. You can customise reports in Analytics, or connect it to Google's Data Studio (called Looker Studio for a few years).

**Does it replace Search Console?** No. Search Console shows how your site appears in Google Search. Analytics shows what people do after they arrive. They work well together.

## Sources

- [Analytics Help: set up Analytics for a website](https://support.google.com/analytics/answer/9304153)
- [Analytics Help: user metrics](https://support.google.com/analytics/answer/12253918)
- [Analytics Help: engagement rate and bounce rate](https://support.google.com/analytics/answer/12195621)
- [Analytics Help: enhanced measurement](https://support.google.com/analytics/answer/9216061)
