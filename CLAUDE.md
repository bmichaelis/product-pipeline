# Product Pipeline — Agent Briefing

## What this project is
An AI agent pipeline that takes a digital product idea and produces a production-ready
output (website, landing page, PDF ebook, marketing strategy, SaaS app, etc.).

## Architecture
- **Planning session** — a Claude Code conversation that produces `pipeline/brief.md` before the pipeline runs
- **Orchestrator** — reads the brief, classifies the product type, decomposes into tasks, writes to `pipeline/state.json`
- **Specialist subagents** — strategy, content, design, engineering, marketing
- **QA agent** — validates all outputs, flags gaps, triggers revision loops
- **CI/CD** — GitHub Actions → Vercel or Cloudflare Pages

## How agents share state
All agents read and write `pipeline/state.json`. Never overwrite the whole file —
always merge your section. The orchestrator owns the top-level keys; specialists
own their named section.

## File conventions
- Source code → `src/`
- Agent outputs → `pipeline/outputs/<agent-name>/`
- Final deliverables → `pipeline/final/`
- Subagent definitions → `.claude/agents/`

## Tech stack defaults
- Frontend: Next.js 14 + Tailwind CSS
- Deployment: Cloudflare Pages (default) or Vercel (disabled, enable in workflow)
- Package manager: npm
- Language: TypeScript

## Quality bar
- Every specialist output must include a self-check section at the end
- Engineering agent must run `npm run build` and confirm it passes before marking done
- No agent marks a task complete without updating `pipeline/state.json`

## Starting the pipeline

**Recommended — planning session first:**
1. Open Claude Code: `claude`
2. Describe your product idea and have a conversation to refine it
3. Ask Claude to write the brief to `pipeline/brief.md`
4. Run `node pipeline/orchestrator.js` — it reads `pipeline/brief.md` automatically

**Quick start — skip the planning session:**
```
node pipeline/orchestrator.js "your rough idea"
```
The orchestrator falls back to the CLI argument if no `pipeline/brief.md` exists.

The brief is stored in `pipeline/state.json` under `product_brief` once the pipeline runs.

## Current product idea
undefined: undefined

**Type:** undefined
**Audience:** undefined
