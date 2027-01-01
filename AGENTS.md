# AGENTS.md — Aura Design System

Short constraints for coding agents in this monorepo. Full Lauren Tan / pstack workflow stays in Cursor desktop (`/setup-pstack`, `/poteto-mode`) — not vendored here.

## What this repo is

Aura is a **design system monorepo**: tokens, UI components, Ladle stories, docs site, CLI, and agent-facing design specs. Consumers install via shadcn-style registry (`@aura/*`), not by importing this repo as an app.

| Area | Path |
| --- | --- |
| Components + registry source | `packages/registry/registry/default/components/` |
| Ladle stories | `packages/registry/src/*.stories.tsx` |
| Component metadata / docs generation | `packages/registry/metadata/`, `packages/registry/scripts/` |
| Tokens / CSS foundation | `packages/system/`, `packages/styled-system/`, root `DESIGN.md` |
| Design-md package | `packages/design-md/` |
| CLI | `packages/cli/` |
| Docs / marketing site | `apps/www/` |
| Agent rules & project skills | `.agents/skills/` and `.agents/rules/` only — `.cursor/` must not exist |
| Feature map (only docs; update on PR) | `wiki/obsidian-aura-design-project/02-Documentación/Feature-Map/` |

`apps/www/AGENTS.md` is Next.js / site lint guidance only. Prefer **this** file for repo-wide agent policy.

## Machine policy

Enforceable UI and form rules live in ESLint (`eslint.aura-shadcn.mjs`, `eslint.agent-policy.mjs`) and `scripts/agent-docs-check.ts`. Prefer adding a check over adding prose. Narrative judgment stays in `DESIGN.md` and `.agents/skills/aura/`.

## Preferred workflow

1. Explore existing exports, stories, and call sites before editing. Do not invent APIs that contradict registry components.
2. For new or changed public surfaces, decide props/variants/composition before rewriting files.
3. One component or token concern per change set when possible.
4. Verify in-repo (stories, typecheck, lint, registry/docs scripts). Skill `aura-verification`. Do not invent Famity / Labelo product E2E here.

## Gardener constraints (hard)

- **Public APIs** — Prefer additive props/variants. Document breaking changes in the PR.
- **Tokens** — Consume theme tokens; lint catches raw colors and off-grid spacing. Follow `DESIGN.md` for judgment.
- **Stories** — Keep Ladle stories and metadata/docs in sync with component API changes.
- **Accessibility** — Interactive components need keyboard, focus, and basic a11y.
- **Scope** — No drive-by refactors or unrelated package bumps.
- **No product apps** — No Famity Care, Labelo, or other product-app code here.
- **No code comments** — Fix root causes; express intent with names, types, tests, lints. See `.agents/rules/no-comments.mdc`.

## Agent files

Rules and skills live only under `.agents/`. `.cursor/` must not exist (`pnpm lint` fails if it reappears).

- Always-on process: `.agents/rules/` (`feature-map`, `no-comments`, `design-md`, `agents-md`).
- Design guardrails: `.agents/skills/aura/` (Aura Keep wins over shadcn skill).
- Monorepo skills: `aura-constraints`, `aura-verification`.
- Repo-level engineering/product criteria (not registry-synced): `design-principles`, `project-goals`, `empirical-research`.
- Consumer skills (registry-synced): `aura`, `aura-forms`, `verify-aura-ui`, `update-feature-map`, `port-component-to-aura`, `generate-brand-images`, `generate-design-md`.
- Upstream (blueprint / `skills add`, not registry): shadcn, gdp-ts. Do not vendor them into `sync-skills.ts`.

## Out of scope

- Vendoring pstack / poteto, or gdp-ts into the registry.
- Famity / Labelo product paths.
- Product runtime features unrelated to the design system, docs, or agent guidance.
