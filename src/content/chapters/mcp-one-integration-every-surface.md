---
num: "03"
title: "MCP: One Integration, Every Surface"
titleHtml: "MCP: One Integration, <em>Every Surface</em>"
description: "The protocol that multiplies capability across every access method"
subtitle: "The Model Context Protocol is the connective tissue of the entire Claude ecosystem. Build one integration and it works in the terminal, on your phone, through Dispatch, via Channels, and on a schedule — without changing a line of code."
level: "L2 → L3"
order: 3
---

<div class="section-num">01 — What MCP Is</div>

## Tools, resources, and prompts over a standard protocol

MCP is a lightweight protocol that lets any process expose **tools** (actions Claude can call), **resources** (data Claude can read), and **prompts** (templates Claude can use) to any Claude surface. Think of it as a USB-C port for AI integrations — one standard connector, everything plugs in.

An MCP server is just a process. It can run locally on your machine or on a remote host. Two transport modes handle the connection:

| Transport | How It Works | When to Use |
|-----------|-------------|-------------|
| **stdio** | Claude spawns the server as a child process and communicates over stdin/stdout | Local tools, CLI wrappers, filesystem access |
| **HTTP (SSE)** | Server runs remotely, Claude connects via HTTP with server-sent events | Cloud services, shared team servers, SaaS integrations |

The protocol itself is JSON-RPC over whichever transport you choose. The server advertises what it can do, and Claude calls it when the user's intent matches. No special SDK, no vendor lock-in — just a process that speaks the protocol.

<div class="section-num">02 — The Multiplier Insight</div>

## Connect once, use everywhere

This is the key insight of the entire book. When you connect an MCP server to Claude, it doesn't just work in one place. It works across *every* Claude surface:

<div class="callout">
  <div class="callout-label">One MCP Server, Every Surface</div>
  <p><strong>Terminal:</strong> Claude Code calls your MCP tools directly while coding</p>
  <p><strong>Phone:</strong> Remote Control gives your phone access to the same MCP servers running locally</p>
  <p><strong>Dispatch:</strong> Orchestrated sessions inherit all connected MCP servers</p>
  <p><strong>Channels:</strong> Event-driven workflows can call any MCP tool in response to external triggers</p>
  <p><strong>Scheduled Tasks:</strong> Recurring jobs use MCP to query databases, deploy code, check metrics</p>
</div>

Before MCP, you'd build a Slack integration, then a CLI tool, then a web dashboard, then a mobile app — four implementations of the same capability. With MCP, you build the server once. Claude is the universal client. Every new surface Anthropic ships automatically gets access to every MCP server you've already connected.

This is why MCP is the *multiplier*. Every tool you connect doesn't add to your capabilities linearly — it multiplies across every access method.

<div class="section-num">03 — Real MCP Servers</div>

## What production MCP servers actually look like

These aren't toy demos. These are MCP servers we use daily, and they illustrate the range of what the protocol can do.

### Neon — Database

Neon's MCP server gives Claude direct access to your Postgres database. The key tools:

| Tool | What It Does |
|------|-------------|
| `run_sql` | Execute any SQL query and return results |
| `get_database_tables` | List all tables with their schemas |
| `create_branch` | Branch the database for safe migration testing |

The `create_branch` tool is the standout. Neon's branching means Claude can test a migration on a copy of your production database, verify it works, and only then apply it to the real thing. No more crossing your fingers on `ALTER TABLE`.

### Vercel — Deployment

Deploy, inspect, and debug — all without leaving your Claude session:

| Tool | What It Does |
|------|-------------|
| `deploy` | Trigger a deployment from the current project |
| `get_deployment_build_logs` | Stream build output to diagnose failures |
| `get_runtime_logs` | Check runtime errors in production |

### Chrome DevTools — Browser

This one is underrated. The Chrome DevTools MCP server gives Claude programmatic control of a real browser — faster and more reliable than Computer Use for browser tasks:

| Tool | What It Does |
|------|-------------|
| `navigate` | Open any URL in Chrome |
| `screenshot` | Capture the current page state |
| `lighthouse_audit` | Run a full Lighthouse performance audit |
| `click` / `fill` | Interact with page elements by selector |

When you need to check how a page looks, run a performance audit, or fill out a form, Chrome DevTools MCP is the right tool. It uses the Chrome DevTools Protocol directly — no pixel-matching, no screenshots-as-input. Reserve Computer Use for applications that don't have a programmatic interface.

### TezLab — Real-World IoT

TezLab connects Claude to real vehicle data: charge history, drive logs, battery health, efficiency metrics. It's a good example of MCP reaching beyond the software world into physical systems. Ask Claude "how much did I spend on charging this month" and it queries TezLab, aggregates the data, and gives you a breakdown — from your terminal, your phone, or a scheduled morning report.

<div class="section-num">04 — Building Your Own</div>

## A minimal MCP server in TypeScript

Building an MCP server is remarkably simple. Here's a minimal working example — a server that exposes a single tool:

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server({ name: "my-server", version: "1.0.0" },
  { capabilities: { tools: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [{ name: "hello", description: "Say hello",
    inputSchema: { type: "object", properties: {
      name: { type: "string", description: "Name to greet" }
    }}}]
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => ({
  content: [{ type: "text", text: `Hello, ${req.params.arguments?.name}!` }]
}));

const transport = new StdioServerTransport();
await server.connect(transport);
```

That's it. Two request handlers: one to advertise your tools (`ListToolsRequestSchema`), one to execute them (`CallToolRequestSchema`). Connect a transport and you have a working MCP server.

The important thing to notice is what's *not* here. No authentication framework, no routing layer, no deployment config. It's just a process that speaks the protocol. You can run it locally with stdio, wrap it in an HTTP server for remote access, or do both.

<div class="section-num">05 — Why This Is L2 → L3</div>

## Claude now knows what your organization knows

At L2, you have skills — Claude knows *how* to do things. But it still only knows what you tell it in the conversation. It can't see your database, your deployment pipeline, your monitoring dashboards, or your vehicle fleet.

MCP changes that. When you connect your database via Neon, Claude can answer "which users signed up this week?" without you pasting a CSV. When you connect Vercel, Claude can check if the last deploy succeeded without you opening a browser. When you connect Chrome DevTools, Claude can screenshot your staging site and spot the CSS bug before you even look at it.

> "The gap between L2 and L3 is the gap between Claude knowing your processes and Claude knowing your data. MCP bridges it."

This is the transition from "Claude can follow instructions" to "Claude can act on information it retrieves itself." And because MCP works across every surface, that capability doesn't stay locked in your terminal. It follows you to your phone, your scheduled tasks, your event-driven workflows — everywhere.
