---
slug: mcp-explained-for-non-developers
title: "MCP Explained in Plain English: What It Is and What the 2026 Update Changed"
seoTitle: "MCP Explained in Plain English for Teams"
description: "MCP keeps showing up in AI tool announcements. Here is what the Model Context Protocol is, why it matters at work, and what the 2026-07-28 spec changed."
date: 2026-12-29T10:30:00.000Z
author: Reema Roy
category: AI & Automation
tags:
  - MCP
  - Model Context Protocol
  - AI tools
  - AI at work
  - Automation
linkedin: "MCP keeps appearing in AI tool announcements, usually with no explanation. A plain-English look at what it is, why it matters for teams, and what the latest spec changed:"
image: /assets/blog/img/mcp-explained-for-non-developers.webp
imageAlt: "Illustrated cover: MCP Explained in Plain English: What It Is and What the 2026 Update Changed"
---

If you follow AI tools at all, you have probably seen the letters MCP in a product update, a job post or a developer thread. It stands for Model Context Protocol, and it is quietly becoming one of the most common ways AI assistants connect to the rest of a company's software.

Most explanations are written for engineers. This one is for people who run projects, manage teams or choose tools, and who want to know what MCP is, why it matters and what the latest version changed. Facts were checked against the official MCP pages and the Claude announcement on 29 December 2026.

## What MCP is, in one paragraph

The official MCP site describes it as an open-source standard for connecting AI applications to external systems. It compares it to a USB-C port for AI applications: one standard connector, many things that can plug into it.

The "external systems" can be data sources such as local files and databases, tools such as search engines and calculators, and workflows such as specialised prompts. The site gives examples like an agent reading a calendar and a notes app, or an AI coding tool building a web app from a design file.

In everyday terms, an AI assistant on its own only knows what it was trained on plus what you paste into the chat. MCP is the agreed way to let it look things up and do things in your actual tools, with each tool describing what it offers in a standard form.

## Why it matters at work

Before a shared standard, every AI product needed a custom connection to every tool. A team that wanted an assistant to read tickets, check a calendar and update a spreadsheet had to rely on whatever connections the vendor had built.

A standard changes the maths in three ways.

- **More tools can be connected.** A tool that offers an MCP server can, in principle, work with any AI application that supports MCP. The official site names Claude, ChatGPT, VS Code and Cursor among the supporting clients.
- **Less custom work.** A company can build one connection to its own system and reuse it.
- **Clearer control.** Because connections follow a known pattern, it is easier to decide who can use which connection and to review what was done.

None of this makes an assistant correct. It still needs checking. But it does make assistants more useful, because they can work with real, current information.

## What changed in the 2026-07-28 spec

MCP versions are named by date. The latest one, released on 28 July 2026, is described by its authors as a move from a stateful protocol to a stateless request-and-response one. That sounds technical, so here is what it means in practice.

| Change | What it means in plain terms |
|---|---|
| No handshake or session header | Each request carries what it needs, so a server does not have to remember a conversation |
| Stateless core | Servers can run on serverless and edge setups, which are easier to scale |
| Multi round-trip requests | When a server needs more input, it asks and the client answers on a retry, instead of keeping a connection open |
| New required headers on web requests | Gateways can route traffic by reading headers |
| Cacheable lists | Lists of available tools can carry caching hints |
| Authorisation hardening | Closer alignment with standard sign-in methods used by large companies |
| Extensions framework | Extras such as Tasks and MCP Apps ship under versioned extensions |
| Deprecations | Roots, Sampling and Logging are deprecated with at least twelve months of support, and the older HTTP+SSE transport is also deprecated |

The release post says the official SDKs for TypeScript, Python, Go and C# support the new version, and Rust is in beta.

The Claude announcement says support is rolling out across Claude products. It also says Claude lists more than 950 MCP servers in its connectors directory and that enterprise admins can provision connectors for a whole organisation through their identity provider. The post does not give an exact availability date for every product, so check the product before relying on a feature.

Web developers also have a new reason to look. FastAPI's documentation now has a tutorial section on MCP, which suggests that building a server for an existing web service is getting simpler. Details were not checked in depth, so treat this as a pointer, not a how-to.

## What a team should do with this

Most people do not need to write any MCP code. The useful questions are about choices.

1. **List the tools an assistant would need.** Calendar, tickets, documents, spreadsheets, the CRM. Check which already offer a connection.
2. **Decide what the assistant may do.** Reading is low risk. Writing, deleting and sending are not. Start with read-only access.
3. **Ask who approves connections.** The latest spec work on sign-in and admin controls exists because companies need a way to approve connections in one place.
4. **Keep a person in the loop for actions that matter.** An assistant that can send an email or change a record should ask first.
5. **Ask vendors which spec version they support.** A product on an older version may need work to follow the new rules.

## Common misunderstandings

- **MCP is not a product.** It is a standard, so there is nothing to buy.
- **MCP does not make an AI model smarter.** It gives it access to more information and tools.
- **A connection is not permission to do everything.** What an assistant can do depends on how the connection and the sign-in are set up.
- **Stateless does not mean memoryless for users.** It describes how the connection works. A server can still keep state by other means, for example by giving back an identifier.

## Frequently asked questions

**What does MCP stand for?**
Model Context Protocol.

**Who created it?**
The official blog for the 2026-07-28 spec lists its two lead maintainers as the authors. The official site describes MCP as open source.

**Does a person need to be a developer to use it?**
No. Many AI tools let people switch on a connection in settings. Developers build the connections.

**Is it safe?**
It depends on the connection and its permissions. Give an assistant only the access it needs, and review what it did.

**What is the latest version?**
2026-07-28, released on 28 July 2026.

## Sources

- [What is the Model Context Protocol (MCP)?](https://modelcontextprotocol.io/)
- [The 2026-07-28 Specification (MCP blog)](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- [MCP 2026-07-28 spec: stateless core, coming to Claude](https://claude.com/blog/bringing-mcp-2026-07-28-to-claude)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
