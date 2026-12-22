---
slug: how-to-write-release-notes
title: "How to Write Release Notes People Can Actually Use"
seoTitle: "How to Write Release Notes, With a Template"
description: "Write clear release notes: what to include, how to group changes, how to flag breaking changes and versions, with a template and a worked example."
date: 2026-12-26T02:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Release Notes
  - Changelog
  - Software Delivery
  - Versioning
  - Project Management
image: /assets/blog/img/how-to-write-release-notes.webp
imageAlt: "Illustrated cover: How to Write Release Notes People Can Actually Use"
linkedin: "Release notes are often a pasted list of commits that readers cannot use. Here is a simple structure, a template and a worked example:"
---
Release notes answer three questions for the person reading them: what changed, who does it affect, and is there anything to do?

Many notes answer none of these. They are a list of ticket numbers, a dump of commit messages, or one line saying "bug fixes and improvements". The work was done, but the reader cannot tell what it means for them.

## Release notes and changelogs

The two terms overlap, and teams use them differently. A useful working split:

- A **changelog** is the running record. The Keep a Changelog project describes it as a curated, chronological list of notable changes for each version of a project.
- **Release notes** are the message about one particular release, written for the people receiving it. They can link to the changelog for detail.

The important word in that description is *curated*. Someone chooses what matters and explains it. Keep a Changelog advises against using commit log diffs as a changelog because they are full of noise.

## Decide who is reading

A developer calling your API and a person using your app need different things. Before writing, name the main reader, then describe each change from their side.

| Written from the team's side | Written from the reader's side |
| --- | --- |
| Refactored export service | Large report exports no longer time out |
| Added index to orders table | The order history page loads faster |
| Deprecated v1 auth endpoint | Version 1 sign-in will be removed; switch to version 2 |

Only promise what you have checked. If the team has not measured a speed gain, do not quote one.

## Group changes by type

Grouping lets readers jump to what concerns them. Keep a Changelog suggests six headings:

| Heading | What goes under it |
| --- | --- |
| Added | New features |
| Changed | Changes to existing behaviour |
| Deprecated | Features that will be removed soon |
| Removed | Features that are now gone |
| Fixed | Bug fixes |
| Security | Changes that address vulnerabilities |

Leave out headings with nothing under them. Put the newest release first, and show its date. Writing dates as year, month, day (2026-03-04) avoids the confusion between day-first and month-first formats.

## Make breaking changes impossible to miss

If you only have time for one part, list the deprecations, removals and breaking changes. These are the items that can stop someone's work.

For each one, say:

- What stops working, or what behaves differently
- Who is affected
- What the reader should do
- By when

Announce a deprecation in a release **before** the one that removes the feature, so people have time to move.

## Use version numbers that mean something

Many software projects follow Semantic Versioning, which writes versions as MAJOR.MINOR.PATCH.

| Part | Increase it when | Example |
| --- | --- | --- |
| MAJOR | A change breaks compatibility with the public API | 2.4.1 to 3.0.0 |
| MINOR | A backward-compatible feature is added, or something is deprecated | 2.4.1 to 2.5.0 |
| PATCH | A backward-compatible bug is fixed | 2.4.1 to 2.4.2 |

Versions that start with 0 are for early development, where anything may change. Once a version is released, do not alter its contents. Publish a new version instead.

Semantic Versioning is designed around a public API. For a website or an internal tool without one, a release date may be a perfectly good label. Whichever you use, stick to it and say which it is.

## A template

```
Version X.Y.Z (YYYY-MM-DD)

Summary: one or two sentences on why this release matters.

Action needed: what readers must do, and by when. Write "None" if nothing.

Added
- 

Changed
- 

Deprecated
- 

Fixed
- 

Known issues
- 

Help: where to report a problem.
```

The "Action needed", "Known issues" and "Help" lines are practical additions rather than part of any standard. Remove the headings you do not need.

## A worked example

This example is invented to show the format. It is for a small booking tool.

> **Version 2.5.0 (2026-03-04)**
>
> You can now move a booking without cancelling it.
>
> **Action needed:** if you still use the old calendar link, copy the new link from Settings before version 3.0.0.
>
> **Added**
> - Reschedule button on every upcoming booking
>
> **Deprecated**
> - The old calendar link. It works in this release and will be removed in 3.0.0.
>
> **Fixed**
> - Confirmation emails now show the time in the customer's own time zone
>
> **Known issues**
> - The reschedule button does not yet appear for group bookings

The reader learns the main change in one line and sees the only thing they need to do before reading the detail.

## Let tools draft, then edit

If the team works in GitHub, it can generate release notes automatically. The draft lists merged pull requests and contributors and links to the full changelog. A file at `.github/release.yml` lets you group pull requests into categories by label and leave out chosen labels or authors.

That saves collecting time, but the output is only as clear as the pull request titles and labels. Read the draft, rewrite the items users will notice, remove what they will not, and add any action they need to take.

A habit that helps: keep an **Unreleased** section at the top of the changelog and add a line when each change is merged. On release day, move those lines under the new version.

## Checklist before publishing

- [ ] The first lines say what matters most
- [ ] Breaking changes and required actions are clearly marked
- [ ] Each item is written for the reader, without internal code names
- [ ] Changes are grouped, with no empty headings
- [ ] Version or date is shown
- [ ] Known issues are honest and current
- [ ] No sensitive detail, private names or internal links are included
- [ ] Someone outside the build team has read it and understood it

## Start with the next release

There is no need to rewrite past releases first. Take the next one, name the reader, sort the changes under a few headings, and state any action needed at the top. That alone makes the notes far easier to use.

## Sources

- [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/)
- [GitHub Docs: Automatically generated release notes](https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes)
- [Semantic Versioning 2.0.0](https://semver.org/)
