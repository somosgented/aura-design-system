---
feature: Verify Gate
status: shipped
area: agents
routes: []
components: [scripts/verify-gate.sh, scripts/verify-gate-parse.ts, package.json, .agents/skills/aura-verification/SKILL.md, apps/www/e2e/pwa.spec.ts, apps/www/public/sw.js]
pr: https://github.com/somosgented/aura-design-system/pull/273
updated: 2026-12-31
---
Fail-closed local build+e2e gate for Cloud Agents (`pnpm verify:gate`). Pins HEAD, enforces clean tree and base ancestry, blocks focused/skipped/filtered Playwright runs and unauthorized sensitive-path edits, builds `@aura-design/www`, runs the existing Playwright suite, and seals `.verify-gate/<run-id>/verdict.json` with SHA256SUMS before handoff to Hume QA.
