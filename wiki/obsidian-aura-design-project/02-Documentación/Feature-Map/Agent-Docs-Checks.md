---
feature: Agent docs checks
status: shipped
area: agents
routes: [/docs/mcp-agent-blueprint, /docs/lint]
components: [eslint.agent-policy.mjs, scripts/agent-docs-check.ts, packages/cli/commands/blueprint.ts, packages/cli/templates/lint/, packages/cli/templates/scripts/agent-docs-check.ts, .agents/, AGENTS.md, DESIGN.md, apps/www/content/docs/mcp-agent-blueprint.mdx]
pr: https://github.com/somosgented/aura-design-system/pull/TBD
updated: 2026-12-31
---
Agent-facing rules that can be enforced are lint and script checks: ban zod/yup/valibot, Tailwind uppercase, display text utilities, icon size props, TODO/FIXME/HACK, and fail when `.cursor/` reappears. Prose in AGENTS.md, DESIGN.md, and Aura skills keeps judgment and procedures only. Repo-level criteria skills (`design-principles`, `project-goals`, `empirical-research`) stay under `.agents/skills/` for this monorepo and are not registry-synced or blueprint-scaffolded to consumers. Blueprint still scaffolds consumer agent files under `.agents/` only.
