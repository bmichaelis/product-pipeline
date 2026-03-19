# Digital Product Pipeline

An AI agent pipeline powered by the Claude Agent SDK. Give it a product idea —
it returns a production-ready website, landing page, ebook, or marketing strategy.

## How it works

```
Claude Code planning session → pipeline/brief.md → Orchestrator → [Strategy + Content + Design + Engineering + Marketing] → QA → Deploy
```

The recommended workflow is a two-step process:

1. **Plan** — open Claude Code (`claude`) and have a conversation to shape your idea.
   Ask Claude to write the result to `pipeline/brief.md`. This is a durable, editable
   artifact you can review before committing to a full pipeline run.

2. **Run** — execute `node pipeline/orchestrator.js`. It reads `pipeline/brief.md`
   automatically and passes it to the specialist agents.

You can skip the planning session by passing your idea directly as a CLI argument —
the orchestrator falls back to that if no `brief.md` exists.

## Quick start

### 1. Prerequisites
- Node.js 20+
- Claude Code installed (`npm install -g @anthropic-ai/claude-code`)
- An Anthropic API key

### 2. Setup
```bash
git clone <your-repo>
cd product-pipeline
npm install
export ANTHROPIC_API_KEY=your_key_here
```

### 3. Plan your product (recommended)
Open Claude Code and describe your idea. Ask it to write the brief to `pipeline/brief.md`:
```bash
claude
# "Help me plan a product pipeline for a Notion template bundle for freelance designers.
#  Write the final brief to pipeline/brief.md."
```

### 4. Run the pipeline
```bash
node pipeline/orchestrator.js
# reads pipeline/brief.md automatically

# — or skip the planning session —
npm run pipeline "A Notion template bundle for freelance designers"
```

### 5. Check status anytime
```bash
npm run status
```

---

## GitHub Actions setup

### Required secrets (Settings → Secrets → Actions)

| Secret | Description |
|--------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token (`Cloudflare Pages — Edit` permission) |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `VERCEL_TOKEN` | Vercel deploy token (optional — Vercel disabled by default) |
| `VERCEL_ORG_ID` | Vercel org ID (optional) |
| `VERCEL_PROJECT_ID` | Vercel project ID (optional) |

### Trigger via GitHub issue
1. Create an issue with the label `product-idea`
2. Put your product idea as the first line of the issue body
3. The pipeline runs automatically

### Trigger manually
Go to Actions → Product Pipeline → Run workflow → enter your idea.

---

## Project structure

```
.
├── CLAUDE.md                    ← Agent briefing (auto-updated by orchestrator)
├── package.json
├── pipeline/
│   ├── orchestrator.js          ← Main entry point
│   ├── brief.md                 ← Product brief (written during Claude Code planning session)
│   ├── state.json               ← Shared agent state
│   └── outputs/
│       ├── strategy/            ← Strategy agent outputs
│       ├── content/             ← Content agent outputs
│       ├── design/              ← Design agent outputs
│       ├── engineering/         ← Engineering agent outputs
│       ├── marketing/           ← Marketing agent outputs
│       ├── qa/                  ← QA report
│       └── final/               ← Final deliverables
├── src/                         ← Generated Next.js app (engineering agent)
├── .claude/
│   └── agents/                  ← Subagent definitions
│       ├── strategy.md
│       ├── content.md
│       ├── design.md
│       ├── engineering.md
│       ├── marketing.md
│       └── qa.md
└── .github/
    └── workflows/
        └── product-pipeline.yml
```

---

## Costs

Budget caps per agent run (configurable in `orchestrator.js`):
- Classification: ~$0.50
- Each specialist: ~$4.00
- QA: ~$3.00
- **Typical full run: $15–25**

Set `maxBudgetUsd` lower in `orchestrator.js` to cap costs, or higher for more thorough output.

---

## Running steps manually in Claude Code

You can run each pipeline step individually by prompting Claude Code directly — no orchestrator needed. Each step reads from the previous step's output folder and writes to its own.

| Step | Input | Output folder | Prompt |
|------|-------|---------------|--------|
| 1. Strategy | `pipeline/brief.md` | `pipeline/outputs/strategy/` | `Run the strategy agent` |
| 2. Content | strategy outputs | `pipeline/outputs/content/` | `Run the content agent` |
| 3. Design | strategy + content | `pipeline/outputs/design/` | `Run the design agent` |
| 4. Engineering | all above | `pipeline/outputs/engineering/` | `Run the engineering agent` |
| 5. Marketing | strategy + content | `pipeline/outputs/marketing/` | `Run the marketing agent` |
| 6. QA | everything | `pipeline/outputs/qa/` | `Run the QA agent` |

Steps 4 (Engineering) and 5 (Marketing) can run in parallel once Design and Content are complete.

---

## Tips for Claude Code sessions

When continuing work in Claude Code:
- It reads `CLAUDE.md` automatically — the full context is there
- Run `npm run status` to see where the pipeline left off
- Use `/agents` in Claude Code to inspect or edit subagent definitions
- Agents write to `pipeline/outputs/<name>/` — check there for their work
