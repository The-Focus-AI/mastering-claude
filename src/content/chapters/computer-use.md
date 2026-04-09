---
num: "06"
title: "Computer Use: When APIs Don't Exist"
titleHtml: "Computer Use: When <em>APIs Don't Exist</em>"
description: "The desktop agent, tool hierarchy, and legacy app automation"
subtitle: "Claude can now control your mouse, keyboard, and screen. Any application on your desktop — not just the ones with APIs — is now part of the automation surface."
level: "L4"
order: 6
---

<div class="section-num">01 — 40 Million Views</div>

## The announcement that broke Twitter

When Anthropic announced Computer Use, the post hit 40 million views on Twitter in 16 hours. That ratio tells you something. People have been waiting for this — not because controlling a mouse is technically novel, but because it closes the last remaining gap in automation.

Every tool, every workflow, every application on your machine is now addressable by Claude. Not through an API. Not through a plugin. Through the same interface you use: the screen, the keyboard, the mouse.

This matters because the vast majority of software in the world was never designed to be automated. It was designed to be clicked. And now Claude can click.

<div class="section-num">02 — The Tool Hierarchy</div>

## Precise tools first, Computer Use as fallback

Computer Use is powerful, but it's not the first tool Claude reaches for. There's a clear hierarchy, and understanding it is essential to building reliable workflows.

| Priority | Tool Type | When It's Used |
|----------|----------|---------------|
| **1st** | API / MCP connectors | Structured interface exists — fastest, most reliable |
| **2nd** | CLI / shell commands | Command-line tool available — deterministic output |
| **3rd** | Computer Use | No structured interface — GUI-only applications |

This is important: Computer Use isn't replacing MCP. It's filling the gaps where structured interfaces don't exist. If your application has an API, use the API. If it has a CLI, use the CLI. Computer Use is for everything else — the long tail of GUI-only software that has no other way in.

> "Think of Computer Use as the universal fallback. The thing that makes the 'we can't automate that, there's no API' excuse disappear forever."

<div class="section-num">03 — Real Use Cases</div>

## What people are actually doing with it

The early use cases cluster around a common theme: tasks that were too tedious to do manually but impossible to automate because the application had no API.

<div class="callout">
  <div class="callout-label">Batch Processing in Photoshop</div>
  <p>
    A photographer pointed Claude at a folder of 150 photos and told it to open each one
    in Photoshop, apply specific adjustments (exposure +0.5, crop to 16:9, export as WebP),
    and save. Claude clicked through the menus, applied the settings, and processed the
    entire batch. Photoshop has scripting, but most people don't know ExtendScript —
    they know how to click menus. Now Claude clicks for them.
  </p>
</div>

<div class="callout">
  <div class="callout-label">Spreadsheet Manipulation</div>
  <p>
    Take a complex Excel workbook with pivot tables, conditional formatting, and macros.
    Claude can navigate sheets, enter formulas, adjust formatting, and build charts —
    the same way a human would. No VBA required.
  </p>
</div>

<div class="callout">
  <div class="callout-label">Legacy Enterprise Apps</div>
  <p>
    As Peter Gostev pointed out: every large corporation has those 20-year-old internal
    tools with no API. The ones built on ancient Java Swing or Windows Forms. The ones
    that cost millions to replace but run critical workflows. Computer Use doesn't care
    how old the UI is. If a human can click it, Claude can click it.
  </p>
</div>

<div class="callout">
  <div class="callout-label">Cross-App Workflows</div>
  <p>
    Copy data from one app, paste into another, switch tabs, fill forms, submit. The kind
    of work that executive assistants spend hours on — moving information between
    systems that were never designed to talk to each other.
  </p>
</div>

<div class="section-num">04 — Computer Use + Dispatch</div>

## Delegate GUI work from your phone

Computer Use gets truly interesting when you combine it with Dispatch. The workflow looks like this: you're on your phone, you send a message to Claude via Dispatch, and Claude spawns a Co-work session with Computer Use on your desktop.

<div class="callout">
  <div class="callout-label">Invoice Processing Workflow</div>
  <p><strong>1.</strong> From your phone, tell Claude: "Process this month's invoices"</p>
  <p><strong>2.</strong> Claude opens your email client on your desktop</p>
  <p><strong>3.</strong> Searches for invoices from the last 30 days</p>
  <p><strong>4.</strong> Downloads each attachment</p>
  <p><strong>5.</strong> Opens your accounting software</p>
  <p><strong>6.</strong> Enters each invoice — vendor, amount, date, category</p>
  <p><strong>7.</strong> Sends you a summary on Telegram: "12 invoices processed, total $14,832.50"</p>
</div>

You kicked this off from your phone while walking to lunch. Claude did the clicking on your desktop. You got a confirmation when it was done. The GUI work — the tedious, click-heavy, attention-demanding GUI work — happened without you.

This is the pattern that changes the economics of administrative work. Not because AI can think about invoices (it's been able to do that for years), but because it can now *operate the applications* that process them.

<div class="section-num">05 — Chrome DevTools MCP vs Computer Use</div>

## Pick the right tool for browser tasks

For browser-based work, you have two options, and the choice matters for both speed and reliability.

| Capability | Chrome DevTools MCP | Computer Use |
|-----------|-------------------|-------------|
| Speed | **Fast** — structured tool calls, no screen reading | Slower — takes screenshots, parses pixels |
| Reliability | **High** — DOM selectors, deterministic | Lower — visual parsing can misread elements |
| Page navigation | **Yes** — direct URL navigation | Yes — but through clicking |
| Form filling | **Yes** — fill by selector | Yes — but types character by character |
| Screenshots | **Yes** — programmatic capture | Yes — it's how it sees |
| Lighthouse audits | **Yes** — built-in tool | No |
| Non-browser apps | No | **Yes** — any desktop application |

The rule is simple: if the task is in a browser, use Chrome DevTools MCP. It's faster, more reliable, and gives you structured data back. Use Computer Use for everything that lives outside the browser — desktop applications, system dialogs, native apps, and those legacy tools that only exist as GUI windows.

> "Chrome DevTools MCP is a scalpel. Computer Use is a Swiss Army knife. Use the scalpel when you can. Reach for the Swiss Army knife when you must."
