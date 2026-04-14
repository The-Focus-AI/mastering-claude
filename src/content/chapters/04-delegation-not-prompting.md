---
num: "04"
title: "Delegation, Not Prompting"
titleHtml: "Delegation, Not <em>Prompting</em>"
description: "The system starts acting on what it sees. You steer, it executes."
subtitle: "The relationship changes: from operating Claude to delegating to Claude."
level: "L3 → L4"
audience: "Teams"
depth: 2
order: 4
transition: 3
sections:
  - title: "Install Claude Code"
    type: exercise
    tool: "Claude Code"
  - title: "Activate your skill in the terminal"
    type: exercise
  - title: "The delegation shift"
    type: theory
  - title: "Use Remote Control from your phone"
    type: exercise
    tool: "Remote Control"
  - title: "Dispatch and Claw"
    type: theory
  - title: "Delegate a real task from your phone"
    type: exercise
---

<div class="section-num">01 — Your First Terminal Session</div>

## Install Claude Code

This chapter introduces the third tool in the progression: Claude Code, a terminal-native agent. You have used Claude.ai in a browser, the Claude mobile app for capture, and Co-work for data analysis. Claude Code is different from all of them. It has full access to your filesystem, your shell, your git history, and every tool on your machine.

Install it:

```bash
npm install -g @anthropic-ai/claude-code
```

Then open a terminal, navigate to a project directory — any directory where you have files — and run:

```bash
claude
```

That is it. Claude Code starts and you are in a conversation, but unlike the browser or mobile app, this conversation is grounded in your actual environment. Claude can see the files around it.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Install Claude Code and run <code>claude</code> in a project directory. Ask: "What files are in this directory?" Claude will actually look — it reads your filesystem, not guessing from context. Try "What's in the README?" or "Show me the most recently modified files." Notice the difference: Claude is not just responding from general knowledge. It is looking at your actual machine.</p>
</div>

Cornwall Market: Sarah opens Claude Code in the directory where she has been building her project. She asks, "What files are here?" Claude lists everything — including the `skills/` folder where she saved her categorization SKILL.md from Chapter 02. Claude sees it. Claude can read it. And that changes everything.

Notice what also happens: if this project has a `CLAUDE.md` file (the project memory from Chapter 02), Claude reads that too. Every session starts by loading CLAUDE.md and any skills in the project. The distillation pipeline is already working — your accumulated knowledge from previous conversations persists automatically.

<div class="section-num">02 — Skills Come Alive</div>

## Your skill meets your environment

Take the SKILL.md you wrote in Chapter 02. Place it in a `skills/` directory inside your project:

```
your-project/
  skills/
    categorization/
      SKILL.md
```

Start a new Claude Code session. Claude reads the skill at startup and gains the capability — without you mentioning it, without you pasting anything into the conversation.

Now ask Claude a domain-specific question. One that requires the knowledge in your skill.

Cornwall Market: Sarah starts a new Claude Code session and asks, "How should I categorize a $6,000 renovation payment for Chen's Bakery in Q4?"

Claude responds using the skill. It knows that Chen's Bakery Supplies is account 5120, not to be confused with Chen's Produce at 5100. It knows that building improvements go to 6250 and need to be tracked by store location. It knows that Q4 means cross-referencing contractor payments against year-to-date totals for 1099 reporting, and a $6,000 payment definitely crosses the threshold. It flags all of this without Sarah having to explain any of it.

This is the moment the skill becomes real. It is not a document anymore — it is operational knowledge that Claude uses automatically.

And the distillation continues in real time. When Sarah corrects Claude — "No, that should be 6250 not 6100, it's a building improvement" — she can say "update CLAUDE.md with that correction" or "update the categorization skill." The correction moves from conversation into persistent knowledge. Every interaction is a chance to refine the system.

This is the meta-pattern: **every discovery gets documented back into the system.** Future sessions inherit all previous learnings. The project teaches Claude how to work on it.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Place your SKILL.md from Chapter 02 into a <code>skills/</code> directory in your project. Start a new Claude Code session in that directory. Ask a domain-specific question — something that requires the knowledge in your skill. Does Claude reference your rules? Does it get the details right? If it misses something, update your SKILL.md and try again.</p>
</div>

<div class="section-num">03 — The Delegation Shift</div>

## From operating Claude to steering Claude

There is a mental shift that happens somewhere around this point. You stop thinking of Claude as a tool you operate and start thinking of it as a collaborator you steer. The difference is subtle but profound.

Tezlab's support system started as a straightforward ticket-response tool. Then we added an investigative layer — infrastructure monitoring, log analysis, pattern detection. The system went from reacting to support tickets to proactively identifying operational improvements nobody had asked about. Hosting costs dropped 20%. Not because anyone asked the system to optimize hosting. Because the system saw the pattern and surfaced it.

> "Fixed two bugs and released an App Store update without touching my laptop."
> — Roman Mirzoyan

That is not a faster workflow. That is a different kind of workflow. You are not at your desk, you are not in your IDE, and you are still shipping. The computer is doing the work. You are giving direction.

> "It's a relationship shift. You stop managing a tool and start managing an outcome."
> — Gagan

This is the L3 → L4 transition. At L3, Claude is connected to your data and tools. At L4, you have internalized that you do not need to be at the keyboard to use them. The mental model flips from "I operate Claude" to "Claude operates, and I steer."

<div class="section-num">04 — Remote Control</div>

## Your phone as a window into a local session

Start a Claude Code session with the `--remote-control` flag and it generates a QR code. Scan it with your phone and you are connected — full read/write access to the same session running on your machine.

```bash
claude --remote-control
```

Or from an existing session, use the `/rc` command to enable remote control without restarting.

<div class="callout">
  <div class="callout-label">What Remote Control Is Not</div>
  <p>Nothing runs in the cloud. Your code, your files, your MCP servers — everything stays on your machine. The phone is a thin client that sends messages and receives responses. The full local environment, including all connected MCP servers, is available through the phone interface.</p>
</div>

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Run <code>claude --remote-control</code> in your terminal. Scan the QR code with your phone. Walk away from your desk — across the room, to the kitchen, wherever. From your phone, ask Claude a question that uses your skill. Cornwall Market: Sarah scans the QR code, walks out to the shop floor, and asks from her phone, "What transactions from last week are still uncategorized?" Claude checks the files and responds — from her phone, while she is standing in the produce aisle.</p>
  <p>Notice how the relationship feels different. You are not at the computer. The computer is doing the work. You are steering.</p>
</div>

<div class="section-num">05 — Dispatch and Claw</div>

## The orchestrator and the alternative

Remote Control gives you one session from your phone. Dispatch gives you many. It is a persistent conversation thread that acts as an orchestrator — you describe what you need, and Dispatch figures out the right session type (Claude Code for development tasks, Co-work for knowledge work) and spawns it.

Pavel Huron ran a 48-hour experiment that captures the pattern perfectly:

<div class="callout">
  <div class="callout-label">Pavel's 48-Hour Dispatch Experiment</div>
  <p><strong>Morning coffee:</strong> Dictated a competitor analysis task. Dispatch spawned a Co-work session and started researching.</p>
  <p><strong>Walking the dog:</strong> Voice-messaged a code review request. Dispatch spawned a Code session and began reviewing.</p>
  <p><strong>Jump arena with kids:</strong> Checked in on both tasks between trampolines. Both were progressing. Gave a couple of course corrections.</p>
  <p><strong>Result:</strong> 25 minutes of direction, 3+ hours of execution.</p>
</div>

The ratio is the point. Dispatch does not make you faster at doing work. It lets you spend 25 minutes directing and get 3 hours of output. That is not a productivity improvement — it is a category change.

Claw (formerly OpenManus/OpenClaw) offers a similar vision from the open-source side — autonomous agents you direct from anywhere. The comparison is inevitable.

> "It covers 90% of what I was trying to use OpenClaw for, but feels far less likely to upload my entire drive to a malware site."
> — Ethan Mollick

Mollick's quote gets at the fundamental difference: the security model. With Dispatch, your files stay on your machine. You approve destructive actions in real-time. With Claw, your data lives on their infrastructure and the autonomy level varies by configuration. Having alternatives is healthy — the space is evolving fast, and competition makes all the tools better. But for most users, the security model tips the balance.

<div class="section-num">06 — What Changed</div>

## Three capabilities in one chapter

Step back and look at what you have now that you did not have at the start of this chapter:

1. **Claude Code** — a terminal agent that sees your filesystem and runs commands
2. **An active skill** — your organizational knowledge, operational in every Claude Code session
3. **Remote Control** — your phone as a window into your full local environment

These three things compound. The skill encodes your knowledge (Chapter 02). Claude Code makes that knowledge operational (this chapter). Remote Control means you do not need to be at your desk to use it. And the distillation pipeline is live — every conversation correction can flow back into CLAUDE.md or the skill itself, making the system smarter with each interaction.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>From your phone via Remote Control, give Claude a real task. Not a test — something from your actual work this week. Cornwall Market: Sarah, standing in the stockroom, sends a message from her phone: "Summarize this week's invoices from Chen's Produce and flag anything unusual." Claude reads the files, applies the categorization skill, and responds with a summary — all while Sarah is counting inventory.</p>
  <p>Notice how the relationship feels different from typing into a chat window. You are not operating a tool. You are delegating to a system that knows your rules, sees your data, and acts on your behalf.</p>
</div>

In the next chapter, you will connect your actual data via MCP — turning Claude Code from a system that knows your rules into a system that can act on your live data. Then you will set up scheduled tasks and channels to make the system always-on. The delegation is just beginning.
