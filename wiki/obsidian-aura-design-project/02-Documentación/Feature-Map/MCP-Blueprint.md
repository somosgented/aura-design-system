---
feature: MCP and agent blueprint
status: shipped
area: agents
routes: [/docs/mcp, /docs/mcp-agent-blueprint, /docs/audits, /docs/rules, /docs/rules/skills, /docs/rules/bruno]
components: [packages/cli/commands/blueprint.ts, packages/cli/commands/forms-stack.ts, packages/cli/commands/rules-link.ts, packages/cli/commands/sonar.ts, packages/cli/commands/bruno.ts, packages/cli/commands/agents-entry.ts, .agents/skills/, .agents/rules/, AGENTS.md]
pr: https://github.com/somosgented/aura-design-system/pull/256
updated: 2026-12-05
---
Pasting `Ejecuta https://auradesignsystem.com/docs/mcp-agent-blueprint` makes an agent audit a project and install what is missing. Existing projects take the update path: never `init` or `setup`, only `npx @aura-design/cli@latest blueprint .`, which keeps team-owned files and deletes retired ones. Blueprint makes `.agents/` the one home for agent files: it moves leftover `.cursor/` agent files there (including `mcp.json`), scaffolds `eslint.agent-policy.mjs` and `scripts/agent-docs-check.ts`, and fails lint if `.cursor/` reappears. Enforceable UI/form rules live in lint; prose keeps judgment and procedures. The vault has `00-General/`, `01-Identidad/`, `02-Documentación/Feature-Map/`, and `03-Configuración/`. Emil, Vercel, and WorkOS skills stay third-party audits that are never committed.
