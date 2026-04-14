---
num: "05"
title: "The Always-On System"
titleHtml: "The <em>Always-On</em> System"
description: "Channels, schedules, and the system that works while you sleep."
subtitle: "Now you're building real automation. Events push in, Claude responds."
level: "L4"
audience: "Integrators"
depth: 3
order: 5
transition: 3
sections:
  - title: "Connect your first MCP server"
    type: exercise
    tool: "MCP settings.json"
  - title: "Skills + MCP = compound capability"
    type: theory
  - title: "Build your own MCP server"
    type: exercise
    tool: "TypeScript MCP SDK"
  - title: "Channels invert the model"
    type: theory
  - title: "Set up your first scheduled task"
    type: exercise
    tool: "/schedule command"
  - title: "The incident response pattern"
    type: theory
  - title: "Recap: the always-on system"
    type: reflection
---

<div class="section-num">01 — Connect Your First MCP Server</div>

## Plug in your data

You have Claude Code (Chapter 04). You have a skill that encodes your organizational knowledge (Chapter 02). Now you connect your actual data.

MCP servers connect to Claude Code through a settings file. Open or create `.claude/settings.json` in your project directory and add the server configuration:

```json
{
  "mcpServers": {
    "quickbooks": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/qb-mcp-server"],
      "env": {
        "QB_ACCESS_TOKEN": "${QB_ACCESS_TOKEN}",
        "QB_REALM_ID": "${QB_REALM_ID}"
      }
    }
  }
}
```

Restart Claude Code. The MCP server starts as a child process. Claude can now call its tools.

Verify it works — ask Claude: "What MCP tools do you have access to?" It will list the available tools from the connected server. Then ask a real question.

Cornwall Market: Sarah adds the QuickBooks MCP server and restarts Claude Code. She asks, "Show me all invoices over 30 days overdue." For the first time, she is querying her accounting system through natural language instead of navigating menus and pulling reports. Claude returns a list — three invoices from Pacific Foods, one from a specialty supplier. She has been meaning to follow up on those.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Add an MCP server to your <code>.claude/settings.json</code>. This could be a database (Neon), a deployment platform (Vercel), a browser (Chrome DevTools), or your accounting system (QuickBooks). The exact server depends on your MCP roadmap from Chapter 03.</p>
  <p>Restart Claude Code. Ask "What MCP tools do you have access to?" to verify the connection. Then ask a real question — something you would normally answer by opening a dashboard or pulling a report.</p>
</div>

<div class="section-num">02 — Skills + MCP = Compound Capability</div>

## The moment it comes together

This is the moment the book has been building toward. You have two things: a skill that knows *how* to do the work (categorization rules, vendor mappings, exception flags from Chapter 02) and an MCP connection that provides *the actual data* (live transactions, real invoices, current account balances from Section 01).

Put them together: "Categorize last week's uncategorized transactions using our rules."

Claude reads your categorization skill. It queries QuickBooks via MCP for last week's transactions. It applies the vendor rules — Chen's Produce items go to 5100, Pacific Foods items get split across departments, cleaning supplies go to 6100 not Cost of Goods. It flags the one Pacific Foods line item over $500 for review. It produces a categorized report.

<div class="callout">
  <div class="callout-label">What Just Happened</div>
  <p><strong>Skill:</strong> "Chen's Produce → account 5100. Pacific Foods → split by department. Flag items over $500."</p>
  <p><strong>MCP:</strong> "Here are 47 transactions from last week, 12 are uncategorized."</p>
  <p><strong>Combined:</strong> "I categorized 11 of 12 transactions. One Pacific Foods line item is $620 — flagged for review. The uncategorized items were: 4 produce (→ 5100), 3 dairy (→ 5110), 2 dry goods (→ 5130), 1 cleaning supplies (→ 6100), 1 flagged."</p>
</div>

This is Skills + MCP. Knowledge plus data. The skill without MCP knows rules but cannot see transactions. MCP without the skill can pull data but does not know your categorization logic. Together, they do what previously required a human with six months of experience at Cornwall Market.

<div class="section-num">03 — Building Your Own MCP Server</div>

## Knowledge becomes an API

This is the next step in the distillation pipeline. Your knowledge started as a conversation (Chapter 01), became CLAUDE.md notes (Chapter 02), was formalized into a SKILL.md (Chapter 02), and now becomes a programmatic tool — an MCP server that any Claude surface can call.

The difference matters. A SKILL.md is a document Claude reads at session start. An MCP server is a live tool Claude calls on demand. The skill says "here are the rules." The MCP server says "ask me about any vendor and I will tell you the rules." One is passive context. The other is an active capability.

Building one is simpler than you might expect.

Here is a minimal working example — a server that exposes a single tool:

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  { name: "cornwall-rules", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [{
    name: "get_vendor_rules",
    description: "Get categorization rules for a specific vendor",
    inputSchema: {
      type: "object",
      properties: {
        vendor: { type: "string", description: "Vendor name" }
      },
      required: ["vendor"]
    }
  }]
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const vendor = req.params.arguments?.vendor as string;
  // In production, this would query a database or read a config file
  const rules: Record<string, string> = {
    "Chen's Produce": "Account 5100. Invoices Tue/Thu. Rounding OK.",
    "Chen's Bakery Supplies": "Account 5120. Invoices Monday AM.",
    "Pacific Foods": "Split by dept: produce→5100, dairy→5110, dry→5130, cleaning→6100. Flag items >$500.",
  };
  const rule = rules[vendor] || "No specific rules found. Use general categorization.";
  return { content: [{ type: "text", text: rule }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
```

Two request handlers: one to advertise your tools (`ListToolsRequestSchema`), one to execute them (`CallToolRequestSchema`). Connect a transport and you have a working MCP server.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Build a minimal MCP server. It can be as simple as the example above — a single tool that returns information specific to your work. Save it, add it to your <code>.claude/settings.json</code> like any other MCP server, restart Claude Code, and verify Claude can call it.</p>
  <p>The value of building your own is that your categorization rules (or whatever domain logic you encoded) become available as an MCP tool — accessible from the terminal, from your phone via Remote Control, through Dispatch, through scheduled tasks. One server, every surface.</p>
</div>

<div class="section-num">04 — Channels Invert the Model</div>

## Events push in, Claude responds

Up to this point, everything has been pull-based. You ask Claude a question, Claude responds. Channels invert this. Events push *into* your Claude session, and Claude responds without you asking.

A Channel is an MCP server that pushes events. It connects to an external source — Telegram, Discord, a webhook endpoint, any HTTP POST — and delivers events into your Claude session. Claude sees the event, understands it, and acts using every tool and MCP server already connected.

<div class="callout">
  <div class="callout-label">The Inversion</div>
  <p><strong>Before Channels:</strong> You check QuickBooks, you check email for invoices, you check the supplier portal. You pull information to Claude.</p>
  <p><strong>After Channels:</strong> A new invoice arrives → webhook fires → Claude receives it → Claude categorizes it using your skill → Claude enters it via MCP. You get a summary on Telegram.</p>
</div>

| Channel Source | What Pushes In | What Claude Can Do |
|---------------|---------------|-------------------|
| **Sentry** | Error alerts with stack traces | Analyze the error, check recent deploys, find the commit, draft a fix |
| **GitHub Actions** | CI failure notifications | Read logs, identify the failing test, check if flaky or real |
| **Webhook endpoint** | Any HTTP POST payload | Parse the payload, take action — Stripe events, form submissions, invoice arrivals |
| **Telegram / Discord** | Messages from you or your team | Respond conversationally, execute commands, report status |

> "The shift is from pulling information to having it pushed to you. Once you set up Channels, you stop checking things. Things come to you."
> — Damien Galarza

Cornwall Market: a webhook receives notification when a new invoice PDF arrives in the shared email. Claude is alerted, downloads the attachment, reads the invoice, applies the categorization skill, and enters the data via QuickBooks MCP. Sarah gets a Telegram message: "New invoice from Chen's Produce, $1,240, categorized to 5100. Approved?"

<div class="section-num">05 — Scheduled Tasks</div>

## Set up your first schedule

Scheduled Tasks let Claude run recurring workflows without any trigger from you. Set one up with the `/schedule` command from within a Claude Code session:

```
/schedule "Every Monday at 8am, pull last week's transactions
from QuickBooks, categorize any uncategorized ones using our
categorization rules, and send a summary to Telegram."
```

There are two modes:

| Mode | Command | Where It Runs | Trade-off |
|------|---------|--------------|-----------|
| **Local** | `/schedule` | On your machine | Full access to MCP servers and filesystem, but only runs when machine is awake |
| **Cloud** | `/schedule --cloud` | Anthropic's infrastructure | Always runs, but no access to local MCP servers or filesystem |

Local schedules are more powerful because they have full access to your environment — MCP servers, filesystem, SSH keys, everything. Cloud schedules trade that access for reliability.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Set up your first scheduled task. Pick something you check every morning — a report, a dashboard, a set of numbers. Use <code>/schedule</code> to automate it.</p>
  <p>Cornwall Market's Monday morning schedule does this:</p>
  <p><strong>1.</strong> Pull last week's transactions from QuickBooks (MCP)</p>
  <p><strong>2.</strong> Categorize any uncategorized ones using the skill</p>
  <p><strong>3.</strong> Calculate food cost percentage vs previous week</p>
  <p><strong>4.</strong> Flag any invoices over 30 days overdue</p>
  <p><strong>5.</strong> Compile everything into a summary</p>
  <p><strong>6.</strong> Send via Telegram</p>
  <p>The team arrives Monday morning to a compiled financial summary. No one opened QuickBooks. No one pulled a report. The system did it while they were sleeping.</p>
</div>

<div class="section-num">06 — The Incident Response Pattern</div>

## From alert to diagnosis, hands-free

The most advanced L4 pattern combines Channels and MCP into an automated incident response pipeline. Here is the full flow:

<div class="callout">
  <div class="callout-label">Incident Response Flow</div>
  <p><strong>1. Alert arrives:</strong> Monitoring system sends a webhook — "QuickBooks sync failed"</p>
  <p><strong>2. Check connection:</strong> Claude tests the QuickBooks MCP connection — is the API responding?</p>
  <p><strong>3. Check recent changes:</strong> Claude reviews recent configuration changes — did someone rotate credentials?</p>
  <p><strong>4. Diagnose:</strong> Claude checks error logs, identifies the issue (expired OAuth token, rate limit, network timeout)</p>
  <p><strong>5. Notify:</strong> Claude sends a diagnostic summary via Telegram: "QuickBooks sync failed. Cause: OAuth token expired 2 hours ago. Action needed: re-authorize in QuickBooks settings."</p>
  <p><strong>6. Optionally remediate:</strong> If the fix is automatable (retry after rate limit, refresh token), Claude handles it and confirms</p>
</div>

Each step uses a different MCP server or tool. The Channel provides the trigger. MCP servers provide the data. Claude provides the reasoning — not following a rigid runbook, but investigating an incident the way an experienced operator would.

> "The first time the incident response pattern caught a real bug at 3am, diagnosed it, and had a PR ready by the time I woke up, I understood what L4 actually means."

<div class="section-num">07 — What You Built</div>

## The system that works while you sleep

Step back. Look at what you have built across the last three chapters:

| Layer | What You Built | Chapter |
|-------|---------------|---------|
| **Knowledge** | SKILL.md — your organizational rules | Ch 02 |
| **Data** | MCP connection — live access to your systems | Ch 05 (this chapter) |
| **Interface** | Claude Code + Remote Control | Ch 04 |
| **Automation** | Scheduled tasks + Channels | Ch 05 (this chapter) |

Knowledge plus data plus automation. Your categorization rules applied to real transactions on a schedule, with exceptions pushed to you via Telegram. That is L4 — the system surfaces insights before being asked and acts within defined boundaries.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>What is ONE thing you check every morning? A dashboard, an inbox, a report, a set of numbers? Write it down. That is your next scheduled task.</p>
  <p>Now think: what event in the outside world should Claude respond to without you asking? A new email, a failed deployment, an invoice arrival, an alert? Write that down too. That is your first channel.</p>
  <p>You are at L4. In the next chapter, you will close the last gap — the systems and applications that have no API, no MCP server, no command line interface. The ones you can only operate by clicking.</p>
</div>
