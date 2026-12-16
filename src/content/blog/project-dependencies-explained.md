---
slug: project-dependencies-explained
title: "Project Dependencies Explained: Types and How to Manage Them"
seoTitle: "Project Dependencies: Types and Examples"
description: "What project dependencies are, the four task relationships, how to tell logical from external ones, and a simple way to track them before they cause delays."
date: 2026-12-23T02:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Project dependencies
  - Project planning
  - Critical path
  - Scheduling
  - Risk management
linkedin: "Most schedule slips start with a task that was waiting on something nobody tracked.\n\nThe types of project dependencies, and a simple way to manage them:"
image: /assets/blog/img/project-dependencies-explained.webp
imageAlt: "Illustrated cover: Project Dependencies Explained: Types and How to Manage Them"
---

A project plan is rarely a list of tasks that can all start on Monday. Most tasks wait for something: an approval, a delivery, a decision, another team. Those waiting relationships are called dependencies, and unmanaged ones are a common reason schedules slip.

This guide explains the main types in plain English, shows how to spot the ones that matter, and gives you a simple routine for tracking them.

## What is a dependency?

A dependency means one task relies on another in some way. The task that has to happen first is the **predecessor**. The task that waits is the **successor**. A task can have several of each.

Getting a dependency wrong usually causes delays, which is why the University of Waterloo's project management office advises monitoring dependencies throughout a project and sharing them with the team.

## The four task relationships

Scheduling tools describe the timing link between two tasks in one of four ways.

| Type | Meaning | Example |
|---|---|---|
| Finish-to-start (FS) | The successor cannot start until the predecessor finishes | Content cannot be published until legal approval is done |
| Start-to-start (SS) | The successor cannot start until the predecessor starts | A supervisor observes a training session once the trainer starts teaching |
| Finish-to-finish (FF) | The successor cannot finish until the predecessor finishes | Release notes can be drafted early but only finalised once the final list of changes exists |
| Start-to-finish (SF) | The successor cannot finish until the predecessor starts | A support person ends their shift once the replacement begins |

Finish-to-start is the most common. The Wikipedia entry on project dependencies notes that the PMI Practice Standard for Scheduling recommends using it wherever possible and using the other types sparingly. Start-to-finish is the least intuitive of the four, so most plans lean on the other three.

## Three reasons a dependency exists

The four types describe timing. A second way to look at dependencies is to ask why the link exists.

- **Logical (or mandatory):** the nature of the work forces the order. A foundation goes in before the walls. A bug is fixed after it is found.
- **Resource:** two tasks need the same person, machine or budget. If one designer is needed for two tasks, they cannot be done at the same time unless you add capacity.
- **Preferential (or discretionary):** the team chose the order, but it could be changed. For example, finishing all copy before starting design.

This matters because only some dependencies are fixed. Preferential ones are the first place to look when you need to save time, since the order can be reshuffled.

## Internal and external dependencies

A third lens is who controls the work.

- **Internal** dependencies sit inside your team or organisation. You can usually manage them by moving deadlines or reassigning tasks.
- **External** dependencies rely on people outside your control: suppliers, clients, regulators or approval bodies. Asana's guide suggests confirming delivery dates early and adding buffer time.

One relationship can sit in several groups at once. A supplier delivering materials before a crew can build is finish-to-start, logical and external, all at the same time.

## A worked example: launching a new website page

Imagine a small team launching a new service page.

1. **Copy is written** (internal, logical).
2. **Legal reviews the copy** (external to the team, finish-to-start after step 1).
3. **Design builds the layout** (can start once the copy outline is agreed, so this is a start-to-start link to step 1).
4. **Developer builds the page** (finish-to-start after design).
5. **Final copy goes into the page** (finish-to-finish with legal review: the page cannot be called done until review is done).
6. **Launch** (finish-to-start after everything above).

Now suppose legal review slips by two days. Ask three questions:

- Is the legal task on the critical path? The critical path is the longest chain of dependent tasks, and it sets the earliest possible finish date. If legal sits on it, the launch moves. If there is spare time (float), it may not.
- What can the waiting people do in the meantime? The developer could build the page structure with placeholder text.
- Who needs to know? Tell the launch owner early if the date is at risk.

## How to manage dependencies: a simple routine

1. **List the deliverables.** Start from what each person or team will produce, not from the calendar.
2. **Ask what each owner needs.** For every task, ask what must exist before it can start or finish. Asana suggests writing each handoff as one simple sentence: what is needed, from whom, by when, and why.
3. **Sort them.** Mark each as internal or external, and as logical, resource or preferential. External and logical ones get the most attention.
4. **Give every dependency an owner and a date.** monday.com lists accountable ownership and early identification among its best practices.
5. **Find the critical path.** Those are the dependencies where a delay moves the end date.
6. **Draw it.** A Gantt chart or a simple board with "blocked by" links makes the web of tasks visible to everyone.
7. **Review it regularly.** Check dependencies in your weekly status meeting and update them when dates change.

## A one-page dependency log

You do not need special software. A table like this works:

| Task waiting | Waiting on | Type | Owner | Needed by | Status |
|---|---|---|---|---|---|
| Build service page | Approved copy from legal | FS, external | Project lead | 10 Jan | At risk |
| Final layout | Copy outline | SS, internal | Designer | 5 Jan | On track |

Review it for anything marked at risk and ask whether it sits on the critical path.

## Common mistakes

- **Treating every task as independent.** The plan looks short until real waiting is added.
- **Ignoring external dependencies.** These are the hardest to control, so they need earlier conversations and buffer time.
- **Confusing preference with necessity.** If a dependency is only a habit, challenge it.
- **No owner.** A dependency nobody owns will not be chased.
- **Setting it once and forgetting it.** Dates move, so the map must be updated.

## Quick checklist

- Every task has a clear predecessor or is confirmed as independent.
- External dependencies have a named contact and a confirmed date.
- The critical path is known.
- Each dependency has an owner.
- Dependencies are reviewed at every status meeting.

Dependencies are not a sign of a badly planned project. They are a normal part of any project that involves more than one person. The risk lies in not seeing them, so the habit of writing them down and giving each an owner pays off quickly.

## Sources

- [Task Relationship Dependencies, University of Waterloo Project Management Office](https://uwaterloo.ca/vpaf-project-management-office/methodology/project-management/planning/project-schedule/task-relationship-dependencies)
- [How to identify and manage task dependencies, Asana](https://asana.com/resources/project-dependencies)
- [Project dependencies: types, examples and best practices, monday.com](https://monday.com/blog/project-management/project-dependencies/)
- [Dependency (project management), Wikipedia](https://en.wikipedia.org/wiki/Dependency_%28project_management%29)
