---
title: "Meet LangBraid: a Java framework for GenAI agents that can wait, recover and explain themselves"
date: 2026-12-23
excerpt: Calling a model from Java is the easy part. LangBraid handles what surrounds it, from waiting for people to surviving restarts and explaining what the agent did.
cover: meet-langbraid.jpg
coverAlt: LangBraid promotional card reading "Agents in Java that pause, resume and explain themselves", beside a row of blocks on a track
tags: [LangBraid, Product launch, Open source, AI agents, Java]
substack: https://appsthatmatter.substack.com/p/meet-langbraid
techSpaghetti: https://tech-spaghetti.com/2026/12/23/meet-langbraid-a-java-framework-for-genai-agents-that-can-wait-recover-and-explain-themselves/
---

An agent doesn't just answer a question. It decides what to do next, calls tools and changes things in other systems. Without a framework, each team has to write the plumbing for that itself.

[LangBraid](/langbraid/) is our open-source Java framework for building generative AI agents inside the services you already run.

## Highlights

- **Wait for a person:** pause a run until someone approves, rejects or edits a tool call, even if they answer days later.
- **Recover from a crash:** another process can continue the run from its journal without repeating earlier model calls.
- **Protect side effects:** each tool declares its effect, so a payment marked as a side effect is never silently repeated.
- **Explain what happened:** export a run as a JSON record, a readable timeline or a run graph.

LangBraid is in early development, so weigh that up before you build something important on it.

The full article follows a refund agent through each of these, with code examples, graphs for jobs with several steps and a first test to try.
