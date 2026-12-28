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

The official MCP site lists the benefits by role.

- **Developers:** MCP reduces development time and complexity when building or integrating an AI application or agent.
- **AI applications and agents:** it gives them access to an ecosystem of data sources, tools and apps, which improves what they can do.
- **End users:** it results in more capable assistants that can access user data and take actions on the user's behalf when necessary.

The site also says MCP is supported across a wide range of clients and servers, naming Claude, ChatGPT, Visual Studio Code and Cursor among them, so a connection can be built once and used in many places.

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
| Authorisation hardening | Stricter sign-in checks, and a move away from Dynamic Client Registration (still working for now) toward client metadata documents |
| Extensions framework | Tasks joins other extensions such as MCP Apps and Enterprise Managed Authorization under a formal framework |
| Deprecations | Roots, Sampling and Logging are deprecated but keep working for at least twelve months, and the legacy HTTP+SSE transport has a year-long offramp |

The release post says the official SDKs for TypeScript, Python, Go and C# support the new version, and Rust is in beta.

The Claude announcement says authorisation now aligns with OAuth 2.0 and OIDC deployments, so MCP servers can connect to enterprise identity systems such as Entra or Okta. It says support is rolling out across Claude products soon and gives no exact date, so check the product before relying on a feature. It also says Claude now lists over 950 MCP servers in its connectors directory.

Developers working with FastAPI can also see an "MCP - Model Context Protocol" section in its documentation menu. The contents of that section were not checked for this article.

## What a team should do with this

Most people do not need to write any MCP code. The useful questions are about choices. These steps are general suggestions, not requirements from the MCP pages.

1. **List the tools an assistant would need.** Calendar, tickets, documents, spreadsheets, the CRM. Check which already offer a connection.
2. **Decide what the assistant may do.** Reading is low risk. Writing, deleting and sending are not. Start with read-only access.
3. **Ask who approves connections.** Claude's announcement describes enterprise-managed auth, where admins authorise a connector once for the whole organisation through their identity provider.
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
