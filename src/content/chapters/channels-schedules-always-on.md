---
num: "05"
title: "Channels, Schedules, and the Always-On Agent"
titleHtml: "Channels, Schedules, and the <em>Always-On</em> Agent"
description: "Event-driven Claude, morning briefings, and incident response"
subtitle: "At L4, Claude stops waiting for you. Channels let external events push into your session. Scheduled Tasks let Claude work while you sleep. The result is an agent that's always on, always connected, and always ready."
level: "L4"
order: 5
---

<div class="section-num">01 — Channels Invert the Model</div>

## Events push in, Claude responds

Every feature we've covered so far follows the same pattern: you tell Claude to do something. Channels invert that. Instead of you initiating, *events* push into your running Claude session, and Claude responds.

A Channel is an MCP server that pushes events. It connects to an external source — Telegram, Discord, a webhook endpoint, any HTTP POST — and when something happens, it delivers that event into your Claude session as context. Claude sees it, understands it, and can act on it using every tool and MCP server already connected.

<div class="callout">
  <div class="callout-label">The Inversion</div>
  <p><strong>Before Channels:</strong> You check Sentry, you check GitHub, you check Slack, you check
  your database. You pull information to Claude.</p>
  <p><strong>After Channels:</strong> Sentry alerts push in. GitHub notifications push in. Messages push
  in. Claude has the context before you even think to ask.</p>
</div>

This is the difference between "Claude as a tool you operate" and "Claude as a system that's aware of your world."

<div class="section-num">02 — Beyond Chat</div>

## Channels are not just messaging

The obvious use case is chatting with Claude via Telegram or Discord. Send a message from your phone, Claude responds in your session. That's useful, but it barely scratches the surface.

The real power of Channels is connecting *systems*, not people:

| Channel Source | What Pushes In | What Claude Can Do |
|---------------|---------------|-------------------|
| **Sentry** | Error alerts with stack traces | Analyze the error, check recent deploys, find the commit that caused it, draft a fix |
| **GitHub Actions** | CI failure notifications | Read the logs, identify the failing test, check if it's flaky or a real regression |
| **Webhook endpoint** | Any HTTP POST payload | Parse the payload, take action based on content — Stripe payment events, form submissions, anything |
| **Telegram / Discord** | Messages from you or your team | Respond conversationally, execute commands, report status |

> "The shift is from pulling information to having it pushed to you. Once you set up Channels, you stop checking things. Things come to you."
> — Damien Galarza

Dario Amodei has described Channels as "MCP servers, but in reverse" — instead of Claude reaching out to a service to get data, the service reaches in to Claude to deliver it. Same protocol, opposite direction.

<div class="section-num">03 — Scheduled Tasks</div>

## Local schedules and cloud schedules

Scheduled Tasks let Claude run recurring workflows without any trigger from you. There are two modes:

| Mode | Command | Where It Runs | Constraint |
|------|---------|--------------|-----------|
| **Local** | `/schedule` | On your machine, in a Claude Code session | Only runs while your machine is awake |
| **Cloud** | `/schedule --cloud` | On Anthropic's infrastructure | Always runs, but no access to local MCP servers or filesystem |

Local schedules are the more powerful option because they have full access to your environment — MCP servers, filesystem, SSH keys, everything. Cloud schedules trade that access for reliability: they run even when your laptop is closed.

The Claude team itself uses Scheduled Tasks heavily:

<div class="callout">
  <div class="callout-label">How the Claude Team Uses Schedules</div>
  <p><strong>Sweeping PRs:</strong> Every morning, review all open PRs, check for stale ones, ping authors</p>
  <p><strong>Building from approved issues:</strong> When an issue gets the "approved" label, pick it up and start implementation</p>
  <p><strong>Analyzing CI failures:</strong> Overnight, review all CI failures, categorize as flaky vs real, file bugs for real ones</p>
  <p><strong>Syncing docs:</strong> Weekly, check if documentation is out of sync with code changes and flag discrepancies</p>
</div>

<div class="section-num">04 — The Morning Briefing Pattern</div>

## Your daily standup, automated

This is the most immediately useful pattern for Scheduled Tasks. Set up a local schedule that runs at 7am, and let Claude compile your morning context before you sit down.

```
# What the scheduled task does at 7:00 AM:

1. Check email (Gmail MCP) — flag urgent threads, summarize overnight messages
2. Check GitHub — list open PRs needing review, CI status, new issues
3. Query database (Neon MCP) — error rates, signup numbers, key metrics
4. Check analytics — traffic trends, conversion changes, anomalies
5. Compile summary — one structured document with everything that matters
6. Send via Telegram channel — delivered to your phone before coffee
```

By the time you pick up your phone in the morning, you have a complete briefing: what happened overnight, what needs attention, what's on track. No dashboards to check, no inboxes to scan, no CI pages to load.

The compound effect is the key. Each item in that list uses a different MCP server. The morning briefing pattern only works because MCP made each of those integrations available through a single interface, and Scheduled Tasks made them run without you.

<div class="section-num">05 — The Incident Response Pattern</div>

## From alert to fix, hands-free

This pattern combines Channels and MCP into an automated incident response pipeline. It's the most advanced L4 pattern, and it shows what happens when all the pieces come together.

<div class="callout">
  <div class="callout-label">Incident Response Flow</div>
  <p><strong>1. Alert arrives:</strong> Monitoring system sends a webhook to a Channel — "500 error rate
  spike on /api/checkout"</p>
  <p><strong>2. Check server health:</strong> Claude queries the deployment via Vercel MCP — is the server
  up? When was the last deploy?</p>
  <p><strong>3. Query database:</strong> Claude checks Neon MCP for recent error logs, failed transactions,
  connection pool status</p>
  <p><strong>4. Check deployment logs:</strong> Claude pulls Vercel runtime logs for the failing endpoint</p>
  <p><strong>5. Capture the error:</strong> Claude uses Chrome DevTools MCP to navigate to the failing page,
  screenshot the error state, capture console output</p>
  <p><strong>6. Create GitHub issue:</strong> Claude files a detailed issue with all findings: error logs,
  database state, screenshots, suspected root cause</p>
  <p><strong>7. Optionally open a fix PR:</strong> If the root cause is clear (a recent commit, a config
  change), Claude can open a PR with the fix for human review</p>
</div>

Each step in that flow uses a different MCP server. The Channel provides the trigger. The MCP servers provide the tools. Claude provides the reasoning — it's not following a rigid runbook, it's investigating an incident the way a senior engineer would.

> "The first time the incident response pattern caught a real bug at 3am, diagnosed it, and had a PR ready by the time I woke up, I understood what L4 actually means."

This is where the maturity model stops being abstract. L4 isn't a certification or a milestone — it's the moment Claude is doing real work while you're asleep, and you trust it enough to let it.
