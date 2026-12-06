---
name: verify-aura-ui
description: >-
  After UI edits, run pnpm lint, isolate @shadcn/lint and agent-policy findings on
  touched files, and fix them against Aura tokens and DESIGN.md. Also covers
  first-time @shadcn/lint install when the ESLint fragment is missing.
---

# Verify Aura UI

1. Run `pnpm lint` (`eslint` + `scripts/agent-docs-check.ts`).
2. Fix findings you introduced on touched files:
   * `shadcn/no-restyle` → variants/sizes or layout/width only
   * `shadcn/no-arbitrary-values` → 13px scale (`1` = 13px, `1.5` ≈ 19.5px)
   * `shadcn/no-raw-colors` → `accent-*` / `gray-*` / semantic tokens
   * `aura/no-icon-margin` → drop horizontal margin; use container gap
   * `agent-policy/*` → ajv only, no `uppercase`, no `text-xl`+, icons without size props
3. Re-run `pnpm lint` on the same scope. Pre-existing debt outside your files stays out of scope unless asked.

## First-time install (only if `eslint.aura-shadcn.mjs` missing)

Node ≥ 20.19, ESLint ≥ 9.30 → `pnpm add -D @shadcn/lint` → `pnpm dlx shadcn@latest add @aura/eslint-shadcn-lint` → merge into `eslint.config.mjs`. Keep restyle/arbitrary rules off under `components/ui/**`.

## Done when

* [ ] `pnpm lint` run after the UI edit
* [ ] No new restyle/spacing/policy errors on touched files
