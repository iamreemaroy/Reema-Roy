---
slug: better-ai-prompts-at-work
title: "A Simple 4-Part Structure for Better AI Prompts at Work"
seoTitle: "A 4-Part Structure for Better AI Prompts"
description: "Vague prompts get vague answers. Use a simple four-part structure of context, task, format and examples to get useful AI output for everyday work."
date: 2026-12-28T07:30:00.000Z
author: Reema Roy
category: AI & Automation
tags:
  - AI prompts
  - Prompt writing
  - AI at work
  - Productivity
  - Generative AI
linkedin: "If an AI tool keeps giving you generic answers, the problem is usually the instructions, not the tool.\n\nA simple four-part structure for prompts that work at the office:"
image: /assets/blog/img/better-ai-prompts-at-work.webp
imageAlt: "Illustrated cover: A Simple 4-Part Structure for Better AI Prompts at Work"
---

Most people's first prompt to an AI tool is one line long: "Write a status update." The answer comes back polished and empty. It is correct in the way a greeting card is correct, and it is no use to the person who has to send it on Monday morning.

The fix is rarely a cleverer trick. It is giving the tool what a new colleague would need: who the message is for, what the job is, what a finished result looks like and what good looks like. This guide sets out a simple four-part structure for everyday work prompts, explains where the ideas come from in the vendors' own guidance, and shows before-and-after examples you can adapt.

## Why vague prompts give vague answers

An AI model only knows what is in the conversation. It does not know your team, your audience, your company's tone or the thing you decided in last week's meeting. When the prompt leaves those gaps open, the model fills them with the most average guess it can make, and the result reads as average.

Anthropic's prompting guidance puts this as a mental model: treat the model like a new employee who has no context on your situation. It also gives a simple test. Show your prompt to a colleague who knows little about the task. If they would be confused about what you want, the model will probably be confused too.

OpenAI's guide describes prompt engineering as writing effective instructions so a model consistently meets your requirements, and calls it a mix of art and science. It also suggests building a way to check results, which matters at work because a prompt you reuse every week should be tested, not trusted.

## The four-part structure

A practical prompt has four parts. You do not always need all four, but when an answer disappoints, one of them is usually missing.

1. **Context:** who this is for and what the situation is.
2. **Task:** exactly what you want done.
3. **Format and limits:** what the output should look like, and what to include or leave out.
4. **Example:** one to a few samples of what good looks like.

This structure is a summary of common guidance, not a rule from one vendor. OpenAI's guide, for instance, suggests ordering instructions as identity, instructions, examples and context for its models, while Anthropic stresses clarity, explicit format and examples. The overlap is the useful part: say who and why, say what, say how it should look, and show a sample.

### Part 1: Context

Give the background that a smart newcomer would need. Include the audience, the purpose and any facts the answer depends on.

- Who will read it: a sponsor, a client, the whole team?
- What is the situation: a delayed milestone, a new feature, a customer complaint?
- What is the goal: to inform, to get a decision, to calm a worry?

Anthropic's guidance adds a small habit that helps: explain the reason behind an instruction. A rule with a reason is easier for a model to apply sensibly than a bare command.

### Part 2: Task

State the job in plain words and name the action. The Anthropic guidance makes a point worth remembering here: if you want the model to act, say so directly. "Can you suggest some changes?" may produce suggestions, while "Change this paragraph to be shorter" produces an edit.

Be specific about the scope. "Summarise this" is open. "Summarise this meeting transcript in five bullet points for people who were not there" has a clear job and a clear audience.

### Part 3: Format and limits

Say what shape the answer should take: a table, a numbered list, three short paragraphs, an email with a subject line. Say how long it should be and in what tone. Anthropic's guidance recommends being specific about output format and constraints, and using numbered or bulleted steps when the order of steps matters.

It also advises telling the model what to do instead of what not to do. "Write in short plain sentences" gives clearer direction than "do not be wordy".

### Part 4: Example

Examples are among the strongest tools you have. Both vendors' guides recommend few-shot prompting, which means showing the model a few samples of the input and the output you want. Anthropic suggests three to five examples for the best effect and recommends wrapping them in tags so the model can tell examples from instructions. OpenAI's guide covers few-shot learning in its own section.

For everyday work, one good example is a big improvement over none. Paste in a past status report you liked, and say "match this structure and tone".

## A worked example: the status update

Here is the same job done twice.

**Weak prompt**

> Write a status update.

The model has no idea of the project, the audience or the length. The result will be generic.

**Stronger prompt, using the four parts**

> **Context:** We are a six-person team building a customer portal. The launch date moved from 14 March to 28 March because a third-party integration is late. The readers are two senior sponsors who want to know if the new date is safe.
>
> **Task:** Write the weekly status update for the sponsors.
>
> **Format and limits:** Use four headings: Summary, Progress this week, Risks, Decisions needed. Keep it under 200 words. Use a calm, direct tone with no jargon.
>
> **Example:** Match the structure of last week's update below.
> [paste last week's update here]

Nothing in this prompt is clever. It simply answers the questions a colleague would ask, and the output improves because the model has less to guess.

## More examples across common work tasks

The structure adapts to most office tasks. These are illustrations to adapt, not fixed templates.

| Task | A prompt that works |
|---|---|
| Summarise a meeting | "Summarise the transcript below for team members who missed the meeting. List decisions, actions with owners and open questions. Use plain bullet points under three headings." |
| Draft a difficult email | "Draft a reply to a client who is unhappy about a delay. Be honest, acknowledge the impact, give the new date and one next step. Keep it under 120 words and avoid defensive language." |
| Prepare for a meeting | "Based on the agenda below, list the five questions a sponsor is most likely to ask, and a short suggested answer to each." |
| Edit your own writing | "Shorten this paragraph by a third without losing any of the numbers. Keep the original wording where possible." |
| Make a risk log | "From the project notes below, list the top risks as a table with columns for risk, likelihood, impact and a first mitigation step." |

## Habits that improve results

The four-part structure works best alongside a few habits.

- **Iterate instead of starting over.** Treat the first answer as a draft. Say what is wrong: "too formal", "missing the cost impact", "shorter".
- **Ask for what you want, not for what to avoid.** Positive instructions give a model a target. Long lists of prohibitions are harder to follow.
- **Keep reusable prompts.** If you do the same job weekly, save the prompt and improve it over time. OpenAI's guide even suggests versioning prompts like code for production use, and a team can borrow a lightweight version of that idea.
- **Separate your parts.** Use headings or simple labels so instructions, context and examples do not run together. Both vendors mention structured formatting such as Markdown or XML-style tags for this purpose.
- **Test with a few real cases.** Before relying on a prompt, run it on three real inputs and read the results critically.
- **Check what matters.** A model can produce confident text that is wrong. Check names, numbers, dates and any claim that someone will act on.

## Mistakes to avoid

- **Dumping a document with no instruction.** Pasting a long text and writing "thoughts?" leaves the job undefined.
- **Asking for everything at once.** A prompt that requests an analysis, a rewrite and a slide outline in one go often does all three badly. Split it into steps.
- **Leaving out the audience.** The same facts are written differently for a sponsor, a customer and a new teammate.
- **Trusting the output without reading it.** The tool drafts. You are still responsible for what is sent.
- **Sharing sensitive data carelessly.** Follow your organisation's rules about which tools may be used with confidential information, and leave out personal or private details that the task does not need.
- **Over-engineering.** Prompt guidance itself says that not every problem is solved by better prompting. If a task keeps failing, the cause might be the choice of tool or model, or the task itself might need to be changed.

## A reusable template

Copy this skeleton and fill in the brackets.

```text
Context: [who this is for, the situation, the goal, key facts]
Task: [the exact job, with an action verb]
Format and limits: [structure, length, tone, what to include or avoid]
Example: [one to three samples of what good looks like]
```

## Frequently asked questions

**Does a longer prompt always give a better answer?**
No. A longer prompt helps when the extra words add context, limits or examples. Padding does not help. Aim for the details a new colleague would need, and no more.

**Are all four parts needed every time?**
No. A quick question may need only a task. When an answer disappoints, check which part is missing and add it.

**Are special tags or formatting needed?**
They can help. Both vendors' guides describe using Markdown or XML-style tags to separate instructions from context and examples. Simple labels like "Context:" and "Task:" do a similar job.

**How many examples should a prompt include?**
Anthropic's guidance suggests three to five for best results. At work, even one is a clear improvement over none.

**Will this work for every AI tool?**
The principles of clear instructions, context, format and examples appear in guidance from more than one vendor. Details differ between tools and versions, so check the current documentation for the one you use.

**How can a prompt be judged as good?**
Test it on real inputs and compare the results with what you would be happy to send. If you reuse a prompt often, note what you changed and why.

## Key takeaway

Better prompts come from clearer thinking about the job, not from tricks. Give the context, state the task, describe the format and limits, and show an example. Read the output as a draft, fix what is wrong with a follow-up, and save the prompts that work. A few extra lines at the start usually save several rounds of corrections later.

Facts in this guide were checked against the vendors' documentation on 28 December 2026, and guidance for specific models changes often.

## Sources

- [Prompt engineering overview (Claude documentation)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Prompting best practices: be clear and direct (Claude documentation)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct)
- [Prompt engineering guide (OpenAI developer documentation)](https://developers.openai.com/api/docs/guides/prompt-engineering)
