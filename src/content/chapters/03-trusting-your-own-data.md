---
num: "03"
title: "Trusting Your Own Data"
titleHtml: "Trusting Your <em>Own Data</em>"
description: "Connect your real data. MCP makes every tool available everywhere."
subtitle: "This is where you stop experimenting and start integrating."
level: "L2 → L3"
audience: "Teams"
depth: 2
order: 3
transition: 2
sections:
  - title: "Drop real data into Co-work"
    type: exercise
    tool: "Claude desktop (Co-work)"
  - title: "When the machine catches your mistakes"
    type: theory
  - title: "What makes AI output trustable"
    type: theory
  - title: "What MCP is"
    type: theory
  - title: "Connect once, verify everywhere"
    type: theory
  - title: "Real MCP servers in production"
    type: theory
  - title: "Plan your first MCP connection"
    type: exercise
---

<div class="section-num">01 — Analyze Your Own Data</div>

## Drop real data into Co-work

Download the Claude desktop app — Co-work. This is the second new tool. In Chapter 01 you used Claude.ai in a browser. In Chapter 02 you used the Claude mobile app to capture knowledge. Now you are going to give Claude access to your actual data.

Export something real. A transaction report from your accounting software. A sales report from last quarter. A customer list. Whatever data is central to your work — export it as a CSV or spreadsheet and drop it into Co-work.

Co-work runs code in a sandbox on your machine. When you drop a file in, Claude can read it, analyze it, write scripts to process it, and show you what it finds. The code Claude runs is visible — you can scroll up and see exactly what it did. That transparency matters.

Here is what happened when Sarah exported three months of Cornwall Market transactions from QuickBooks as a CSV and dropped it into Co-work.

She said: "Analyze these transactions. Look for inconsistencies, errors, or anything unusual."

Claude found four things the team had missed:

<div class="callout">
  <div class="callout-label">What Claude Found in Cornwall Market's Data</div>
  <p><strong>1. Inconsistent sales tax:</strong> Chen's Produce charged sales tax on three invoices in February but not on any other month. Either they changed their tax status or someone made an error — either way, it needed investigation.</p>
  <p><strong>2. Categorization drift:</strong> One staff member categorized cleaning supplies under 5130 (Dry Goods) while another used 6100 (Operations). Both had been doing this for months. Neither knew the other was doing it differently.</p>
  <p><strong>3. Late payment pattern:</strong> Pacific Foods invoices were consistently paid 5-8 days late, while all other vendors were paid on time. The reason turned out to be mundane — Pacific Foods invoices arrived on Fridays and the bookkeeper only processed payments on Mondays and Wednesdays.</p>
  <p><strong>4. Duplicate charge:</strong> A $340 delivery from a bakery supplier appeared twice in March — same amount, same vendor, two days apart. Turned out to be a double-shipment that was never flagged.</p>
</div>

Sarah had reviewed these same transactions manually. She missed all four issues. Not because she is bad at her job — because human brains are not designed to spot statistical patterns across thousands of rows. The machine caught what she could not see.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Download the Claude desktop app (Co-work). Export a real dataset from your work — transactions, sales, inventory, customer records, whatever is central to what you do. Drop it into Co-work and ask Claude to analyze it for inconsistencies, errors, or patterns you might have missed.</p>
  <p>Read the results carefully. Did Claude find anything you did not know about? That moment — when the system reveals something in YOUR data that YOU missed — is the trust inversion.</p>
</div>

<div class="section-num">02 — Trust Inverts</div>

## When the machine catches your mistakes

A financial services firm deployed an AI system that hit 94.5% accuracy on transaction categorization. The interesting part was not the accuracy — it was what happened next. The machine caught errors the human reviewers had been making consistently. Trust inverted. The team went from checking the machine's work to checking their own work against the machine's.

A media analytics company connected three platforms and discovered they had been double-counting certain metrics for months. The AI system did not just automate reporting — it revealed that the existing reports were wrong.

An enterprise client — a household name — refused to deploy until every answer was auditable. Not because they doubted the system's accuracy. Because their regulators would ask where each number came from, and "the AI said so" is not an answer.

If you did the exercise in Section 01, you may have experienced your own version of this. The machine found something in your data that you had not seen. That feeling — surprise, then verification, then a quiet reassessment of your own process — is trust inversion.

Trust is not about accuracy percentages. It is about verifiability. Can your team trace an answer back to its source? Can they see the reasoning steps? Can they verify against the original data?

<div class="section-num">03 — The Infrastructure of Trust</div>

## What makes AI output trustable

In Co-work, you can scroll up and see exactly what code Claude ran on your data. That is not a minor UI feature — it is trust infrastructure. Three things make AI output trustable:

**Source attribution.** Where did this data come from? When Claude says "Chen's Produce charged sales tax on three February invoices," you need to see which transactions it is referencing. The data has to be traceable to the source.

**Audit trails.** What steps did the system take? If Claude ran a script to aggregate transactions by vendor and month, you need to see that script. Not because you distrust Claude, but because you need to verify the methodology, not just the result.

**Inspectable reasoning.** Why did it reach this conclusion? When Claude flags a duplicate charge, it should show the two transaction records, the matching amounts, the close dates — the evidence, not just the verdict.

This infrastructure does not exist in a chat window. When you ask Claude.ai "are there any errors in my transactions?" and paste a few rows, you get an answer but no trail. Co-work is the step up — it runs code you can inspect, on data you can verify, with intermediate results you can examine.

MCP takes this further. It does not just connect your data — it makes the connection inspectable. Every tool call is logged. Every data retrieval has a source. Every action can be traced back to the event that triggered it.

<div class="section-num">04 — What MCP Is</div>

## The connective tissue

MCP — the Model Context Protocol — is a standard that lets any process expose **tools** (actions Claude can call), **resources** (data Claude can read), and **prompts** (templates Claude can use) to any Claude surface. Think of it as a USB-C port for AI integrations — one standard connector, everything plugs in.

An MCP server is just a process. It can run locally on your machine or on a remote host. Two transport modes handle the connection:

| Transport | How It Works | When to Use |
|-----------|-------------|-------------|
| **stdio** | Claude spawns the server as a child process, communicates over stdin/stdout | Local tools, CLI wrappers, filesystem access |
| **HTTP (SSE)** | Server runs remotely, Claude connects via HTTP with server-sent events | Cloud services, shared team servers, SaaS integrations |

The protocol is JSON-RPC over whichever transport you choose. The server advertises what it can do, and Claude calls it when the user's intent matches. No special SDK, no vendor lock-in — just a process that speaks the protocol.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>In Co-work, open Settings and look for the MCP section. Check what MCP servers are already connected — you may have some by default. This is just orientation — you will configure your own MCP connections in Chapter 05 when you have Claude Code installed. For now, the goal is to see that MCP exists as a concrete thing, not just a concept.</p>
</div>

<div class="section-num">05 — The Multiplier Insight</div>

## Connect once, verify everywhere

This is the key insight of the entire book. When you connect an MCP server to Claude, it does not just work in one place. It works across *every* Claude surface:

<div class="callout">
  <div class="callout-label">One MCP Server, Every Surface</div>
  <p><strong>Terminal:</strong> Claude Code calls your MCP tools directly while coding</p>
  <p><strong>Phone:</strong> Remote Control gives your phone access to the same MCP servers running locally</p>
  <p><strong>Dispatch:</strong> Orchestrated sessions inherit all connected MCP servers</p>
  <p><strong>Channels:</strong> Event-driven workflows can call any MCP tool in response to external triggers</p>
  <p><strong>Scheduled Tasks:</strong> Recurring jobs use MCP to query databases, deploy code, check metrics</p>
</div>

Before MCP, you would build a Slack integration, then a CLI tool, then a web dashboard, then a mobile app — four implementations of the same capability. With MCP, you build the server once. Claude is the universal client. Every new surface Anthropic ships automatically gets access to every MCP server you have already connected.

For Cornwall Market, the implication is concrete: connect QuickBooks once via MCP, and that connection works when Sarah is at her desk in Claude Code, on her phone via Remote Control, through a scheduled Monday morning report, and through a channel alert when a sync fails. One integration, five access methods.

This is why MCP is the *multiplier*. Every tool you connect does not add capabilities linearly — it multiplies across every access method.

<div class="section-num">06 — Real MCP Servers</div>

## What production servers actually look like

These are not toy demos. These are MCP servers in daily production use, and they illustrate the range of what the protocol can do.

### Neon — Database

Neon's MCP server gives Claude direct access to your Postgres database:

| Tool | What It Does |
|------|-------------|
| `run_sql` | Execute any SQL query and return results |
| `get_database_tables` | List all tables with their schemas |
| `create_branch` | Branch the database for safe migration testing |

The `create_branch` tool is the standout. Neon's branching means Claude can test a migration on a copy of your production database, verify it works, and only then apply it to the real thing.

### Chrome DevTools — Browser

The Chrome DevTools MCP server gives Claude programmatic control of a real browser — faster and more reliable than Computer Use for browser tasks:

| Tool | What It Does |
|------|-------------|
| `navigate` | Open any URL in Chrome |
| `screenshot` | Capture the current page state |
| `lighthouse_audit` | Run a full Lighthouse performance audit |
| `click` / `fill` | Interact with page elements by selector |

### TezLab — Real-World IoT

TezLab connects Claude to real vehicle data: charge history, drive logs, battery health, efficiency metrics. A good example of MCP reaching beyond software into physical systems.

### QuickBooks — The Obvious First Integration

For Cornwall Market — and for many companies — the most impactful first MCP integration is the accounting system. QuickBooks via MCP gives Claude access to customers, vendors, invoices, bills, and transactions.

This is where the first transition meets the second. You have made your chart of accounts and categorization rules legible (skills from Chapter 02). Now you connect the actual financial data (MCP). Claude can answer "which vendors have outstanding invoices over 30 days?" without you pulling a report. And because it is MCP, that answer is verifiable — the tool call shows exactly which QuickBooks query produced the data.

<div class="section-num">07 — Your MCP Roadmap</div>

## Plan your first real connection

You are not going to connect MCP in this chapter — you need Claude Code for that, which comes in Chapter 04. But you can plan now. The best MCP integrations solve a real problem: a data source you query constantly, a system you check every morning, a tool you copy-paste data from.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Identify the most valuable data connection for your work. Write a brief spec:</p>
  <p><strong>Data source:</strong> What system holds the data? (QuickBooks, Postgres, Salesforce, Google Sheets...)</p>
  <p><strong>Tools it would expose:</strong> What actions would you want Claude to take? (Query invoices, list customers, check inventory...)</p>
  <p><strong>Questions you would ask:</strong> What are the first three questions you would ask once connected?</p>
  <p>Cornwall Market's spec looks like this:</p>
  <p><strong>Data source:</strong> QuickBooks Online</p>
  <p><strong>Tools:</strong> list_vendors, get_invoices, get_transactions, get_chart_of_accounts</p>
  <p><strong>First questions:</strong></p>
  <p>1. "Which vendors have outstanding invoices over 30 days?"</p>
  <p>2. "Show uncategorized transactions from last week."</p>
  <p>3. "What's our food cost percentage this month vs last month?"</p>
  <p>Keep this spec. You will use it in Chapter 05 when you connect your first MCP server for real.</p>
</div>

> "The gap between L2 and L3 is the gap between Claude knowing your processes and Claude knowing your data. MCP bridges it."

You have skills that encode how your organization works. You have experienced the trust inversion — Claude finding things in your data that you missed. You have a roadmap for your first MCP connection. In the next chapter, you will install Claude Code and bring your skill to life in the terminal. Then in Chapter 05, you will make the MCP connection real.
