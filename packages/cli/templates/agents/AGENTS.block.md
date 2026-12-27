## Agent files

Rules and skills live only under `.agents/`. `.cursor/` must not exist (`pnpm lint` fails if it reappears).

* Apply every `.agents/rules/*.mdc` on every task.
* Load `.agents/skills/<name>/SKILL.md` when the task matches its `description`.
* Query the `aura` MCP (`get_design_rules`, `search_components`, `get_component`, `get_doc`, `list_flavors`, `get_setup_guide`) for live Aura design rules, docs, and component specs before writing UI; install items via `pnpm dlx shadcn@latest add @aura/<name>` (or `@aura-pro/<name>` for SGD suite items).
* Write new rules to `.agents/rules/` and skills to `.agents/skills/<name>/`.
* Machine-checkable UI and form policy lives in ESLint (`eslint.aura-shadcn.mjs`, `eslint.agent-policy.mjs`) and `scripts/agent-docs-check.ts`. Prefer adding a check over adding prose.
