---
slug: incident-postmortem-lessons-37signals-key-exposure
title: "What a Good Incident Post-Mortem Looks Like: Lessons From 37signals' Public Report"
seoTitle: "Good Incident Post-Mortem: 37signals Example"
description: "37signals published a detailed report on a 30 December key exposure. See what it shares, why it works as a post-mortem, and how to write one for your own team."
date: 2027-01-02T10:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Post-mortem
  - Incident management
  - Risk management
  - Communication
  - Lessons learned
linkedin: "37signals published a detailed post-mortem of a 30 December incident. What it shares, why it works, and a simple structure for writing one for a project team:"
image: /assets/blog/img/incident-postmortem-lessons-37signals-key-exposure.webp
imageAlt: "Illustrated cover: What a Good Incident Post-Mortem Looks Like: Lessons From 37signals' Public Report"
---

When something goes wrong on a project, the hardest document to write is often the honest one. A good post-mortem says what happened, who was affected, why it happened and what will change, without hiding behind vague wording or pointing fingers.

On 30 December 2026, 37signals, the company behind Basecamp and HEY, had a security incident, and it published a detailed account of it. Whatever the incident itself says about security, the report is a useful example of how to write a post-mortem. This guide looks at what the report contains and turns it into a structure project teams can reuse. Facts were checked on 2 January 2027 against the company's page, which was last updated at 12:51 UTC on 1 January 2027 and says it will be updated as the remaining work lands.

## What happened, in brief

The report says that on 30 December someone outside 37signals used an internal key to read the details of 75,868 customer accounts from its billing system. The company says it had put that key in public code itself, more than a year earlier, and it calls the incident its fault.

It lists what was read for every account, including the owner's name and email address and the account's name, plan and opening date, and what was read for some accounts, such as invoice dates and amounts, billing addresses and card brand, last four digits and expiry date. It also says what was not read: passwords, full card numbers and anything customers keep in its products.

## Why the report works as a post-mortem

**It opens with the facts that matter most.** The scale, what was read, what was not read and what customers should watch for all come before any explanation. A reader can decide what to do in the first minute.

**It takes responsibility in plain words.** The report says the incident was the company's fault, apologises, and describes a chain of ordinary mistakes that people made. It does not blame a single person.

**It names each mistake, with a date.** The report lists four mistakes: using the same key for development and production for a new product on 19 June 2025, writing the key into the product's code on 26 November 2025, publishing the code on 2 December 2025, and marking the key as safe for the scanner on 3 December 2025 without checking it. It then names three more decisions that made things worse: the key worked from anywhere on the internet, it opened the accounts of every product, and records of closed accounts had been kept for longer than needed.

**It includes a timeline in one time zone.** Every entry is in UTC, from the first read at 11:02 on 30 December to the later steps on 31 December. The timeline is honest about weaknesses: automated monitoring spotted the activity almost two hours late and warned one person who was asleep, and the warning reached the on-call team at 13:30.

**It says what cannot be ruled out.** The report states that it cannot be sure nobody used the key before 30 December, because detailed logs go back only about a month, and it explains why logs are deleted after 30 days.

**It lists what was fixed and what comes next, with dates.** For example, it says the old key stopped working at 13:45, keys now work only from the company's own networks, and each product's key opens only that product's accounts. Planned work includes notifying the remaining data protection authorities by 2 January and deleting the records of old closed accounts by 15 January, with exceptions it names.

**It explains the lesson about judgement.** The report says every mistake was a reasonable call by someone who knew what they were doing, and that reasonable calls compound when each trusts the one before without testing the assumption. It then describes what it is changing so that the next mistake has to get past an impartial check.

## A reusable structure for a project post-mortem

The following outline is general good practice, modelled on the report above.

1. **Impact first.** Who or what was affected, how much, and what they should do now.
2. **What was and was not affected.** Be specific about both.
3. **Causes as a chain.** List each decision or mistake in order, with its date. Separate root causes from things that made the impact worse.
4. **Timeline.** Use a single time zone and include the gaps, such as late detection.
5. **Unknowns.** State what cannot be confirmed and why.
6. **Fixes already made.** Say what changed and when.
7. **Next steps with owners and dates.**
8. **Update note.** If the page is still changing, say so and show when it was last updated.

## Common mistakes in post-mortems

- Writing about a single person's error and not the chain of decisions around it.
- Leaving out the timeline, or mixing time zones.
- Promising fixes without dates.
- Hiding what is unknown.
- Publishing only after all the details are perfect. The report shows a page can go out early and be updated.

## Frequently asked questions

**What is a post-mortem?**
A written review after an incident or failure that explains what happened, why and what will change.

**Should a post-mortem name individuals?**
The 37signals report describes mistakes as decisions that people made and does not name individuals. Many teams take the same approach to focus on fixing the process.

**How long should one be?**
As long as it takes to cover impact, causes, timeline, unknowns, fixes and next steps. The structure matters more than the length.

**Does a project team need to publish one?**
Not necessarily. Many teams share post-mortems only internally. The structure works either way.

## Sources

- [How we exposed customer account details on December 30 (37signals)](https://37signals.com/notice/2026-12-30/post-mortem)
