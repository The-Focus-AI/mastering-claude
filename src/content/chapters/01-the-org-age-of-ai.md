---
num: "01"
title: "The Org Age of AI"
titleHtml: "The Org Age of <em>AI</em>"
description: "Start here. The map, the framework, and why the middle layers matter."
subtitle: "You don't need to be technical or a CEO. Just someone figuring out what AI changes about work."
level: "L0 → L1"
audience: "Everyone"
depth: 1
order: 1
transition: 1
sections:
  - title: "Ask Claude a real work question"
    type: exercise
    tool: "Claude.ai"
  - title: "The middle layers get skipped"
    type: theory
  - title: "The roadmap: four transitions"
    type: theory
  - title: "Self-assess: where is your team?"
    type: exercise
  - title: "The Claude ecosystem"
    type: theory
  - title: "Write down your legibility gap"
    type: exercise
---

<div class="section-num">01 — Your First Conversation</div>

## Start with a real question

Before we talk about frameworks or maturity models, do something. Right now. Open claude.ai — or whatever AI tool you have handy — and ask it a real question from your actual work. Not "write me a poem" or "explain quantum computing." A real question that came up this week.

Here is the kind of question I mean.

Sarah runs Cornwall Market, a grocery store and bakery in a mid-sized town. Two locations, about fifteen suppliers — produce from Chen's Produce, broad-line goods from a regional distributor, specialty items from half a dozen small vendors, bakery supplies from two different companies, plus beverages. She opened Claude and typed:

> "How should I split a $4,800 contractor payment between renovation and maintenance in QuickBooks?"

Claude gave a solid answer. It explained the difference between capitalizable improvements and deductible repairs. It suggested a reasonable 60/40 split based on the nature of the work. It walked through how to create journal entries in QuickBooks, which accounts to debit and credit, how to handle the depreciation schedule for the capitalized portion. Genuinely useful general accounting knowledge.

But Claude got three things wrong. Or rather, it got three things *not even wrong* — it simply had no way to know them:

1. Cornwall Market uses a custom chart of accounts where contractor payments route through a specific sub-account (6250 — Building Improvements) that their accountant set up for tax reasons.
2. Any contractor payment over $2,500 gets flagged for year-end 1099 reporting, and this particular contractor has already hit the $600 threshold this year.
3. The renovation work was split across both store locations, and Sarah tracks capital improvements by location for insurance purposes.

None of this is exotic. It is the kind of thing any bookkeeper who has worked at Cornwall Market for six months would just know. But Claude does not work at Cornwall Market. Claude has never seen their QuickBooks file, never talked to their accountant, never processed a contractor invoice for them.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Open claude.ai right now. Ask a real work question — something you dealt with this week. Accounting, operations, customer communication, whatever. Notice what Claude gets right (it will probably impress you with general knowledge) and what it gets wrong (it will miss things specific to YOUR context). Write down the things it missed. You will need that list later.</p>
</div>

The things Claude missed are not failures of the model. They are not things a better prompt would fix. They are things that live inside your organization — in your particular chart of accounts, your vendor relationships, your internal rules, the accumulated decisions that make your business yours and not a generic textbook example.

That gap between general knowledge and organizational knowledge is what this entire book is about.

<div class="section-num">02 — The Gap</div>

## The middle layers get skipped

A product leader watches an agent demo. Autonomous coding. Multi-step research. A system that deploys its own work, monitors the results, and adjusts. She looks at it and then looks inward: her team's processes run on habit, knowledge lives in three people's heads, and the last time someone tried to document a workflow it was a Google Doc that nobody updated.

This is the gap you just felt in that exercise. Not a technology gap — an organizational one. Most companies want to skip from scattered ChatGPT use directly to autonomous agents. The middle layers get skipped. But the middle layers are where all the value lives.

You cannot delegate to a system that does not understand your work. You cannot trust a system that cannot show you where its answers came from. You cannot let a system act autonomously if nobody has defined the boundaries. And you cannot close the feedback loop if there is no infrastructure to capture what worked and what did not.

These are organizational problems, not AI problems. The technology is ready. The organizations are not.

We spent six weeks at a bookkeeping firm before writing a single line of agent code. Six weeks just documenting business logic that had never been written down. The bookkeepers absorbed ambiguity that no system could replicate without explicit rules — which customer uses which chart of accounts, which exceptions get escalated, which transactions get categorized differently in Q4. They had been doing this by feel for years. It worked because humans are remarkably good at absorbing context without formalizing it. But you cannot hand that to a machine.

At a construction company, a single developer made 224 commits over three months encoding cost codes that lived entirely in one person's head. If that person left, the company would have lost the mapping between their accounting system and reality. Two hundred and twenty-four commits. Not building an AI system — just writing down what one human already knew.

Sarah at Cornwall Market has her own version of this. The categorization rules for fifteen suppliers live in her head. When an invoice comes in from Chen's Produce, she knows without thinking that everything goes to account 5100. When one comes from the regional distributor, she mentally splits items across four different cost-of-goods sub-accounts based on department. When there is an oddly large charge from a supplier, she knows which ones round up (Chen's always does, it is fine) and which ones warrant a phone call. None of this is written down anywhere. If Sarah got sick for a month, her staff would muddle through, making mistakes she would spend weeks cleaning up.

That is the gap. And it is universal. Every organization has it.

<div class="section-num">03 — Four Transitions</div>

## The roadmap

This book is built around four transitions. Each one is load-bearing. Each one builds on the one before. And each one changes what you physically do with AI tools.

**Transition 1: Making the organization legible.** Can the company describe its own work to a machine? This is where Cornwall Market starts. Sarah will walk through her store, dictating categorization rules into her phone. She will turn tribal knowledge into structured documents called skills. The output is not a demo — it is a spreadsheet of vendor mappings and a document that explains what account codes mean and why.

**Transition 2: Trusting your own data.** Can people act on what the system tells them? Sarah will connect Cornwall Market's actual data — invoices, QuickBooks records, supplier lists — to Claude through MCP, the Model Context Protocol. She will test the system against real invoices and discover that it catches errors she was missing. In a parallel deployment at Fountain Creek (a multi-location food service company), this same pattern hit 94.5% accuracy — and the machine caught human errors the humans had missed. Trust inverted.

**Transition 3: The system starts acting.** Does the system surface insights before being asked? Cornwall Market's invoice processing moves from manual to semi-automated. Instead of Sarah opening each PDF, reading line items, and typing data into accounting software — 10 to 15 minutes per invoice, errors common — the system processes incoming invoices, flags exceptions, and presents categorized results for review. Delegation tools like Dispatch and scheduled tasks make this always-on.

**Transition 4: The system changes how the org works.** Does the system learn from its own operation? When Sarah corrects a categorization, that correction feeds back into the system's knowledge. When a new supplier appears, the system proposes an account mapping based on patterns it has learned. The organization and the system co-evolve.

Here is the concrete map of what you will build, chapter by chapter:

| Chapter | Transition | What You Build | Cornwall Market Arc |
|---------|-----------|----------------|-------------------|
| **01** | Orientation | Your legibility gap list | Sarah discovers what Claude doesn't know |
| **02** | T1: Legibility | Your first SKILL.md | Sarah dictates vendor rules, creates a categorization skill |
| **03** | T2: Trust | MCP connections to your data | Cornwall Market's QuickBooks and invoice data become accessible |
| **04** | T3: Delegation | Dispatch and agent workflows | Invoice processing moves from manual to agent-assisted |
| **05** | T3: Always-on | Scheduled tasks and channels | Daily invoice processing runs automatically |
| **06** | T3: Last mile | Computer Use for systems without APIs | Handling the vendor portal that only has a web interface |
| **07** | T4: Production | Agents with eval and feedback | The system learns from Sarah's corrections |
| **08** | T4: Compound | The full system | All pieces working together, continuously improving |

The transitions are sequential. You cannot skip them. But you can start from wherever you are.

There is a second thread running through these chapters that is just as important as the transitions: **the distillation pipeline**. Every conversation you have with Claude is a potential source of organizational knowledge. The book follows a progression from the most informal capture to the most formal:

| Form | What It Is | Chapter |
|------|-----------|---------|
| **Conversation** | You talk to Claude, explain how things work | Ch 01 |
| **CLAUDE.md** | Notes from conversations saved as persistent instructions | Ch 02 |
| **SKILL.md** | Structured knowledge with rules, tables, exceptions | Ch 02 |
| **MCP server** | Knowledge exposed as tools any surface can call | Ch 05 |
| **Habitat** | Self-modifying agent that updates its own skills from corrections | Ch 07 |

Each step increases the formality, the shareability, and the automation. A conversation helps one person in one session. A CLAUDE.md helps every session in one project. A SKILL.md helps every project that installs it. An MCP server makes the knowledge available across every Claude surface. A habitat closes the loop — corrections flow back in and the system improves itself.

The key insight: **don't just ask Claude to do things. Ask it to document how it did them so it can do them again.** Every discovery gets documented back into the system. That is how a conversation becomes an agent.

<div class="section-num">04 — Where You Are Now</div>

## The maturity framework

Before you move forward, figure out where you stand. The maturity levels below describe how an organization relates to AI systems — not how many AI tools it has purchased, but how deeply AI is woven into how work actually gets done.

| Level | Name | What It Looks Like |
|-------|------|-------------------|
| **L0** | Tribal | Processes run on tacit knowledge and habit. Rules live in people's heads. A new hire learns by shadowing for weeks. |
| **L1** | Experimenting | Individuals use AI tools — ChatGPT, Claude, Copilot — but nothing is shared. Each person's setup is their own. |
| **L2** | Legible | The organization can describe its own work to a machine. Tribal knowledge is captured in shareable skills and documents. |
| **L3** | Knowledgeable | Proprietary data is connected and verifiable. The system can reference your actual records, not just general knowledge. |
| **L4** | Adaptive | The system surfaces insights before being asked. Delegation tools let it act within defined boundaries. |
| **L5** | Self-Improving | The system learns from every interaction. Corrections feed back. The organization and the system co-evolve. |

Cornwall Market is solidly L0. The categorization rules live in Sarah's head. Supplier relationships are personal — she knows that Chen's Produce always rounds up on invoices by a dollar or two, and it is fine because they have worked together for twelve years. Exception handling is oral tradition: "If the broad-line distributor ships a substitution, call them before you pay the invoice." "If a bakery supplies order is over $800, double-check because they sometimes double-ship flour." None of this is written down. None of it is shareable. If Sarah wins the lottery tomorrow, Cornwall Market has a real problem.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>For each level below, answer honestly about your own team or organization:</p>
  <p><strong>L0 check:</strong> If your most experienced person quit today, how much knowledge would walk out the door? Could someone reconstruct how things work from your existing documentation?</p>
  <p><strong>L1 check:</strong> Does anyone on your team use AI tools for work? Is their setup shareable, or would someone else have to start from scratch?</p>
  <p><strong>L2 check:</strong> Could you hand a new hire a document that explains how your work actually gets done — not the org chart version, but the real version with exceptions and edge cases?</p>
  <p><strong>L3 check:</strong> If you asked an AI system a question about your business, could it look at your actual data to answer? Or would it give you generic advice?</p>
  <p><strong>L4 check:</strong> Does any system in your organization proactively surface things you should know about? Or does everything require someone to go looking?</p>
  <p>Most teams are at L0 or L1. That is not a judgment — it is just where the world is right now. Getting to L2 is the hardest step because it requires changing how you think about documentation and knowledge. Everything after that is incremental.</p>
</div>

<div class="section-num">05 — The Claude Ecosystem</div>

## Three surfaces, one connective tissue

This book uses Claude's ecosystem as the worked example. Not because it is the only option, but because it is the most complete ecosystem available right now — and because demonstrating each transition requires real tools that actually work together.

Claude's ecosystem has three surfaces. Think of them as three different ways to work with the same underlying intelligence:

| Surface | What It Is | Best For | You Will Use It In |
|---------|-----------|----------|-------------------|
| **Claude.ai** | Web and mobile chat interface with artifacts and analysis | Conversation, quick tasks, phone-based capture | Ch 01-02: Capture knowledge, ask questions |
| **Co-work** | Desktop app with sandboxed code execution and browser access | Knowledge work, research, complex documents | Ch 03-06: Connect data, build workflows |
| **Claude Code** | Terminal-native agent with full filesystem, shell, and tool access | Development, deployment, production automation | Ch 07-08: Build and run production systems |

The surfaces are a progression. You start with Claude.ai for conversations and capture. You move to Co-work when you need to connect data and build workflows. You move to Claude Code when you are ready to build systems that run in production. Each chapter will tell you which surface to use and why.

Connecting all three surfaces is **MCP** — the Model Context Protocol. MCP is a standard that lets any tool, service, or data source expose itself to Claude through a single interface. It is the connective tissue that makes your QuickBooks data available in Claude.ai, your invoice PDFs accessible in Co-work, and your production workflows operational in Claude Code. You will build your first MCP connection in Chapter 03.

<div class="callout">
  <div class="callout-label">The Ecosystem at a Glance</div>
  <p><strong>Skills</strong> (Ch 02) teach Claude how your organization works — markdown files, not code.</p>
  <p><strong>MCP</strong> (Ch 03) connects Claude to your actual data — QuickBooks, invoices, databases.</p>
  <p><strong>Dispatch</strong> (Ch 04) lets you delegate multi-step tasks to Claude agents.</p>
  <p><strong>Channels and Schedules</strong> (Ch 05) make the system always-on — processing invoices daily, monitoring for exceptions.</p>
  <p><strong>Computer Use</strong> (Ch 06) handles the last mile — vendor portals and legacy systems with no API.</p>
  <p><strong>Habitats</strong> (Ch 07-08) give agents persistent memory, eval loops, and the ability to learn from corrections.</p>
</div>

The framework — the four transitions, the maturity levels — applies regardless of which AI vendor you use. The implementation details are specific to Claude because that is where the tools are most mature. If you are using a different ecosystem, translate the concepts. The organizational work is identical.

<div class="section-num">06 — Your Legibility Gap</div>

## Name what is missing

Go back to the exercise from Section 01. You asked Claude a real work question and it got some things wrong — things specific to your organization that no general-purpose model could know. Those wrong answers are your legibility gap.

Write down three of them. Be specific. Not "it didn't understand our business" — that is too vague to act on. What exactly did it not know?

Sarah's legibility gap list for Cornwall Market looks like this:

1. **Custom chart of accounts mapping.** Cornwall Market uses sub-accounts that their accountant set up specifically for their business. Account 5100 is Cost of Goods — Produce. Account 5120 is Cost of Goods — Bakery Ingredients. Account 5200 is Cost of Goods — Beverages. Claude knows what a chart of accounts is. Claude does not know *this* chart of accounts.

2. **Q4 flagging rules.** Starting in October, any contractor payment needs to be cross-referenced against year-to-date totals for 1099 reporting. Sarah does this mentally — she just knows which contractors are approaching the threshold. Claude has no idea what Cornwall Market has paid any contractor this year.

3. **Supplier name ambiguities.** "Chen's" could be Chen's Produce (account 5100) or Chen's Bakery Supplies (account 5120). Sarah knows which is which from context — the invoice format, the items listed, the delivery day. A new hire would not. Claude definitely would not.

These three items share a pattern. They are not secret. They are not complex. They are just *undocumented*. A new hire at Cornwall Market would learn them eventually through experience, asking questions, and making mistakes that Sarah would catch. That learning process takes weeks or months. And it is exactly the same learning process that an AI system needs to go through — except that an AI system cannot learn by osmosis. It needs the knowledge to be explicit.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Write down three things Claude got wrong (or could not possibly know) when you asked it your work question in Section 01. For each one, ask yourself: would a new hire know this on day one? If not, how would they learn it? The answer to "how would they learn it" is exactly the knowledge you need to capture.</p>
  <p>Keep this list. You will use it in Chapter 02 to write your first skill.</p>
</div>

Here is what you have done in this chapter: you have felt the gap between general AI capability and your organization's specific needs. You have located yourself on the maturity framework. You have a map of the four transitions you will walk through. And you have a concrete list of knowledge gaps to work with.

That list is the starting point for everything that follows. In Chapter 02, you will take one item from that list and turn it into a skill — a structured document that teaches Claude something about how your organization actually works. No code required. Just clarity about what you know that the machine does not.
