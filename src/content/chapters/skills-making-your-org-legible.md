---
num: "02"
title: "Skills: Making Your Org Legible"
titleHtml: "Skills: Making Your <em>Org Legible</em>"
description: "Building real skills, anatomy of SKILL.md, credential patterns"
subtitle: "A skill is a markdown file that teaches Claude how to do something specific. It's not code — it's instructions. And it's the single most important thing you can do to move from L1 to L2."
level: "L1 → L2"
order: 2
---

<div class="section-num">01 — What Is a Skill</div>

## Markdown instructions, not code

Claude Code isn't an IDE plugin or a code completion tool. It's a full agent that runs in your terminal with access to everything on your machine: filesystem, shell, git, environment variables, SSH keys, 1Password vault. You talk to it in natural language and it executes.

A skill teaches Claude a new capability by giving it context: what scripts to call, how to format output, what the user typically wants. Claude reads the skill at conversation start and gains the capability.

Here's the anatomy of a real skill — the Pocket Casts integration we use for our content pipeline:

```
# skills/pocketcast/SKILL.md
---
name: pocketcast
version: 1.0.0
user_invokable: true
triggers:
  - "list starred episodes"
  - "check my podcasts"
  - "podcast history"
  - "show notes"
---

## Usage

Run scripts via: npx tsx ${CLAUDE_PLUGIN_ROOT}/scripts/pocketcast.ts

### Available Commands

- `starred` — List all starred episodes
- `recent [--limit=N]` — Recent listening history
- `search <query>` — Search by title or podcast name
- `shownotes <uuid>` — Get episode show notes
- `episode <uuid>` — Detailed episode metadata
```

<div class="section-num">02 — Skill Composition</div>

## Skills are composable

A single skill is useful. Multiple skills chained together are transformative. A content pipeline might chain three skills:

<div class="callout">
  <div class="callout-label">Content Pipeline</div>
  <p><strong>1. pocketcast</strong> — find a recent podcast episode</p>
  <p><strong>2. interview-transcriber</strong> — download and transcribe with speaker identification</p>
  <p><strong>3. buttondown</strong> — draft a newsletter from the transcript</p>
</div>

Each skill is standalone, but Claude orchestrates them into a workflow because it understands the intent. You say "transcribe the Claude podcast I listened to recently and draft a newsletter about it" and Claude chains pocketcast → transcriber → buttondown without you specifying the steps.

<div class="section-num">03 — Plugins</div>

## Packaging skills for distribution

A plugin is a directory with a manifest that bundles one or more skills, agents, hooks, and configuration. The structure:

```
my-plugin/
  .claude-plugin/
    plugin.json          # manifest: name, version, keywords
  skills/
    my-skill/
      SKILL.md           # skill definition
  scripts/
    my-tool.ts           # backing scripts
```

No build step, no compilation, no package manager. Drop it in and Claude picks it up. Plugins can be shared through the marketplace or installed directly from git.

<div class="section-num">04 — Credentials</div>

## The cascading lookup

A well-designed skill handles credentials through a cascading lookup. This means you never hardcode secrets, and the same skill works across machines and teams.

<div class="callout">
  <div class="callout-label">Credential Priority</div>
  <p><strong>1. Project-local:</strong> <code>.claude/my-skill.local.json</code> (gitignored, highest priority)</p>
  <p><strong>2. Global config:</strong> <code>~/.config/my-skill/credentials.json</code></p>
  <p><strong>3. 1Password:</strong> Look up item by name, extract fields automatically</p>
</div>

This is the difference between L1 and L2. At L1, one person has a working setup on their laptop. At L2, the skill is shareable — anyone on the team can install it and their own credentials cascade in without touching the skill code.

<div class="section-num">05 — Why This Matters</div>

## Legibility is the foundation

When you write a skill, you're doing something more important than teaching Claude a trick. You're making a piece of your organization's work *legible* — describable in a form machines can follow.

The tribal knowledge that lives in one person's head ("check Pocket Casts for new episodes, transcribe the good ones, write up a summary") becomes a skill that anyone can invoke and that Claude can chain, schedule, and trigger automatically.

That's the L1 → L2 transition. And everything else in this book builds on it.
