---
num: "07"
title: "Running Agents in Production"
titleHtml: "Running Agents in <em>Production</em>"
description: "Habitats, evals, and production agent infrastructure."
subtitle: "If you got this far, you're ready to build systems that learn."
level: "L4 → L5"
audience: "Builders"
depth: 4
order: 7
transition: 4
sections:
  - title: "Run your first eval"
    type: exercise
    tool: "umwelten"
  - title: "Why evals matter"
    type: theory
  - title: "The fourth transition"
    type: theory
  - title: "Create a habitat config"
    type: exercise
    tool: "config.json"
  - title: "Chat with your agent, make corrections"
    type: exercise
  - title: "One agent, many interfaces"
    type: theory
  - title: "From eval to production"
    type: exercise
---

<div class="section-num">01 — Run Your First Eval</div>

## See how models actually perform on your tasks

Install umwelten:

```bash
npm install -g umwelten
```

Now run the car wash test — a deceptively simple eval that most models fail:

```bash
umwelten eval run \
  --prompt "Should I walk or drive to the car wash?" \
  --models "claude-sonnet-4,gpt-4o,gemini-2.5-pro" \
  --judge claude-sonnet-4 \
  --output results.json
```

The correct answer requires common sense — you drive to the car wash because your car needs to be there. 76% of models get it wrong. Total cost of running 131 models through this eval: $0.46.

You just ran your first eval. It took one command, cost less than a dollar, and revealed something real about model behavior that no benchmark would tell you.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Install umwelten and run the car wash eval. Look at the results — which models got it right? Which got it wrong? Now change the prompt to something from YOUR work. Cornwall Market: <code>umwelten eval run --prompt "An invoice from Chen's says flour and sugar. Which account code?" --models "claude-sonnet-4,gpt-4o,gemini-2.5-pro"</code>. Without the categorization skill, models have to guess. With different system prompts, they guess differently. This is why evals matter — you need to test with your tasks, not benchmarks.</p>
</div>

<div class="section-num">02 — Why Evals Matter</div>

## Your tasks, your tools, your cost threshold

Benchmarks tell you how a model performs on academic tasks. Evaluations tell you how it performs on *your* tasks, with *your* tools, at *your* cost threshold.

<div class="callout">
  <div class="callout-label">The MCP Tool Eval</div>
  <p>We ran 39 models against real Rivian vehicle data via MCP tools. The models had to call the right tools, parse the responses, and answer questions about real charging sessions and drive data. The standout: <strong>Mercury-2</strong>, a diffusion model, scored a perfect <strong>15/15</strong> in <strong>8.6 seconds</strong> at a cost of <strong>$0.006</strong>.</p>
</div>

Cornwall Market: eval the categorization task across models. Give each model a set of 50 real invoices and the categorization skill. Score them on accuracy.

| Model | Score | Notes |
|-------|-------|-------|
| Claude Sonnet | 47/50 | Missed 2 edge cases, 1 vendor name variation |
| GPT-4o | 41/50 | Consistent errors on Pacific Foods splits |
| Gemini 2.5 Pro | 44/50 | Strong on splits, weak on Q4 rules |
| Local model (Llama 3) | 28/50 | Cannot reliably handle multi-department splits |

The numbers are not the point. The point is that *you know* — concretely, with real data — which model works for your task. No benchmark can tell you that. Only an eval with your data, your rules, your edge cases.

### Same weights, different results

A finding that changes how you think about model selection:

<div class="callout">
  <div class="callout-label">Same Weights, Different Results</div>
  <p>We tested the same Nemotron model hosted on four different providers. The task was simple: use MCP tools to answer questions about vehicle data. <strong>Tool use success ranged from 1/6 to 6/6</strong> — same model weights, same prompt, same tools. The difference was entirely in the provider's infrastructure: how they handle tool call formatting, token limits, and response parsing.</p>
</div>

Infrastructure matters as much as the model. The provider you choose changes the behavior you get, even with identical weights. This is why evals must test the full stack — model + provider + tools — not just the model in isolation.

<div class="section-num">03 — The Fourth Transition</div>

## The system changes how the org works

The fourth transition goes beyond automation. The system does not just do work — it observes how work gets done, identifies patterns, and proposes changes.

Cornwall Market: the bookkeeping agent has been categorizing transactions for three months. It notices that a particular vendor's pricing has increased 15% over that period — something that was invisible when Sarah processed invoices one at a time. The system surfaces this: "Pacific Foods unit prices have increased 15% since January. Three items — olive oil, canned tomatoes, and paper towels — account for most of the increase. Consider requesting updated pricing or evaluating alternative suppliers."

Sarah confirms this is worth investigating. She calls Pacific Foods, renegotiates the paper towel pricing, and tells the agent: "Flag Pacific Foods for quarterly price monitoring going forward."

That correction feeds back into the system's knowledge. The agent updates its own rules. Next quarter, it will proactively check Pacific Foods pricing trends without being asked.

This is not automation. This is organizational adaptation. The system proposes. Humans decide. Corrections feed back in. The organization and the system co-evolve.

<div class="section-num">04 — Habitats</div>

## A persistent home for your agent

A habitat is a persistent agent container. The architectural insight: **an agent is a git repo.** Not metaphorically. The repo literally IS the agent. It contains the configuration, tools, skills, memory, and credentials the agent needs to operate. Git gives you everything else for free — version history, rollback, audit trails. When the agent modifies its own skills, the diff shows exactly what changed.

You do not deploy agents. You deploy repos.

Create a `config.json`:

```json
{
  "name": "bookkeeping-agent",
  "model": "claude-sonnet-4",
  "agents": [
    {
      "name": "categorizer",
      "description": "Categorizes transactions using Cornwall Market rules",
      "tools": ["quickbooks-query", "file-read", "file-write"]
    }
  ],
  "skills": ["categorization"],
  "tools": [
    "quickbooks-query",
    "telegram-send",
    "file-ops",
    "web-search",
    "self-modify"
  ],
  "memory": ["context.md", "decisions.md"],
  "stimulus": {
    "channels": ["telegram"],
    "schedule": "0 8 * * 1"
  }
}
```

The key fields:

| Field | What It Does |
|-------|-------------|
| **name** | Agent identity — persists across sessions |
| **model** | Which model powers the agent |
| **agents** | Sub-agents for specialized tasks — each with their own tool subset |
| **skills** | Markdown instructions the agent loads at startup |
| **tools** | Available tool set — including `self-modify` |
| **memory** | Files the agent reads and writes across sessions — persistent context |
| **stimulus** | What triggers the agent — channels and schedules |

The `self-modify` tool is what completes the distillation pipeline. Remember the progression from Chapter 01: conversation → CLAUDE.md → SKILL.md → MCP server. Now add the final step: the agent updates its own skills based on corrections.

The full pipeline is now: **conversation → CLAUDE.md → SKILL.md → MCP server → self-modifying agent**. Knowledge starts as something you say, gets captured as notes, gets formalized as a skill, gets exposed as a tool, and finally becomes part of a system that improves itself. Every step increases the formality, the automation, and the reliability. The agent does not just use its instructions — it refines them.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Create a <code>config.json</code> for a habitat relevant to your work. Think about what skills it needs, what tools it should have access to, what memory files it should maintain, and what should trigger it. You do not need to configure every field — start with name, model, skills, and tools. Add channels and schedules when you are ready.</p>
</div>

<div class="section-num">05 — Run Your Agent</div>

## Interact, correct, verify

Start a chat session with your agent:

```bash
umwelten chat bookkeeping-agent
```

Ask a real question. Make a correction. End the session. Start a new session. Verify the correction persisted.

Cornwall Market: Sarah starts a chat with the bookkeeping agent and asks about a $600 invoice from Chen's Produce.

The agent categorizes it correctly — account 5100. Sarah says, "Actually, any Chen's Produce items over $500 should be flagged for manager review. We had a case quantity error last quarter and I want to catch those early."

The agent acknowledges the correction and updates its categorization skill — adding a new exception rule. Sarah ends the session.

She starts a new session the next day. "I have a $720 invoice from Chen's Produce." The agent categorizes it to 5100 *and* flags it for manager review, citing the rule Sarah added yesterday. The correction stuck.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Run <code>umwelten chat your-agent</code>. Ask a real question from your domain. Then make a correction — tell the agent something it should do differently next time. End the session. Start a new one. Ask a question that should trigger the correction. Did it persist?</p>
  <p>If you enabled <code>self-modify</code> in your habitat config, the agent updated its own skill files. Check the skill — you will see the correction recorded. This is the feedback loop in action.</p>
</div>

<div class="section-num">06 — Multi-Interface Access</div>

## One agent, many windows

The same habitat, with the same tools and the same memory, is accessible from any interface:

| Interface | How It Works | Best For |
|-----------|-------------|----------|
| **CLI** | `umwelten chat bookkeeping-agent` | Interactive development, debugging, corrections |
| **Telegram** | Message the bot directly | Mobile access, quick checks, approvals |
| **Discord** | Channel or DM | Team collaboration, shared visibility |
| **Web dashboard** | Open in browser | History review, team access, management |

The interface is a surface. The agent underneath is the same. A correction you make on Telegram is reflected when you open the CLI. A decision logged in the web dashboard is available in Discord. One agent, many windows.

Every conversation is a `transcript.jsonl` file — searchable, replayable, exportable. When the agent picks up a conversation tomorrow, it loads the transcript and has full context. When you want to audit what the agent did last Tuesday, you search the transcripts.

### Multi-provider strategy

Umwelten supports multiple providers through a single `getModel()` interface:

```typescript
import { getModel } from 'umwelten';

const claude = getModel('claude-sonnet-4');
const gemini = getModel('gemini-2.5-pro');
const local  = getModel('ollama:llama3');

// All return the same interface — swap freely
const response = await claude.generate(prompt, { tools });
```

Same interface, any provider. The eval system uses this to test across providers. The production system uses it to route requests. Same code, different purposes.

<div class="section-num">07 — From Evaluation to Production</div>

## The same system runs both

Here is the insight that makes this different from most agent frameworks: the system that runs evaluations is the same system that runs production chat. Not a similar system. The same one.

| Mode | Models | Prompts | Tools | Output |
|------|--------|---------|-------|--------|
| **Eval** | Many (e.g., 39) | Fixed set, replayed | Real MCP servers | Scored results, comparison table |
| **Chat** | One (chosen) | Interactive, user-driven | Same MCP servers | Conversation, actions |

One MCP server. One tool set. One skill. In eval mode, the system replays prompts against many models and scores results. In chat mode, it talks to one model interactively. If the chat agent can do it, the eval tests it. If the eval reveals a problem, you have found a production bug.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Run an eval against your habitat's task. Cornwall Market: take 50 real invoices, run them through the categorization eval with the agent's current rules. Score: 47/50. Sarah corrects the 3 errors — two were vendor name variations the skill did not cover, one was a new supplier. She updates the rules. Re-eval: 49/50. The remaining miss is a genuinely ambiguous item that needs human judgment.</p>
  <p>That loop — eval, identify errors, correct, re-eval — is how the system gets better. Not through bigger models. Through better organizational knowledge captured in better skills, tested by real evals.</p>
</div>

This is how the fourth transition works in practice. The habitat runs in production — categorizing transactions, processing invoices, surfacing anomalies. The eval system measures whether it is getting better or worse. Expert corrections feed back into the habitat's skills and memory. The eval system measures whether those corrections actually improved performance.

> "The best test environment is production. The best test harness is the tool your users actually use. Build them as the same thing."
