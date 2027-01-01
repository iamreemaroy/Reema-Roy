---
slug: atlassian-connect-end-of-support-jira-teams
title: "Atlassian Connect Support Ends 31 January 2027: What Jira Teams Should Check"
seoTitle: "Atlassian Connect Ends 31 Jan: Jira Checklist"
description: "Atlassian Connect reaches end of support on 31 January 2027. See what changes for Jira and Confluence apps and what admins and project teams should check now."
date: 2027-01-02T03:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Atlassian
  - Jira
  - Confluence
  - Forge
  - Marketplace apps
  - Tool management
linkedin: "Atlassian Connect reaches end of support on 31 January 2027. What that means for Jira and Confluence apps, and a short checklist for project teams:"
image: /assets/blog/img/atlassian-connect-end-of-support-jira-teams.webp
imageAlt: "Illustrated cover: Atlassian Connect Support Ends 31 January 2027: What Jira Teams Should Check"
---

Most Jira and Confluence setups depend on a few add-on apps: checklists, time tracking, roadmaps, approvals, reports. Many of those apps were built on a technology called Atlassian Connect. Atlassian has announced that Connect reaches end of support on 31 January 2027.

The announcement is written for the developers who build those apps, so it is easy for the people who use them to miss. This guide explains what the date means in plain terms, what Atlassian says will happen afterwards, and what a project team or Jira admin can check now. Facts were checked on 2 January 2027 against Atlassian's post "Getting Ready for Connect End of Support", published on 3 August 2026 and updated on 20 October 2026.

## What is happening

Atlassian is retiring Connect, the older way of building apps for Jira and Confluence, in favour of a newer platform called Forge. The post says the end-of-support date was extended from December 2026 to 31 January 2027, to give partners and developers more time around holidays and annual planning cycles.

The post applies to Connect apps for Jira and Confluence. Bitbucket Connect has its own information.

## The timeline Atlassian published

| When | What happened or happens |
|---|---|
| 31 January 2025 | Atlassian announced its intent to end support for Connect |
| March 2025 | The end-of-support timeline was announced |
| September 2025 | New Connect apps stopped being accepted on the Marketplace |
| March 2026 | Apps with a Connect descriptor could no longer receive updates |
| 31 January 2027 | Connect end of support begins |

The post also says that, since the announcement, more than 95% of paid app seats have moved to Forge. That figure comes from Atlassian's post of August 2026, so it may have risen since.

## What end of support means

According to the post, once Connect becomes unsupported:

- Atlassian will only address critical security patches.
- Support service-level targets will be relaxed.
- Connect will no longer evolve alongside the Atlassian platform.
- Connect capabilities will face shorter deprecation windows and can be removed with much less notice.

The post adds that Connect apps will not stay in a steady state. Breakages are expected to become more frequent and the user experience to degrade. It says some platform changes could cause apps to stop working without advance notice. Atlassian's direction is clear: developers should not plan to maintain apps on Connect long-term.

## What this means for the people who use the apps

End of support does not switch apps off on 31 January. The post describes a gradual decline: fewer fixes, less compatibility and more risk over time. For a team, the practical questions are about the apps themselves.

The post also describes what happens when an app moves to Forge. Depending on the app's design, customers may need to upgrade to a new version or approve updated permissions. Atlassian says listing changes happen behind the scenes and customers should not see any impact, but an admin may still be asked to approve something.

## A checklist for admins and project teams

The steps below are general good practice, not a list from Atlassian's post.

1. **List every app installed in Jira and Confluence.** Note who uses it and what work depends on it.
2. **Check which apps were built on Connect.** The vendor's documentation or support team can say. The post describes a warning about Connect end of support on the Connected Apps admin page, which developers can replace with their own message and a link to their migration plan.
3. **Ask each vendor for its migration date.** The post says developers are encouraged to publish a migration plan, and a Forge module lets them link it inside the admin hub.
4. **Rank apps by how critical they are.** An app that holds approvals, time records or release checklists needs an earlier answer than a cosmetic add-on.
5. **Plan for a version upgrade and a permissions approval.** Choose a quiet period, and check who is allowed to approve app permissions.
6. **Test after each upgrade.** Open the screens and workflows that depend on the app, and check that data is still present.
7. **Have a fallback.** If a vendor has no plan, look for an alternative or a way to export the data.

## Common mistakes

- Assuming nothing changes because the apps still work on 31 January.
- Waiting until an app breaks to ask the vendor about its plans.
- Approving new app permissions without reading what they allow.
- Treating the migration as only a technical job. It also involves people, timing and training.

## Frequently asked questions

**When does Atlassian Connect reach end of support?**
On 31 January 2027, after Atlassian extended the date from December 2026.

**Do apps stop working on that date?**
The post does not say that apps are switched off. It says only critical security patches will be addressed afterwards, and that breakages will become more frequent.

**Does this affect Jira and Confluence?**
Yes. The post applies to Connect apps for Jira and Confluence.

**What is Forge?**
Atlassian's newer platform for building apps. The post says more than 95% of paid app seats had moved to it by August 2026.

**Who needs to act?**
App developers do the migration. Admins and teams can check which apps are affected and ask vendors for their plans.

## Sources

- [Getting Ready for Connect End of Support (Atlassian)](https://www.atlassian.com/blog/development/getting-ready-for-connect-end-of-support)
