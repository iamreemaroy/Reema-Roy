---
slug: raid-log-guide-with-template
title: "RAID Log: A Simple Guide With a Template"
seoTitle: "RAID Log: Simple Guide and Template"
description: "What a RAID log is, what goes under Risks, Assumptions, Issues and Dependencies, a copyable template and a simple weekly routine to keep it useful."
date: 2026-12-14T02:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - RAID log
  - Risk management
  - Project management
  - Project templates
linkedin: "Risks, assumptions, issues and dependencies get lost when they live in people's heads. A RAID log keeps them in one place.\n\nA simple guide with a template:"
image: /assets/blog/img/raid-log-guide-with-template.webp
imageAlt: "Cover reading RAID Log: A Simple Guide With a Template"
---

Most project surprises are not really surprises. Someone noticed the problem, mentioned it in a meeting, and then it was forgotten. A RAID log is a simple way to stop that happening.

## What is a RAID log?

A RAID log is one shared list of the things that could affect your project. RAID stands for:

- **Risks:** something that might happen and would cause harm if it did.
- **Assumptions:** something you are treating as true without proof yet.
- **Issues:** something that has already happened and needs action now.
- **Dependencies:** something your work needs from another person, team or system.

Some teams use "D" for Decisions. That is fine, as long as everyone on your project agrees what each letter means.

## The difference between a risk and an issue

This is where most logs go wrong. Ask one question: **has it happened yet?**

"The vendor may deliver the integration late" is a risk. You can still reduce the chance or prepare a fallback.

"The vendor has missed the delivery date" is an issue. Now you need an action, an owner and a date.

When a risk happens, move it to Issues instead of deleting it. You keep the history, and you can see whether your early warning was useful.

## A template you can copy

| ID | Type | Description | Impact | Likelihood | Owner | Next action | Review date | Status |
|---|---|---|---|---|---|---|---|---|
| R1 | Risk | Test environment may not be ready before testing starts | High | Medium | Platform lead | Confirm setup date | 18 Dec | Open |
| A1 | Assumption | Users will keep their current login method | Medium | — | Business analyst | Confirm with security team | 20 Dec | Open |
| I1 | Issue | Data export is missing two required fields | High | — | Data owner | Agree the fix and retest | 16 Dec | In progress |
| D1 | Dependency | Payment integration needs access from the finance team | High | — | Project manager | Raise access request | 15 Dec | Open |

The rows above are examples. Replace them with your own.

## How to write an entry people understand

For a risk, use this pattern: **because of** a cause, **this may happen**, **which would lead to** an effect.

Weak: "Testing risk."

Better: "Because test data is prepared by one person, testing may start late if they are unavailable, which would move the release date."

The longer version tells the reader what to do about it.

## Keep impact and likelihood simple

High, Medium and Low are enough for most projects. Agree what they mean before you start. For example, "High impact" could mean the release date or a key feature is affected.

Look first at entries that are high on both. Those need a plan now, not just a line in a list.

## A 20-minute weekly routine

1. **Check overdue actions.** Ask the owner what is blocking them.
2. **Review high items.** Has anything changed since last week?
3. **Test one or two assumptions.** Can any be confirmed or proven wrong?
4. **Add what is new.** Ask the team, "What are you worried about?"
5. **Close what is finished.** Write one line on how it ended.

Do this with the people who own the entries. A log updated by one person alone quickly stops matching reality.

## Common mistakes

- **No owner.** "The team" is not an owner. Use one name.
- **No next action.** A worry without an action is only a note.
- **Too many entries.** If everything is listed, nothing stands out. Close or merge old items.
- **Only shown in reports.** The log is a working tool, so use it during planning and reviews.
- **Fear of bad news.** If people are blamed for raising risks, they stop raising them.

## Where to keep it

A shared spreadsheet is enough for a small project. Larger teams may prefer a tracker such as Jira, so each entry can link to the related work. The best place is the one your team already opens every week.

## Start today

Create four tabs or one table with a "Type" column. Spend 30 minutes with your team and write down what could go wrong, what you are assuming, what is already broken and what you are waiting for. Give each line an owner and a review date.

That first conversation is often more valuable than the document itself.
