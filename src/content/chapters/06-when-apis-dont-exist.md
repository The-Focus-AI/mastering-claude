---
num: "06"
title: "When APIs Don't Exist"
titleHtml: "When APIs <em>Don't Exist</em>"
description: "Computer Use closes the last gap — even GUI-only software becomes addressable."
subtitle: "The hierarchy: API first, CLI second, screen last."
level: "L4"
audience: "Integrators"
depth: 3
order: 6
transition: 3
sections:
  - title: "Automate a browser with Chrome DevTools"
    type: exercise
    tool: "Chrome DevTools MCP"
  - title: "The tool hierarchy: API → CLI → screen"
    type: theory
  - title: "Use Computer Use on a desktop app"
    type: exercise
    tool: "Computer Use"
  - title: "Real-world Computer Use cases"
    type: theory
  - title: "Dispatch GUI work from your phone"
    type: exercise
    tool: "Dispatch"
  - title: "The complete toolkit recap"
    type: reflection
---

<div class="section-num">01 — Browser Automation</div>

## Control a browser through Claude

Connect the Chrome DevTools MCP server. Add it to your `.claude/settings.json`:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/chrome-devtools-mcp"]
    }
  }
}
```

Restart Claude Code. Now Claude can navigate web pages, take screenshots, fill forms, click buttons, and run Lighthouse audits — all through structured tool calls, not pixel-matching.

Cornwall Market: Sarah connects Chrome DevTools and asks Claude to navigate to her specialty coffee supplier's wholesale portal. "Go to the Ridgeline Coffee wholesale page and capture their current pricing for the beans we order." Claude navigates to the URL, screenshots the pricing page, and extracts the data into a structured table. No manual copy-paste, no forgetting to check the portal every month.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Add the Chrome DevTools MCP server to your settings. Restart Claude Code. Ask Claude to navigate to a website you use for work — a supplier portal, a dashboard, an internal tool. Have it take a screenshot and describe what it sees. Try having it fill a form or click a button. Notice how this differs from copy-pasting URLs into a chat — Claude is controlling a real browser programmatically.</p>
</div>

<div class="section-num">02 — The Tool Hierarchy</div>

## API first, CLI second, screen last

You have now used three levels of integration with Claude:

| Priority | Tool Type | What You Used | When to Use |
|----------|----------|---------------|-------------|
| **1st** | API / MCP connectors | QuickBooks MCP (Ch 05) | Structured interface exists — fastest, most reliable |
| **2nd** | CLI / shell commands | Claude Code built-in tools (Ch 04) | Command-line tool available — deterministic output |
| **3rd** | Browser automation | Chrome DevTools MCP (this chapter) | Web-based tool with no API |
| **4th** | Computer Use | Coming next | No structured interface at all — GUI-only applications |

This hierarchy is not academic. It is experiential — you have used each level. The QuickBooks MCP connection from Chapter 05 is faster and more reliable than having Claude navigate the QuickBooks web interface. Chrome DevTools is faster and more reliable than Computer Use for browser tasks because it uses DOM selectors, not pixel-matching.

> "Think of Computer Use as the universal fallback. The thing that makes the 'we can't automate that, there's no API' excuse disappear forever."

Use the highest-level tool available. Computer Use is for the long tail — the applications that have no API, no CLI, and no browser-based programmatic interface.

<div class="section-num">03 — Computer Use in Practice</div>

## Have Claude operate a desktop application

Computer Use in Co-work gives Claude control of your desktop — the same way you use it, through the screen, keyboard, and mouse. If a human can click it, Claude can click it.

Cornwall Market: This is the Fountain Creek pattern. Invoices arrive as PDFs — different formats from different suppliers. Someone has to open each one, read the line items, then open the accounting software and type in the data. Ten to fifteen minutes per invoice. Errors are common — wrong account codes, transposed numbers, missed line items.

With Computer Use, the workflow changes:

<div class="callout">
  <div class="callout-label">Invoice Processing with Computer Use</div>
  <p><strong>1.</strong> Claude opens the invoice PDF in Preview</p>
  <p><strong>2.</strong> Reads the vendor name, date, line items, and totals</p>
  <p><strong>3.</strong> Applies the categorization skill — Chen's Produce items go to 5100, bakery supplies to 5120</p>
  <p><strong>4.</strong> Opens the accounting software</p>
  <p><strong>5.</strong> Navigates to the invoice entry screen</p>
  <p><strong>6.</strong> Enters each line item — vendor, amount, date, account code</p>
  <p><strong>7.</strong> Verifies the total matches the PDF</p>
  <p><strong>8.</strong> Saves and moves to the next invoice</p>
</div>

The same work that took Sarah ten minutes per invoice takes Claude about two minutes — and the error rate drops because Claude is not guessing account codes or transposing numbers. It is applying the categorization skill systematically.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Open Co-work and enable Computer Use. Have Claude interact with a desktop application — open a file, navigate a menu, fill in some data. Start simple: "Open TextEdit and write a summary of today's priorities." Then try something closer to your real work — opening a spreadsheet, navigating an internal tool, entering data into a form. The goal is to experience what it feels like to have Claude operate the applications you use.</p>
</div>

<div class="section-num">04 — Real Use Cases</div>

## What people are actually doing with it

The early use cases cluster around a common theme: tasks that were too tedious to do manually but impossible to automate because the application had no API.

<div class="callout">
  <div class="callout-label">Batch Processing in Photoshop</div>
  <p>A photographer pointed Claude at a folder of 150 photos and told it to open each one in Photoshop, apply specific adjustments (exposure +0.5, crop to 16:9, export as WebP), and save. Claude clicked through the menus, applied the settings, and processed the entire batch. Photoshop has scripting, but most people do not know ExtendScript — they know how to click menus. Now Claude clicks for them.</p>
</div>

<div class="callout">
  <div class="callout-label">Spreadsheet Manipulation</div>
  <p>Take a complex Excel workbook with pivot tables, conditional formatting, and macros. Claude can navigate sheets, enter formulas, adjust formatting, and build charts — the same way a human would. No VBA required.</p>
</div>

<div class="callout">
  <div class="callout-label">Legacy Enterprise Apps</div>
  <p>Every large corporation has those 20-year-old internal tools with no API. The ones built on ancient Java Swing or Windows Forms. The ones that cost millions to replace but run critical workflows. Computer Use does not care how old the UI is. If a human can click it, Claude can click it.</p>
</div>

<div class="callout">
  <div class="callout-label">Cross-App Workflows</div>
  <p>Copy data from one app, paste into another, switch tabs, fill forms, submit. The kind of work that administrative staff spend hours on — moving information between systems that were never designed to talk to each other.</p>
</div>

<div class="section-num">05 — Dispatch + Computer Use</div>

## Delegate GUI work from your phone

Computer Use gets truly interesting when combined with Dispatch. The workflow: you are on your phone, you send a message to Claude via Dispatch, and Claude spawns a Co-work session with Computer Use on your desktop.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>From your phone via Dispatch, send a task that requires GUI interaction. Cornwall Market: Sarah is at the second store location. From her phone, she sends: "Process the three invoice PDFs in my Downloads folder — enter them into the accounting system using our categorization rules."</p>
  <p>Claude spawns a Co-work session. Opens the first PDF. Reads it — Chen's Produce, $1,240, fourteen line items. Applies the categorization skill. Opens the accounting software. Enters each line item. Moves to the next PDF. Pacific Foods, $3,890 — splits items across departments, flags a $620 line item for review. Third PDF — Ridgeline Coffee, $2,290, all to account 5200.</p>
  <p>Summary arrives on Telegram: "3 invoices processed, total $7,420. One item flagged: Pacific Foods line item $620 (organic flour, case qty — verify before approving). All categorizations applied per skill rules."</p>
  <p>Sarah reviews the flag from her phone, confirms it is correct, and goes back to work. The invoice processing that would have taken her 30-45 minutes happened while she was managing the other store.</p>
</div>

This is the pattern that changes the economics of administrative work. Not because AI can think about invoices — it has been able to do that for years — but because it can now *operate the applications* that process them.

<div class="section-num">06 — The Complete Toolkit</div>

## Everything you have built

Here is everything you have used across Chapters 01 through 06:

| Tool | Chapter | What It Does |
|------|---------|-------------|
| **Claude.ai** | Ch 01 | Ask questions, discover the legibility gap |
| **Claude mobile app** | Ch 02 | Capture knowledge by dictation |
| **Co-work** | Ch 03 | Analyze real data, experience trust inversion |
| **Claude Code** | Ch 04 | Terminal agent with filesystem access, skills operational |
| **Remote Control** | Ch 04 | Phone as window into local session |
| **MCP connectors** | Ch 05 | Live data from QuickBooks, databases, APIs |
| **Custom MCP server** | Ch 05 | Your own tools and data exposed to Claude |
| **Scheduled Tasks** | Ch 05 | Recurring workflows, Monday morning reports |
| **Channels** | Ch 05 | Event-driven responses, invoice alerts |
| **Chrome DevTools MCP** | Ch 06 | Browser automation, supplier portals |
| **Computer Use** | Ch 06 | GUI automation, invoice processing via screen |
| **Dispatch** | Ch 06 | Orchestrate multi-step tasks from phone |

You have gone from L0 (asking Claude.ai a question and getting generic answers) to L4 (delegating invoice processing from your phone while Claude operates desktop applications using your categorization rules against live data on a schedule).

The next two chapters are for teams ready to build production systems. Chapter 07 introduces evals and habitats — persistent agents that learn from corrections. Chapter 08 puts it all together into a compound system where every piece multiplies with every other piece.
