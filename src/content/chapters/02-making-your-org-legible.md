---
num: "02"
title: "Making Your Organization Legible"
titleHtml: "Making Your Organization <em>Legible</em>"
description: "Your first hands-on chapter. Write a skill — no code required."
subtitle: "Skills are markdown files, not code. Anyone can write one today."
level: "L1 → L2"
audience: "Everyone"
depth: 1
order: 2
transition: 1
sections:
  - title: "Dictate knowledge on your phone"
    type: exercise
    tool: "Claude mobile app"
  - title: "Why organizational opacity is hard"
    type: theory
  - title: "From conversation to CLAUDE.md"
    type: theory
  - title: "What is a skill (SKILL.md)"
    type: theory
  - title: "Write your first SKILL.md"
    type: exercise
  - title: "Plugins and credentials"
    type: theory
  - title: "Read it back — does it work?"
    type: exercise
---

<div class="section-num">01 — Capture What You Know</div>

## Dictate it like you are training a new hire

Pull out your phone and download the Claude app — iOS or Android, whichever you use. This is the first new tool in the book. You used Claude in a browser in Chapter 01. Now you are going to use it as a capture device.

Take one item from your legibility gap list. Just one. Open the Claude app and dictate it — out loud, as if you were training a new hire who was standing next to you. Do not type. Talk. The difference matters. When you type, you edit yourself. When you talk, you explain things the way you actually do them, with all the context and caveats that make the knowledge real.

Here is what it sounds like when Sarah does this at Cornwall Market.

She is walking through the store, phone in hand, and she starts talking:

> "When we get an invoice from Chen's Produce, everything goes under 5100 — that's Cost of Goods, Produce. But if it's Chen's Bakery Supplies, that's 5120, Cost of Goods, Bakery Ingredients. People mix these up all the time because both say 'Chen's' on the invoice header. The way you tell them apart is the items — if you see lettuce, tomatoes, anything fresh, it's Chen's Produce. If you see flour, sugar, yeast, that's Bakery Supplies. Also, Chen's Produce invoices come on Tuesdays and Thursdays. Bakery Supplies comes on Monday mornings.
>
> The broad-line distributor — Pacific Foods — is trickier. Their invoices have items from multiple departments. You have to split the invoice. Produce items go to 5100, dairy to 5110, dry goods to 5130, cleaning supplies to 6100 — that's Operations, not Cost of Goods. People always get cleaning supplies wrong and put them under Cost of Goods, which messes up our food cost percentage.
>
> Oh, and if any single line item from Pacific Foods is over $500, flag it. That usually means they shipped a case quantity instead of individual units. Happened three times last quarter."

Then Sarah says: "Format this as a structured document a new hire could follow."

Claude organizes it: vendor-by-vendor rules, account code mappings, exception flags, the works. In ninety seconds of talking, Sarah captured knowledge that would take a new bookkeeper weeks to absorb through trial and error.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Download the Claude app on your phone. Take ONE item from your legibility gap list. Open the app and <strong>dictate</strong> — talk out loud — as if you are training a new hire. Include the details you would normally only share verbally: the exceptions, the "watch out for this" warnings, the shortcuts. When you are done, ask Claude to format it as a structured document. Read it back. Does it capture the actual knowledge?</p>
</div>

This is the first step in the distillation pipeline from Chapter 01. You just went from conversation to structured document. The next step is saving that document somewhere Claude can find it again.

<div class="section-num">02 — Organizational Opacity</div>

## Why this is harder than it sounds

You just attempted to capture one piece of organizational knowledge. You probably noticed something uncomfortable: there was more to it than you expected. You started explaining one rule and realized it had three exceptions. You mentioned a vendor name and realized you needed to clarify which vendor because two of them sound the same. The knowledge is layered and interconnected in ways you do not notice until you try to make it explicit.

This is organizational opacity, and every company has it.

The bookkeeping firm from Chapter 01 — six weeks of documentation before a line of agent code. The bookkeepers did not think their knowledge was complex. "We just categorize transactions," they said. But when we sat with them, the exceptions multiplied. This customer uses a non-standard chart of accounts. That client wants vendor payments split a particular way. In Q4, everything changes because of year-end tax adjustments. Six weeks.

At the construction company, 224 commits from one developer. Not building an AI system — just writing down what one person already knew about cost code mappings. Two hundred and twenty-four commits to capture the contents of one human's head.

Organizational opacity protects turf, too. The person who holds the tribal knowledge is the person who cannot be fired. Making that knowledge explicit can feel threatening. But it is also the only way forward, because you cannot delegate to a system that does not understand your work. And you cannot onboard a new hire efficiently if the knowledge only exists in oral tradition.

Everything you build to make the organization legible to machines also makes it better for humans. The bookkeeping firm's documentation did not just enable an AI system — it meant new hires could onboard in days instead of months. The construction company's cost code mapping did not just feed a model — it became the reference document the whole team used.

<div class="section-num">03 — From Conversation to CLAUDE.md</div>

## The first distillation step

Before we get to skills, there is an intermediate step that matters: CLAUDE.md.

When you work with Claude Code (which you will install in Chapter 04), every project can have a `CLAUDE.md` file at its root. Claude reads this file at the start of every session. It is the project's long-term memory — accumulated instructions, learned behaviors, edge cases discovered over time.

The pattern is simple. You have a conversation with Claude. You figure something out. Then you say: "Add instructions to CLAUDE.md so you can do this again next time." The knowledge moves from a single conversation — which disappears when the session ends — into a persistent file that every future session inherits.

This is the conversation-to-documentation loop. It happens naturally when you work with Claude Code:

1. **Ask Claude to do something once** — "Categorize this invoice from Chen's Produce"
2. **It figures out how** — asks you questions, learns the rules, gets it right
3. **Ask it to make that repeatable** — "Now add these categorization rules to CLAUDE.md so you know them next time"

By the end of a working week, your CLAUDE.md might be 100 lines of accumulated instructions. Every session gets smarter because every session inherits what the previous ones learned.

But CLAUDE.md has a limitation: it lives in one project. It is not shareable. It is not composable. When the knowledge matures — when you have tested it, refined it, and know it works — you formalize it into a skill.

<div class="section-num">04 — What Is a Skill</div>

## Markdown instructions, not code

A skill is a markdown file — a `SKILL.md` — that teaches Claude how to do something specific to your organization. Not code. Not a plugin. A document. Claude reads it at the start of a conversation and gains the capability.

The difference between CLAUDE.md and a SKILL.md is the difference between notes and a manual. CLAUDE.md is informal, project-scoped, and accumulates organically. A skill is structured, portable, and designed to be shared. Think of it as the formalization step: the knowledge has been tested through use, refined through corrections, and is now ready for wider deployment.

Here is the anatomy of a real skill — the Pocket Casts integration we use for our content pipeline:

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

That skill has a code component — it calls TypeScript scripts. But skills do not need code at all. A skill can be pure knowledge. Here is what the Cornwall Market categorization skill looks like — the one Sarah just dictated:

```
# skills/categorization/SKILL.md
---
name: cornwall-market-categorization
version: 1.0.0
user_invokable: true
triggers:
  - "categorize transaction"
  - "categorize invoice"
  - "which account code"
---

## Account Code Reference

| Account | Name | Used For |
|---------|------|----------|
| 5100 | Cost of Goods — Produce | Fresh fruits, vegetables, herbs |
| 5110 | Cost of Goods — Dairy | Milk, cheese, butter, eggs |
| 5120 | Cost of Goods — Bakery Ingredients | Flour, sugar, yeast, baking supplies |
| 5130 | Cost of Goods — Dry Goods | Canned goods, pasta, rice, shelf-stable items |
| 5200 | Cost of Goods — Beverages | All drinks including coffee, juice, water |
| 6100 | Operations — Supplies | Cleaning supplies, packaging, disposables |
| 6250 | Building Improvements | Renovation, capital improvements (by location) |

## Vendor Rules

### Chen's Produce
- Account: 5100
- Invoices arrive Tuesdays and Thursdays
- Always rounds up by $1-2 on totals — this is normal, do not flag
- IMPORTANT: Do not confuse with Chen's Bakery Supplies (account 5120)
- Identifier: invoice items are fresh produce (lettuce, tomatoes, herbs)

### Chen's Bakery Supplies
- Account: 5120
- Invoices arrive Monday mornings
- Identifier: invoice items are baking ingredients (flour, sugar, yeast)

### Pacific Foods (broad-line distributor)
- SPLIT invoices across departments:
  - Produce items → 5100
  - Dairy items → 5110
  - Dry goods → 5130
  - Cleaning supplies → 6100 (NOT Cost of Goods)
- FLAG any single line item over $500 — likely case quantity error

## Exception Rules

- Contractor payments over $2,500: flag for 1099 review
- Q4 (Oct-Dec): cross-reference all contractor payments against
  year-to-date totals for 1099 threshold tracking
- Building improvements: track by store location for insurance
```

No code. Just structured knowledge. Claude reads this and gains the ability to categorize Cornwall Market's transactions correctly — something that previously lived only in Sarah's head.

<div class="section-num">05 — Write Your First Skill</div>

## Turn your captured knowledge into a SKILL.md

Go back to what you dictated in Section 01. You have a structured document. Now turn it into a skill.

The format is straightforward:

1. **Frontmatter** — name, version, triggers (phrases that activate the skill)
2. **Reference tables** — the mappings, codes, categories your work uses
3. **Rules** — the logic, organized by entity (vendor, customer, department)
4. **Exceptions** — the edge cases, the "watch out for this" items

You can ask Claude to help. Paste your structured document and say: "Format this as a SKILL.md for Claude Code. Use the standard frontmatter format with name, version, and triggers."

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Take the structured document from Section 01. Convert it into a <code>SKILL.md</code> file. Use Claude (in app or browser) to help format it — paste your document and ask it to structure it as a skill with frontmatter, reference tables, vendor/entity rules, and exception rules.</p>
  <p>Read the result back. Does it capture what a new hire would need to know? Is anything missing? Add it.</p>
  <p>Save the file. You will use it in Chapter 04 when you install Claude Code.</p>
</div>

<div class="section-num">06 — Plugins and Credentials</div>

## From one person's setup to a team-shareable skill

A single SKILL.md on your laptop is L1 — one person has a working setup. The jump to L2 is making that skill shareable so anyone on the team can use it.

A plugin is the packaging format. It is a directory with a manifest:

```
my-plugin/
  .claude-plugin/
    plugin.json          # manifest: name, version, keywords
  skills/
    my-skill/
      SKILL.md           # skill definition
  scripts/
    my-tool.ts           # backing scripts (if any)
```

No build step, no compilation, no package manager. Drop it in and Claude picks it up.

Credentials need to be handled so the same skill works across machines. The cascading lookup solves this:

<div class="callout">
  <div class="callout-label">Credential Priority</div>
  <p><strong>1. Project-local:</strong> <code>.claude/my-skill.local.json</code> (gitignored, highest priority)</p>
  <p><strong>2. Global config:</strong> <code>~/.config/my-skill/credentials.json</code></p>
  <p><strong>3. 1Password:</strong> Look up item by name, extract fields automatically</p>
</div>

This means you never hardcode secrets, and the same skill works across machines and teams. At L1, one person has a working setup on their laptop. At L2, the skill is shareable — anyone on the team can install it and their own credentials cascade in without touching the skill code.

<div class="section-num">07 — What You Built</div>

## Read it back

You have a SKILL.md. Read it one more time.

Could a new hire follow it? Could they categorize a transaction correctly using only what is in this document — without calling you to ask?

Could Claude follow it? If you gave this document to an AI system along with an invoice, would the system know what to do?

If the answer to either question is no, the document is not done yet. Add what is missing.

Sarah read her Cornwall Market skill back and immediately spotted three gaps:

1. Chen's Produce sometimes sends invoices under the name "CP Farms" — same vendor, different name on the paperwork. A new hire would not know that.
2. The bakery suppliers sometimes include delivery surcharges that go under 6100 (Operations), not the ingredient account — she forgot to mention that.
3. When Pacific Foods does a substitution (ships a different brand than ordered), you call them before paying the invoice. That rule existed nowhere except in Sarah's head.

She added all three. The skill got better. It will keep getting better — every time someone encounters a case the skill does not cover, they add it. This is the beginning of the feedback loop that becomes central in Chapter 07.

<div class="exercise">
  <div class="callout-label">Try This</div>
  <p>Read your SKILL.md one final time. Ask yourself two questions:</p>
  <p><strong>1.</strong> Could a new hire follow this document on day one and get it right?</p>
  <p><strong>2.</strong> Could Claude follow this document and get it right?</p>
  <p>For each "no," add the missing knowledge. Be specific — vendor name variations, exception triggers, the "common mistake" warnings you would give verbally.</p>
  <p>You have just completed the L1 → L2 transition for one piece of your organization's work. The tribal knowledge that lived in your head is now a shareable document that both humans and machines can follow.</p>
</div>

Look at what you have done in terms of the distillation pipeline:

1. **Conversation** (Section 01) — you dictated knowledge to Claude
2. **Structured document** — Claude formatted it
3. **SKILL.md** (Section 05) — you formalized it into a shareable skill

The next steps in the pipeline happen in later chapters. In Chapter 04, the skill becomes operational in Claude Code — Claude uses it automatically. In Chapter 05, you will expose the knowledge as an MCP server so it is available on every surface. In Chapter 07, the agent will update the skill itself when you make corrections — the feedback loop closes.

That is the first transition. Not a technology milestone — an organizational one. The knowledge that lived in one person's head now lives in a document that both humans and machines can follow. Everything else in this book builds on that foundation.
