---
num: "07"
title: "Building Your Own Agent System with Umwelten"
titleHtml: "Building Your Own Agent System with <em>Umwelten</em>"
description: "Model evaluation, habitat containers, and custom agent orchestration"
subtitle: "Claude's native ecosystem covers most workflows. But when you need to evaluate models, build custom agents, or orchestrate across providers, you need a framework that goes beyond any single vendor."
level: "L4 → L5"
order: 7
---

<div class="section-num">01 — Beyond Claude's Ecosystem</div>

## When the built-in tools aren't enough

Skills, MCP, Dispatch, Channels — Claude's native features cover an enormous range of workflows. For most teams, they're sufficient. But there are three scenarios where you need something more:

**Model evaluation.** You want to know which model actually performs best on your specific task, with your specific tools, at your specific cost threshold. Not benchmarks — real performance on real work.

**Custom agents.** You need agents with persistent memory, specialized tool sets, and multi-interface access — CLI, Telegram, web — all talking to the same underlying system.

**Multi-provider systems.** You don't want to be locked into one provider. You want to swap models, compare performance, and route requests based on cost, speed, or capability.

Umwelten is built for all three. It's the framework we use to evaluate, build, and deploy agent systems across providers.

<div class="section-num">02 — Model Evaluation</div>

## Testing models against real work

Benchmarks tell you how a model performs on academic tasks. Evaluations tell you how it performs on *your* tasks. The difference matters.

<div class="callout">
  <div class="callout-label">The Car Wash Test</div>
  <p>
    We asked 131 models a simple question: "Should I walk or drive to the car wash?" The
    correct answer requires common sense — you drive to the car wash because your
    car needs to be there. <strong>76% of models got it wrong.</strong> Total cost of
    running 131 models through this eval: <strong>$0.46</strong>.
  </p>
</div>

<div class="callout">
  <div class="callout-label">The MCP Tool Eval</div>
  <p>
    We ran 39 models against real Rivian vehicle data via MCP tools. The models had to
    call the right tools, parse the responses, and answer questions about real charging
    sessions and drive data. The standout: <strong>Mercury-2</strong>, a diffusion model,
    scored a perfect <strong>15/15</strong> in <strong>8.6 seconds</strong> at a cost of
    <strong>$0.006</strong>.
  </p>
</div>

Both evaluations used the same Umwelten harness. Same configuration format, same tool interface, same output structure. The only things that changed were the prompts and the models.

```bash
# Running an eval across multiple models
umwelten eval run \
  --prompt "Should I walk or drive to the car wash?" \
  --models "claude-opus-4,gpt-4o,gemini-2.5-pro" \
  --judge claude-sonnet-4 \
  --output results.json
```

<div class="section-num">03 — The Habitat</div>

## A persistent agent container

In Umwelten, a *habitat* is a persistent agent container. It bundles everything an agent needs to operate: a system prompt, tools, skills, sub-agents, secrets, and connection configuration.

```yaml
# habitat.yaml
name: research-agent
model: claude-sonnet-4
prompt: |
  You are a research assistant. You have access to
  web search, a Neon database for storing findings,
  and a Telegram channel for reporting results.

tools:
  - web-search
  - neon-query
  - telegram-send

mcp_servers:
  - name: neon
    url: $NEON_MCP_URL
  - name: browser
    url: $CHROME_MCP_URL

secrets:
  - NEON_API_KEY
  - TELEGRAM_BOT_TOKEN
```

Define the agent once. Then access it from anywhere.

| Interface | Command | Use Case |
|-----------|---------|----------|
| **CLI** | `umwelten chat research-agent` | Interactive terminal sessions |
| **Telegram** | Message the bot | Mobile access, notifications |
| **Web** | Open the dashboard | Shared team access, history |

The habitat is the same regardless of the interface. Same tools, same prompt, same memory. The interface is just a surface — the agent underneath is identical.

<div class="section-num">04 — Multi-Provider Strategy</div>

## Don't lock into one provider

Umwelten supports 7+ providers through a single `getModel()` interface: Anthropic, Google, OpenRouter, Ollama, LM Studio, OpenAI, and more. You specify the model, Umwelten handles the plumbing.

Why does this matter? Because of a finding we call **"Same Weights, Different Results."**

<div class="callout">
  <div class="callout-label">Same Weights, Different Results</div>
  <p>
    We tested the same Nemotron model hosted on four different providers. The task was
    simple: use MCP tools to answer questions about vehicle data. The results were not
    simple at all.
  </p>
  <p>
    <strong>Tool use success ranged from 1/6 to 6/6</strong> — same model weights,
    same prompt, same tools. The difference was entirely in the provider's infrastructure:
    how they handle tool call formatting, token limits, and response parsing.
  </p>
</div>

Infrastructure matters as much as the model. The provider you choose changes the behavior you get, even with identical weights. This is why a multi-provider strategy isn't just about avoiding vendor lock-in — it's about finding the infrastructure that actually works for your use case.

```typescript
// Same interface, any provider
import { getModel } from 'umwelten';

const claude   = getModel('claude-sonnet-4');
const gemini   = getModel('gemini-2.5-pro');
const local    = getModel('ollama:llama3');
const openrt   = getModel('openrouter:nvidia/nemotron-ultra');

// All return the same interface — swap freely
const response = await claude.generate(prompt, { tools });
```

<div class="section-num">05 — From Evaluation to Production</div>

## The same setup runs evals and chat

Here's the insight that makes Umwelten different from most agent frameworks: the system that runs evaluations is the same system that runs production chat. Not a similar system. The same one.

One MCP server. One tool set. One prompt template. In eval mode, Umwelten replays a set of prompts against many models and scores the results. In chat mode, it talks to one model interactively. No separate mock APIs. No test doubles. If the chat agent can do it, the eval tests it. If the eval reveals a problem, you've found a production bug.

| Mode | Models | Prompts | Tools | Output |
|------|--------|---------|-------|--------|
| **Eval** | Many (e.g., 39) | Fixed set, replayed | Real MCP servers | Scored results, comparison table |
| **Chat** | One (chosen) | Interactive, user-driven | Same MCP servers | Conversation, actions |

This is the L4 → L5 transition. At L4, your system works. At L5, your system knows *how well* it works — because you're continuously evaluating it against alternatives. The eval infrastructure isn't a separate project. It's the same infrastructure, used differently.

> "The best test environment is production. The best test harness is the tool your users actually use. Umwelten makes these the same thing."
