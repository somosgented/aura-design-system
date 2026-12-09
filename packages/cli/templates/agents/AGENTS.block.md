## Agent files

Rules and skills live only under `.agents/`. `.cursor/` must not exist (`pnpm lint` fails if it reappears).

* Apply every `.agents/rules/*.mdc` on every task.
* Load `.agents/skills/<name>/SKILL.md` when the task matches its `description`.
* Write new rules to `.agents/rules/` and skills to `.agents/skills/<name>/`.
* Machine-checkable UI and form policy lives in ESLint (`eslint.aura-shadcn.mjs`, `eslint.agent-policy.mjs`) and `scripts/agent-docs-check.ts`. Prefer adding a check over adding prose.
