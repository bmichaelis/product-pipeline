#!/usr/bin/env node
/**
 * Orchestrator — entry point for the product pipeline.
 *
 * Recommended usage:
 *   1. Run `claude` and have a planning conversation to produce pipeline/brief.md
 *   2. Run `node pipeline/orchestrator.js` — reads brief.md automatically
 *
 * Quick start (skips planning session):
 *   node pipeline/orchestrator.js "your product idea"
 *
 * This script:
 * 1. Loads the brief from pipeline/brief.md (or falls back to the CLI argument)
 * 2. Classifies the product type and decomposes into agent tasks
 * 3. Writes the plan to pipeline/state.json
 * 4. Invokes specialist subagents in the right order
 */

import { query } from "@anthropic-ai/claude-agent-sdk";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STATE_PATH = path.join(ROOT, "pipeline", "state.json");
const BRIEF_PATH = path.join(ROOT, "pipeline", "brief.md");

// ── Helpers ──────────────────────────────────────────────────────────────────

async function readState() {
  const raw = await fs.readFile(STATE_PATH, "utf8");
  return JSON.parse(raw);
}

async function writeState(state) {
  await fs.writeFile(STATE_PATH, JSON.stringify(state, null, 2));
}

async function loadBrief() {
  // Prefer the markdown brief written during a Claude Code planning session
  try {
    const brief = await fs.readFile(BRIEF_PATH, "utf8");
    console.log("📋 Loaded brief from pipeline/brief.md");
    return brief.trim();
  } catch {
    // Fall back to CLI argument
    const idea = process.argv[2];
    if (!idea) {
      console.error(
        "No brief found. Either:\n" +
        "  1. Run `claude` and ask it to write your product brief to pipeline/brief.md\n" +
        "  2. Pass your idea directly: node pipeline/orchestrator.js \"your idea\""
      );
      process.exit(1);
    }
    console.log("📋 Using idea from command-line argument");
    return idea;
  }
}

async function runAgent(role, prompt, { budget = 3.0, extraTools = [] } = {}) {
  console.log(`\n▶ Running ${role} agent…`);
  const messages = [];

  const stream = query({
    prompt,
    options: {
      allowedTools: ["Read", "Write", "Edit", "Bash", "Task", ...extraTools],
      maxBudgetUsd: budget,
      systemPrompt: `
You are the ${role} specialist in a digital product pipeline.
ALWAYS start by reading CLAUDE.md and pipeline/state.json to understand the project context.
Update pipeline/state.json with your progress before finishing.
Write your outputs to pipeline/outputs/${role.toLowerCase()}/.
End your work with a brief self-check confirming quality and completeness.
`.trim(),
    },
  });

  for await (const message of stream) {
    messages.push(message);
    if (message.type === "assistant" && process.env.VERBOSE) {
      process.stdout.write(".");
    }
  }

  console.log(`✓ ${role} agent complete`);
  return messages;
}

// ── Classification ────────────────────────────────────────────────────────────

async function classifyIdea(brief) {
  const classifyPrompt = `
You are classifying a digital product idea into a structured plan.

Product brief: "${brief}"

Respond with a JSON object (no markdown fences) with these keys:
- product_type: one of [website, landing_page, ebook, saas_app, marketing_strategy, course, newsletter]
- title: a short product title (5 words max)
- summary: 2-sentence description
- target_audience: who this is for
- tasks: array of objects, each with { agent, description, priority (1=high), depends_on (array of agent names) }
  Agents available: strategy, content, design, engineering, marketing

Only include agents that are genuinely needed for this product type.
For an ebook, you likely don't need engineering. For a SaaS app, you need all five.
`.trim();

  const messages = [];
  const stream = query({
    prompt: classifyPrompt,
    options: {
      allowedTools: [],
      maxBudgetUsd: 0.5,
      systemPrompt: "You are a product classification assistant. Return only valid JSON.",
    },
  });

  for await (const message of stream) {
    messages.push(message);
  }

  // Extract text content from the last assistant message
  const lastAssistant = messages.filter((m) => m.type === "assistant").pop();
  const text = lastAssistant?.content
    ?.filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("") ?? "{}";

  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`\n🚀 Product Pipeline Starting\n`);

  // 1. Load brief (from brief.md or CLI argument)
  const brief = await loadBrief();

  // 2. Classify the brief
  console.log("⟳ Classifying product brief…");
  const plan = await classifyIdea(brief);
  console.log(`  → Type: ${plan.product_type}`);
  console.log(`  → Title: ${plan.title}`);
  console.log(`  → Tasks: ${plan.tasks?.length ?? 0} agents needed`);

  // 3. Update state
  const state = await readState();
  state.product_brief = brief;
  state.product_type = plan.product_type;
  state.product_title = plan.title;
  state.product_summary = plan.summary;
  state.target_audience = plan.target_audience;
  state.status = "in_progress";
  state.orchestrator.last_run = new Date().toISOString();
  state.orchestrator.tasks = plan.tasks ?? [];
  await writeState(state);

  // Update CLAUDE.md with the actual product details
  const claudeMd = await fs.readFile(path.join(ROOT, "CLAUDE.md"), "utf8");
  const updated = claudeMd.replace(
    /## Current product idea[\s\S]*$/,
    `## Current product idea\n${plan.title}: ${plan.summary}\n\n**Type:** ${plan.product_type}\n**Audience:** ${plan.target_audience}\n`
  );
  await fs.writeFile(path.join(ROOT, "CLAUDE.md"), updated);

  // 4. Create output directories
  const tasks = plan.tasks ?? [];
  for (const task of tasks) {
    await fs.mkdir(
      path.join(ROOT, "pipeline", "outputs", task.agent),
      { recursive: true }
    );
  }
  await fs.mkdir(path.join(ROOT, "pipeline", "final"), { recursive: true });

  // 5. Run agents in dependency order
  const completed = new Set();

  async function runNext() {
    const ready = tasks.filter(
      (t) =>
        !completed.has(t.agent) &&
        (t.depends_on ?? []).every((dep) => completed.has(dep))
    );

    if (ready.length === 0) return;

    // Run independent tasks in parallel
    await Promise.all(
      ready.map(async (task) => {
        await runAgent(
          task.agent,
          `Your task: ${task.description}\n\nProduct: ${plan.title}\nAudience: ${plan.target_audience}`,
          { budget: 4.0 }
        );
        completed.add(task.agent);
      })
    );

    await runNext(); // recurse for next dependency tier
  }

  await runNext();

  // 6. QA pass
  await runAgent(
    "QA",
    `Review all specialist outputs in pipeline/outputs/ against the product brief.
Check for: completeness, consistency, quality, and readiness for production.
Write a QA report to pipeline/outputs/qa/report.md.
If issues are found, update pipeline/state.json qa.issues with specifics.
If all passes, set pipeline/state.json qa.status to "passed" and status to "ready_for_deploy".`,
    { budget: 3.0 }
  );

  // 7. Final status
  const finalState = await readState();
  console.log(`\n✅ Pipeline complete`);
  console.log(`   Status: ${finalState.status}`);
  console.log(`   QA: ${finalState.qa.status}`);
  console.log(`   Outputs in: pipeline/outputs/`);

  if (finalState.qa.issues?.length > 0) {
    console.log(`\n⚠️  QA issues to resolve:`);
    finalState.qa.issues.forEach((i) => console.log(`   - ${i}`));
  }
}

main().catch((err) => {
  console.error("Pipeline error:", err);
  process.exit(1);
});
