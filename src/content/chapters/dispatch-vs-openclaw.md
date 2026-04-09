---
num: "04"
title: "Dispatch vs OpenClaw"
titleHtml: "Dispatch vs <em>OpenClaw</em>"
description: "Remote control, orchestration, and why the security model matters"
subtitle: "Remote Control turns your phone into a window to your local Claude session. Dispatch turns it into an orchestrator that spawns and manages multiple sessions. Together, they shift the relationship from \"using a tool\" to \"delegating to a system.\""
level: "L3 → L4"
order: 4
---

<div class="section-num">01 — Remote Control</div>

## Your phone as a window into a local session

Start a Claude Code session with the `--remote-control` flag and it generates a QR code. Scan it with your phone and you're connected — full read/write access to the same session running on your machine.

```
claude --remote-control
```

Or from an existing session, use the `/rc` command to enable remote control without restarting. Either way, the result is the same: your phone becomes a portable interface to everything running locally.

<div class="callout">
  <div class="callout-label">What Remote Control Is Not</div>
  <p>Nothing runs in the cloud. Your code, your files, your MCP servers — everything stays
  on your machine. The phone is a thin client that sends messages and receives responses. The
  full local environment, including all connected MCP servers, is available through the
  phone interface.</p>
</div>

This matters more than it sounds. It means you can walk away from your desk, pull out your phone, and tell Claude to run a migration, check deployment logs, or fix a failing test — and it executes with full access to your local environment, your database connections, your SSH keys, everything.

<div class="section-num">02 — When It Clicks</div>

## The delegation shift

The moment people stop thinking of Remote Control as "a mobile app" and start thinking of it as "delegation" is when everything changes. It's not about productivity. It's about a fundamentally different relationship with your work.

> "Fixed two bugs and released an App Store update without touching my laptop."
> — Roman Mirzoyan

That's not a faster workflow. That's a different kind of workflow. You're not at your desk, you're not in your IDE, and you're still shipping. The computer is doing the work. You're giving direction.

> "It's a relationship shift. You stop managing a tool and start managing an outcome."
> — Gagan

This is the L3 → L4 transition. At L3, Claude is connected to your data and tools. At L4, you've internalized that you don't need to be at the keyboard to use them. The mental model flips from "I operate Claude" to "Claude operates, and I steer."

<div class="section-num">03 — Dispatch</div>

## The orchestrator

Remote Control gives you one session from your phone. Dispatch gives you many. It's a persistent conversation thread that acts as an orchestrator — you describe what you need, and Dispatch figures out the right session type (Claude Code for development tasks, Co-work for knowledge work) and spawns it.

Pavel Huron ran a 48-hour experiment that captures the pattern perfectly:

<div class="callout">
  <div class="callout-label">Pavel's 48-Hour Dispatch Experiment</div>
  <p><strong>Morning coffee:</strong> Dictated a competitor analysis task. Dispatch spawned a Co-work session
  and started researching.</p>
  <p><strong>Walking the dog:</strong> Voice-messaged a code review request. Dispatch spawned a Code session
  and began reviewing.</p>
  <p><strong>Jump arena with kids:</strong> Checked in on both tasks between trampolines. Both were progressing.
  Gave a couple of course corrections.</p>
  <p><strong>Result:</strong> 25 minutes of direction, 3+ hours of execution.</p>
</div>

The ratio is the point. Dispatch doesn't make you faster at doing work. It lets you spend 25 minutes directing and get 3 hours of output. That's not a productivity improvement — it's a category change.

<div class="section-num">04 — Dispatch vs OpenClaw</div>

## Security, stability, and the 90% overlap

The comparison is inevitable. OpenClaw (formerly OpenManus) promised a similar vision: autonomous agents you can direct from anywhere. So how does Dispatch stack up?

> "It covers 90% of what I was trying to use OpenClaw for, but feels far less likely to upload my entire drive to a malware site."
> — Ethan Mollick

Mollick's quote gets at the fundamental difference: the security model.

| Dimension | Dispatch | OpenClaw |
|-----------|----------|----------|
| **Where files live** | On your machine. Nothing leaves unless you approve it. | Cloud sandboxes. Your data is on their infrastructure. |
| **Action approval** | You approve destructive actions in real-time from your phone | Varies by configuration. Often fully autonomous. |
| **Stability** | Backed by Anthropic. Consistent model behavior. | Open-source, community-maintained. Quality varies. |
| **Connectors** | MCP ecosystem: Gmail, browsers, databases, deployment — existing and growing | Custom integrations. Smaller ecosystem. |

But Mollick also flags what Dispatch is still missing:

<div class="callout">
  <div class="callout-label">What's Missing (per Mollick)</div>
  <p><strong>Channel invitations:</strong> No way for Dispatch to proactively invite collaborators into a session</p>
  <p><strong>Heartbeat / proactivity:</strong> Dispatch waits for you. It doesn't nudge you when something
  needs attention.</p>
  <p><strong>Multiple parallel sessions:</strong> Dispatch can spawn sessions, but managing many at once is
  still clunky. The UX needs work.</p>
</div>

These are real gaps. But for most users, the security model alone is enough to tip the balance. Your files stay local, you approve actions, and the system is built by the same company that builds the model.

<div class="section-num">05 — When to Use Which</div>

## Remote Control, Dispatch, or Channels

These three features serve different patterns. Picking the right one depends on the shape of the work.

| Feature | Sessions | Control Style | Best For |
|---------|----------|--------------|----------|
| **Remote Control** | One active session | Hands-on, interactive | Debugging a specific issue, deploying, running migrations — you're actively steering |
| **Dispatch** | Multiple spawned sessions | Delegation, check-ins | Parallel workstreams, research + code in tandem, morning task batches |
| **Channels** | Event-driven | Automation, reactive | Monitoring alerts, CI failures, incoming messages — Claude responds to the world |

In practice, most L4 users combine all three. Remote Control for the urgent fix, Dispatch for the morning batch of tasks, Channels for the overnight monitoring. They're not competing features — they're different modes of the same system.
