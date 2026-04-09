---
num: "08"
title: "The Compound System"
titleHtml: "The <em>Compound</em> System"
description: "How it all multiplies, architecture patterns, and the path from L0 to L5"
subtitle: "Every capability you add multiplies across every access method. This isn't additive. It's multiplicative. And that changes everything about how you think about building."
level: "L5"
order: 8
---

<div class="section-num">01 — The Multiplier Effect</div>

## Capabilities times access methods

Most people think about AI capabilities as a list. I added a skill, now I have one more thing Claude can do. I connected an MCP server, now I have two more things. Additive. Linear. Wrong.

The correct mental model is multiplication:

```
Capabilities (skills + MCP servers)
  × Access Methods (terminal + remote + dispatch + channels + schedule)
  = Total Power
```

Let's make this concrete. Say you have 5 skills and 3 MCP servers. That's 8 capabilities. You have 5 access methods: terminal, Remote Control, Dispatch, Channels, and scheduled tasks. The math:

<div class="callout">
  <div class="callout-label">The Multiplication</div>
  <p><strong>Additive thinking:</strong> 5 skills + 3 MCP servers = 8 things Claude can do</p>
  <p><strong>Multiplicative reality:</strong> 8 capabilities × 5 access methods = <strong>40 workflows</strong></p>
</div>

Every new skill you add doesn't just add one workflow. It adds one workflow *per access method*. A pocketcast skill isn't just a terminal command — it's a terminal command, a remote-triggered action, a dispatched task, a channel response, and a scheduled job. Five workflows from one skill.

And every new access method you enable doesn't add one workflow. It adds one workflow *per capability*. When you set up Channels, every existing skill and MCP server becomes event-triggered. That's the compound effect.

<div class="section-num">02 — Architecture Patterns</div>

## Four patterns that use everything

Here are four architecture patterns we use in production. Each one combines multiple capabilities across multiple access methods. None of them would work with just one feature.

<div class="callout">
  <div class="callout-label">Pattern A: Morning Briefing</div>
  <p><strong>Trigger:</strong> Scheduled — runs at 7:00 AM daily</p>
  <p><strong>1.</strong> Check email for anything urgent (MCP)</p>
  <p><strong>2.</strong> Pull GitHub notifications and PR status (MCP)</p>
  <p><strong>3.</strong> Query the database for overnight metrics (Neon MCP)</p>
  <p><strong>4.</strong> Check analytics for traffic anomalies (skill)</p>
  <p><strong>5.</strong> Compile everything into a briefing</p>
  <p><strong>6.</strong> Send via Telegram (Channel)</p>
  <p><strong>Result:</strong> You wake up to a summary of everything that matters, compiled
  from four different systems, delivered to your phone before your first coffee.</p>
</div>

<div class="callout">
  <div class="callout-label">Pattern B: Content Pipeline</div>
  <p><strong>Trigger:</strong> Scheduled or manual</p>
  <p><strong>1.</strong> Check Pocket Casts for new starred episodes (pocketcast skill)</p>
  <p><strong>2.</strong> Download and transcribe with speaker identification (transcriber skill)</p>
  <p><strong>3.</strong> Draft a newsletter from the transcript (newsletter skill)</p>
  <p><strong>4.</strong> Post a thread summary to Twitter (skill)</p>
  <p><strong>Result:</strong> A podcast you starred on your morning walk becomes a newsletter
  draft and social thread by the time you sit down at your desk. Run it on a schedule and
  it happens without you.</p>
</div>

<div class="callout">
  <div class="callout-label">Pattern C: Full Deploy</div>
  <p><strong>Trigger:</strong> Dispatch from phone</p>
  <p><strong>1.</strong> Run the test suite (Claude Code)</p>
  <p><strong>2.</strong> Create a Neon branch for staging data (Neon MCP)</p>
  <p><strong>3.</strong> Deploy to staging (Vercel MCP)</p>
  <p><strong>4.</strong> Run Lighthouse audit on staging (Chrome DevTools MCP)</p>
  <p><strong>5.</strong> If audit passes, deploy to production (Vercel MCP)</p>
  <p><strong>6.</strong> Confirm via Telegram (Channel)</p>
  <p><strong>Result:</strong> You kick off a full deploy from your phone at lunch. Tests,
  staging, performance audit, production — all automated. You get a Telegram message
  when it's live.</p>
</div>

<div class="callout">
  <div class="callout-label">Pattern D: Incident Response</div>
  <p><strong>Trigger:</strong> Channel alert (monitoring webhook)</p>
  <p><strong>1.</strong> Check server status (marina MCP)</p>
  <p><strong>2.</strong> Query the database for recent errors (Neon MCP)</p>
  <p><strong>3.</strong> Pull deployment logs (Vercel MCP)</p>
  <p><strong>4.</strong> Capture the error state in browser (Chrome DevTools MCP)</p>
  <p><strong>5.</strong> Create a GitHub issue with all context (MCP)</p>
  <p><strong>6.</strong> Optionally: attempt a fix and deploy</p>
  <p><strong>Result:</strong> An alert fires at 2 AM. By the time you see it in the morning,
  Claude has already diagnosed the issue, gathered all the context, created an issue, and
  possibly fixed it.</p>
</div>

<div class="section-num">03 — What to Build Next</div>

## The progression is always the same

If you've read this far and you're wondering where to start, the answer is simple. The progression is always the same:

| Stage | What You Build | How to Find It |
|-------|---------------|---------------|
| **1. Manual command** | A Claude Code prompt you type by hand | Something you already do with Claude |
| **2. Skill** | A SKILL.md that packages the command | Something you've typed more than twice |
| **3. Scheduled task** | The skill runs on a cron schedule | Something you check every morning |
| **4. Channel trigger** | The skill runs in response to an event | Something that needs to happen when X occurs |

Look at your week. What did you do more than twice? That's your next skill. What do you check every morning? That's your next scheduled task. What fires an alert that requires the same response every time? That's your next channel trigger.

Don't try to build the compound system all at once. Build one skill. Use it for a week. Then schedule it. Then connect it to a channel. Each step is small. The compound effects take care of the rest.

<div class="section-num">04 — The Maturity Journey</div>

## L0 through L5, mapped to everything in this book

Throughout this book, we've been tracking a maturity model. Here's how it maps to everything we've covered:

| Level | Description | Chapter |
|-------|------------|---------|
| **L0** | Knowledge lives in people's heads. Nothing is written down. Claude is a chatbot you type prompts into. | Ch 01 |
| **L1** | Individual experiments. One person has a working setup on their laptop. It works for them, but it's not shareable. | Ch 01 |
| **L2** | Skills make work legible. Tribal knowledge becomes SKILL.md files. Anyone can install a skill and run it with their own credentials. | Ch 02 |
| **L3** | MCP connects proprietary data. Your databases, APIs, and internal systems become available to Claude through a standard protocol. | Ch 03 |
| **L4** | Channels, schedules, dispatch, and Computer Use make the system always-on. Claude reacts to events, runs on schedules, and operates GUI applications — all without you at the keyboard. | Ch 04–06 |
| **L5** | The system evaluates and improves itself. Umwelten runs evals against real work, compares models, and the same infrastructure serves both testing and production. | Ch 07–08 |

Most teams are at L0 or L1. Getting to L2 — writing your first skill — is the hardest step because it requires changing how you think about work. Everything after that is incremental.

<div class="section-num">05 — Conclusion</div>

## Start with one skill

> "For AI-powered coding teams, a very different software development process is possible with large strategic implications." — Ethan Mollick

Mollick is right, but the framing is too narrow. It's not just coding teams. It's any team that does repetitive knowledge work — which is every team.

The features we've covered in this book — skills, MCP, Dispatch, Channels, Computer Use, schedules, Umwelten — aren't a product roadmap you need to implement top to bottom. They're a menu. Pick the thing that solves your most immediate problem.

For most of us, it's just a big checklist of things to try:

Start with one skill. The one that automates the thing you did three times this week. Connect one MCP server. The database you query every morning. Try Remote Control once. See what it feels like to run Claude from your phone.

The compound effects take care of the rest. Each piece you add multiplies with everything you've already built. That's the whole point.

We're building this in the open. If you want to share what you're building, compare notes, or tell us what we got wrong: **<a href="mailto:hey@thefocus.ai" style="color: var(--accent);">hey@thefocus.ai</a>**
