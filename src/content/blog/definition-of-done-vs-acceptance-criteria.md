---
slug: definition-of-done-vs-acceptance-criteria
title: "Definition of Done vs Acceptance Criteria: What Is the Difference?"
seoTitle: "Definition of Done vs Acceptance Criteria"
description: "Definition of Done and acceptance criteria both describe 'finished', but at different levels. Learn what each covers, who uses it and how to write both."
date: 2026-12-28T02:30:00.000Z
author: Reema Roy
category: Project Management
tags:
  - Definition of Done
  - Acceptance criteria
  - Scrum
  - Agile
  - User stories
  - Quality
image: /assets/blog/img/definition-of-done-vs-acceptance-criteria.webp
imageAlt: "Illustrated cover: Definition of Done vs Acceptance Criteria: What Is the Difference?"
linkedin: "A task can meet every requirement on the ticket and still not be ready to ship.\n\nThe difference between acceptance criteria and a Definition of Done:"
---

A developer says a task is done. The product owner opens it and finds a missing error message. The tester finds that nothing was tested in a second browser. Everyone used the word "done", yet each person meant something different.

Two tools exist to close that gap: **acceptance criteria** and the **Definition of Done**. They sound alike and are often mixed up. This guide explains what each one is, how they differ and how to use them together.

## The short answer

- **Acceptance criteria** describe what one specific item must do. They change from item to item.
- **The Definition of Done (DoD)** describes what must be true of every finished item on the product. It stays the same from item to item.

Mike Cohn of Mountain Goat Software frames it as two questions. Acceptance criteria answer "what must this specific item do?" The Definition of Done answers "what must be true of completed work on this product?" An item is not finished until it satisfies both.

## What are acceptance criteria?

Acceptance criteria are the conditions a single backlog item must meet to be accepted. They are written from the user's point of view and are specific to that item.

Take a "save for later" button in an online shopping cart. Its acceptance criteria could be:

1. Clicking the button moves the item out of the cart and into a saved list.
2. The saved list shows every item that has been saved.
3. The count of saved items updates when an item is added.

This example follows the one used in a Scrum.org article on the topic. Notice that every line is about this one feature. None of them would make sense for a different story, such as changing a delivery address.

Good acceptance criteria are:

- **Testable.** Someone can check each line and say yes or no.
- **Written in plain language.** The business side and the technical side read them the same way.
- **Focused on behaviour.** They say what the user sees or can do, not how the code is built.

## What is the Definition of Done?

The Scrum Guide describes the Definition of Done as a formal description of the state of the Increment when it meets the quality measures required for the product. An Increment is a usable piece of the product, and the Guide says that as soon as a backlog item meets the Definition of Done, an Increment is born.

The DoD is a shared checklist that applies to all, or nearly all, items. A typical software example, drawn from the Mountain Goat Software description, looks like this:

- The item meets its own acceptance criteria.
- The code is checked in.
- Automated tests pass.
- The product works in the supported browsers.

Scrum.org's article gives similar examples: passing automated tests, meeting coding guidelines and updating documentation. It describes the DoD as a quality promise made from the team's perspective, created for the product rather than for individual items or sprints, though it can improve as the team matures.

The idea is not limited to software. Mountain Goat's example for a marketing asset is: copy and design approved, links, dates and prices checked, and the asset scheduled or published.

## Side by side

| | Acceptance criteria | Definition of Done |
|---|---|---|
| Scope | One backlog item | The whole product (all or most items) |
| Answers | What must this item do? | What must be true of any finished work? |
| Perspective | The user | The team's quality standard |
| Changes | Every item has its own | Stays stable, reviewed from time to time |
| Example | "Users can search by price range" | "The work has been tested and integrated" |

The search example in the last row comes from Mountain Goat Software's wine-shop illustration.

## Worked example: a contact form

Imagine a small website team adding a contact form.

**Acceptance criteria for the form**

1. The visitor can enter a name, an email address and a message.
2. A message cannot be sent if the email address is empty or invalid, and an error explains why.
3. After a successful send, a thank-you message appears.
4. The site owner receives the message.

**Definition of Done for the team (shared by every item)**

- Acceptance criteria are met.
- The change is reviewed by a second person.
- Tests have been run and pass.
- The page works on the supported browsers and on a phone.
- Documentation or help text is updated where needed.

Now imagine the form passes all four acceptance criteria but nobody checked it on a phone. The item is not done. The form behaves correctly, but the team's own quality standard has not been met. If the reverse happens, with every DoD step completed but the "invalid email" error missing, the item is also not done. Both lists must be satisfied.

## What happens when an item is not done?

The Scrum Guide is direct about this. Work cannot be considered part of an Increment unless it meets the Definition of Done. An item that does not meet it cannot be released or even shown at the Sprint Review, and it goes back to the Product Backlog for future consideration.

Mountain Goat Software adds a practical rule for teams that track velocity: an item should not count toward velocity unless it meets the Definition of Done. It also notes that "done" is not the same as "released". A done item should be usable, meaning it could be released if the Product Owner chose to do so.

## Who owns what?

The Scrum Guide says the Developers are required to conform to the Definition of Done, and that they are always accountable for building quality in by adhering to it. If several Scrum Teams work on one product, they must define and follow the same Definition of Done together. When the organisation already has quality standards, all teams must follow them as a minimum.

The Guide does not mention acceptance criteria at all. They are a common practice around user stories rather than part of the Scrum framework itself. In practice, the person who owns the backlog item, often the product owner, usually writes or agrees them together with the team, since they express what the business wants from that item.

## How to write a Definition of Done that works

1. **Start from what you can really do today.** Mountain Goat Software advises that a DoD does not need to be perfect on day one but does need to be honest. If the team cannot meet it, it is probably too ambitious.
2. **Keep it short.** A handful of lines that people actually check beats a long list that nobody reads.
3. **Keep item-specific behaviour out.** If a line only applies to one story, it belongs in that story's acceptance criteria.
4. **Review it on a schedule.** The Scrum Guide lists the Definition of Done among the things inspected in the Sprint Retrospective. Reasonable triggers are recurring defects, unusable work at a review, or a new platform or compliance rule.
5. **Do not rewrite it every day.** A moving target stops being a standard.

## Common mistakes

- **Treating them as the same thing.** Repeating "tests pass" in every ticket's acceptance criteria clutters the ticket. Put it in the DoD once.
- **Putting only vague words in the criteria.** "Works well" cannot be checked. Use statements someone can answer yes or no.
- **Skipping the DoD for small items.** Small changes are where shortcuts hide.
- **Declaring work done at a handover.** Done should mean the shared standard has been met, not that the developer has finished typing.

## A quick checklist

Before moving any item to done, ask:

- [ ] Does it meet every acceptance criterion written for this item?
- [ ] Does it meet every line of the team's Definition of Done?
- [ ] Could the product owner release it if they chose to?

If any answer is no, it is not done yet.

## Sources

- [The Scrum Guide (scrumguides.org)](https://scrumguides.org/scrum-guide.html)
- [Definition of Done, Mountain Goat Software](https://www.mountaingoatsoftware.com/agile/scrum/artifacts/definition-of-done)
- [Definition of Done vs. Acceptance Criteria Explained, Scrum.org](https://www.scrum.org/resources/blog/definition-done-vs-acceptance-criteria-explained)
