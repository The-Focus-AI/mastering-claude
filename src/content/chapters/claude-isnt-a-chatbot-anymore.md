---
num: "01"
title: "Claude Isn't a Chatbot Anymore"
titleHtml: "Claude Isn't a <em>Chatbot</em> Anymore"
description: "The execution layer, three surfaces, and the maturity framework"
subtitle: "In February and March 2026, Anthropic shipped more features than most companies ship in a year. Together, they represent a fundamental shift in what Claude actually <em>is</em>."
level: "L0 → L1"
order: 1
---

<div class="section-num">01 — The Shift</div>

## From prompt-response to execution layer

Claude is no longer a chatbot you type things into. It's an execution layer. An always-on system that can control your desktop, respond to external events, run on a schedule, and orchestrate multiple parallel workstreams — all while you're walking the dog or sitting at dinner with your family.

But most people are still using Claude like it's 2024. They open a chat, type a prompt, read the response, and close the tab. That's like buying a smartphone and only using it to make phone calls.

<div class="section-num">02 — Three Surfaces</div>

## The Claude ecosystem

Claude's ecosystem has three main surfaces, and they stopped being isolated in early 2026. They now talk to each other, share context, and can be controlled from anywhere.

| Surface | What It Is | Best For |
|---------|-----------|----------|
| **Claude Code** | Terminal-native AI agent with full filesystem, shell, and tool access | Development, deployment, automation |
| **Claude Co-work** | Desktop app with sandboxed code execution and browser access | Knowledge work, research, documents |
| **Claude.ai** | Web/mobile chat interface with artifacts and analysis | Conversation, analysis, quick tasks |

<div class="section-num">03 — What Changed</div>

## The features that connect everything

Each of these features individually is interesting. Together, they create a compound system where every capability multiplies across every access method.

| Feature | Surface | What It Does |
|---------|---------|-------------|
| **Remote Control** | Claude Code | Control your terminal session from your phone |
| **Dispatch** | Co-work | Orchestrate multiple sessions from a persistent mobile thread |
| **Channels** | Claude Code | External events push into your running session |
| **Scheduled Tasks** | Both | Recurring workflows, local or cloud |
| **Computer Use** | Co-work | Claude controls mouse, keyboard, and screen |
| **1M Context** | All | Opus and Sonnet support 1 million tokens |

And underneath all of this: **MCP** — the Model Context Protocol — the standard that lets any tool, service, or data source expose itself to Claude through a single interface. MCP is the connective tissue.

<div class="section-num">04 — The Mental Model</div>

## Delegation, not prompting

The old model: open chat, type prompt, read response, close tab.

The new model: Claude runs on your machine, connected to your tools via MCP, accessible from anywhere via Remote Control and Dispatch, reactive to the world via Channels, autonomous on a schedule, and capable of using any application through Computer Use.

As one early adopter put it:

> "You stop thinking of it as a tool you operate and start thinking of it as something you delegate to and check in with. Different mental model entirely."

This guide walks you through building that system, piece by piece. We start with the foundation — skills that make your work legible — and build up to a compound system that multiplies everything.
