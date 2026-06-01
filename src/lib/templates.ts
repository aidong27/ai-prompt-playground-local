import type { PromptItem, PromptTemplate } from "../types/prompt";

export const builtInTemplates: PromptTemplate[] = [
  {
    id: "codex-project-generation",
    title: "Codex Project Generator",
    category: "Codex project generation",
    description: "Turn a product idea into a scoped local project build plan.",
    useCase: "Codex",
    rating: 5,
    tags: ["codex", "project", "scaffold"],
    content:
      "You are a senior product engineer. Create a complete local project named {{project_name}} using {{tech_stack}}. Prioritize local-first behavior, clean component boundaries, and a polished user workflow. Include setup commands, key files, validation steps, and the final output format: {{output_format}}.",
    notes: "Good for starting new Codex coding sessions.",
  },
  {
    id: "bug-fix-investigation",
    title: "Bug Fix Investigator",
    category: "Bug fix",
    description: "Diagnose a bug before changing code.",
    useCase: "General",
    rating: 5,
    tags: ["debugging", "triage", "risk"],
    content:
      "Act as a careful senior engineer. Investigate this bug in {{project_name}}: {{bug_summary}}. First map likely causes, affected files, and risk level. Then propose the smallest safe fix, implement it, and verify with {{test_command}}. Report assumptions and anything not verified.",
  },
  {
    id: "readme-optimization",
    title: "README Optimizer",
    category: "README optimization",
    description: "Improve a README for clarity and credibility.",
    useCase: "ChatGPT",
    rating: 4,
    tags: ["docs", "readme", "launch"],
    content:
      "Improve the README for {{project_name}}. Keep it concise but serious. Include what it is, why it matters, local setup, privacy or security notes, screenshots placeholder, roadmap, and license. Output in {{output_format}}.",
  },
  {
    id: "learning-summary",
    title: "Learning Summary Coach",
    category: "Learning summary",
    description: "Convert raw notes into a durable study summary.",
    useCase: "Claude",
    rating: 4,
    tags: ["learning", "summary", "notes"],
    content:
      "Turn these raw notes into a structured learning summary about {{topic}}. Separate concepts, examples, mistakes to avoid, and next actions. Use a practical tone for {{audience}} and return {{output_format}}.",
  },
  {
    id: "translation-polish",
    title: "Translation and Polish",
    category: "Translation polishing",
    description: "Translate and polish without changing meaning.",
    useCase: "General",
    rating: 4,
    tags: ["translation", "writing", "polish"],
    content:
      "Translate and polish the following text from {{source_language}} to {{target_language}}. Preserve meaning, reduce awkward phrasing, and keep the tone {{tone}}. Provide the final text plus a short list of notable wording choices.",
  },
  {
    id: "code-review",
    title: "Code Review Lens",
    category: "Code review",
    description: "Review code with bug-first priorities.",
    useCase: "Codex",
    rating: 5,
    tags: ["review", "quality", "tests"],
    content:
      "Review the changes in {{project_name}} as a senior engineer. Prioritize correctness bugs, regressions, data loss, security issues, and missing tests. Include file and line references where possible. Keep summary secondary and mention the exact validation you performed.",
  },
  {
    id: "ui-improvement",
    title: "UI Improvement Pass",
    category: "UI improvement",
    description: "Upgrade a screen beyond generic polish.",
    useCase: "ChatGPT",
    rating: 4,
    tags: ["ui", "frontend", "product"],
    content:
      "Improve the UI for {{screen_name}} in {{project_name}}. Make it feel like {{product_feel}}, not a generic dashboard. Preserve core functionality, improve hierarchy, mobile behavior, empty states, and interaction details. Verify with {{viewport_checks}}.",
  },
  {
    id: "project-planning",
    title: "Project Planning Map",
    category: "Project planning",
    description: "Convert an idea into milestones and tradeoffs.",
    useCase: "General",
    rating: 4,
    tags: ["planning", "roadmap", "product"],
    content:
      "Create a practical project plan for {{project_name}}. The target user is {{target_user}} and the main outcome is {{desired_outcome}}. Include scope, non-goals, milestones, data model, risks, validation plan, and a short roadmap in {{output_format}}.",
  },
];

export function getDemoPrompts(): PromptItem[] {
  const now = new Date();

  return builtInTemplates.map((template, index) => {
    const timestamp = new Date(now.getTime() - index * 60 * 60 * 1000).toISOString();

    return {
      id: `demo-${template.id}`,
      title: template.title,
      content: template.content,
      tags: template.tags,
      useCase: template.useCase,
      rating: template.rating,
      notes: template.notes,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
  });
}

