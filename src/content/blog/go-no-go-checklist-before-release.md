---
slug: go-no-go-checklist-before-release
title: "Go/No-Go Checklist Before a Software Release"
seoTitle: "Go/No-Go Checklist for Software Releases"
description: "A practical go/no-go checklist for software releases: entry criteria, who decides, rollback planning and how to record the decision so nothing is assumed."
date: 2026-12-15T02:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Go/no-go
  - Release management
  - Software delivery
  - Checklist
linkedin: "Release day is a bad time to discover that everyone assumed someone else had checked.\n\nA short go/no-go checklist, with who decides and how to plan a rollback:"
image: /assets/blog/img/go-no-go-checklist-before-release.webp
imageAlt: "Illustrated cover: Go/No-Go Checklist Before a Software Release"
---

A release rarely fails because nobody cared. It fails because one person assumed another had checked something. A go/no-go review replaces those assumptions with a short, written decision.

## What is a go/no-go review?

It is a meeting, or a written check, held shortly before a release. The team compares the evidence with criteria agreed earlier and decides whether to release.

Public projects show how strict this can be. In [Fedora's Go/No-Go meeting](https://fedoraproject.org/wiki/Go_No_Go_Meeting), development, quality and release engineering decide whether the release criteria are met. If they are not, the release is delayed by a week. [WooCommerce](https://developer.woocommerce.com/docs/contribution/releases/readiness/) keeps written checklists so each release leaves a record of what was checked, what was decided and by whom.

Your team may not need that level of formality. The idea still holds: agree the rules first, then judge against them.

## Agree the criteria before the pressure starts

Criteria written on release day tend to bend to fit the result. Write them when planning the release, and make each one answerable with yes or no.

Weak: "Testing is mostly complete."

Better: "All planned test cases have run, and no open defect is marked as blocking."

## The checklist

| Area | Question | Evidence | Owner |
|---|---|---|---|
| Scope | Is everything in the release listed and agreed? | Release notes or ticket list | Product owner |
| Testing | Have the planned tests run, with no blocking defects open? | Test report | Test lead |
| Acceptance | Have the intended users or their representative accepted it? | Sign-off record | Business owner |
| Data | Are data changes tested and backed up? | Migration test and backup check | Data owner |
| Security | Are required security checks complete? | Scan or review result | Security contact |
| Deployment | Are the steps written and rehearsed? | Run book | Release lead |
| Rollback | Can the change be reversed, and who decides? | Rollback steps | Release lead |
| Monitoring | Will someone notice if it breaks? | Alerts and dashboard | Operations |
| Support | Does the support team know what is changing? | Briefing note | Support lead |
| Communication | Do affected people know the time and impact? | Message sent | Project manager |

Remove rows that do not apply, and add the ones your product needs.

## Name who decides

A review with fifteen opinions and no decision maker ends in "let's see". Name the people who can say yes or no before the meeting. For many teams that is a product owner and a release lead. State what happens when they disagree.

## Three possible outcomes

- **Go:** every criterion is met.
- **Go with conditions:** a small gap remains. Each condition needs an owner, a deadline and a way to check it is done.
- **No-go:** a blocking criterion is not met. Record the reason and set a new review date.

"Go with conditions" is useful, but easy to abuse. If a condition could stop users doing their main task, it is a no-go.

## Plan the rollback before you need it

Ask three questions. What would make the team reverse the release? Who makes that call? How long does reversing take? Some changes, especially to data, cannot simply be undone. If that is the case, say so in the review and plan a fix-forward route.

## Run the meeting in 30 minutes

1. State the release and the time window.
2. Read each criterion and record yes, no or not applicable.
3. Look only at the evidence for items that are not a clear yes.
4. Ask the decision makers for the outcome.
5. Write down the decision, conditions and next check.

Send the record to everyone affected the same day. It takes a few minutes and settles later arguments about what was agreed.

## After the release

Check the monitoring and support queue at agreed times, and confirm any conditions are closed. At the next retrospective, ask which check caught something and which added no value. A checklist that never changes slowly stops being read.

## A worked example

A team plans to release a new online booking form on Thursday evening. At the review, eight criteria are a clear yes. Two are not.

The first is a small layout fault on one older phone. Users can still book. The team records "go with conditions": a developer owns the fix, it is due within a week, and the tester confirms it.

The second is that the confirmation email has not been tested with the live mail service. A customer who books and hears nothing may book again or assume it failed. That affects the main task, so the answer is no-go until the test is done.

The test takes an hour the next morning, the result is recorded, and the release moves by one day. The delay is small and the reason is written down.

## Questions teams often ask

**Is a go/no-go review needed for small changes?** A short written check is usually enough for a low-risk change that is easy to reverse. Keep the meeting for changes that affect many users, money or data.

**Who should attend?** The decision makers and the people holding evidence. Others can read the record.

**Can the decision be changed later?** If new information appears before release, yes. Record what changed and who decided.

## Sources

- [Fedora Project Wiki: Go/No-Go Meeting](https://fedoraproject.org/wiki/Go_No_Go_Meeting)
- [WooCommerce developer docs: release readiness](https://developer.woocommerce.com/docs/contribution/releases/readiness/)
