---
name: project-goals
description: >-
  Aura Design System product goals for 2027, priorities, verification bars, and
  subsystem metrics. Use to prioritize work or decide whether a change makes Aura
  a better installable product.
---

# Aura Design System goals

Aura Design System (this repo + the Pro registry, at `auradesignsystem.com`) is the first product launching to market in 2027. Success means a person or a coding agent can install, understand, and update it without help from the maintainers.

## Priority

1. **Stable contract (Q1 2027):** freeze tokens and presets and fix compatibility regressions.
2. **Installable product (Q1–Q2 2027):** versioned registry, 5-minute installation (`/docs/quick-start`), copyable examples, interactive presets, and a public changelog per release.
3. **Real-world compatibility:** validate with e2e tests in the reference consumer apps before expanding the catalog.
4. **External adoption (Q2–Q3 2027):** commercial Free/Pro boundary, onboarding, licensing, and live demos.

Work that does not serve the current phase waits. Pull work forward only to fix a security issue, an accessibility issue, or a regression.

## Verification bars

- `.verify-gate/<run-id>/verdict.json`: baseline in PR #273, 7/7 e2e tests passed in `apps/www`, 0 failed, 0 skipped, 0 flaky. Keep failed, skipped, and flaky tests at 0.
- The gate only builds `apps/www` and runs `apps/www/e2e` (home, public MCP, PWA). It does not cover stories, `design-md`, the CLI, or consumer installation; a `PASS` does not verify those subsystems.
- New behavior tests are local e2e tests.
- Before a release, review the docs site, stories, and design-md gallery on desktop and in Safari on iOS.

## Subsystems

| Subsystem | Goal | Bar and baseline |
| --- | --- | --- |
| `apps/www` | People and coding agents find, copy, and install Aura from a single source. | Installation time following `/docs/quick-start`, target 5 minutes: **[TO MEASURE]**, time `pnpm dlx @aura-design/cli@latest init` in an empty Next.js project until an installed component renders. |
| Stories (Ladle, `packages/registry/src/`) | Every relevant prop, variant, and state can be viewed and tested with the keyboard. | 144 `*.stories.tsx` files (`git ls-files 'packages/registry/src/*.stories.tsx'`). Percentage of public components with a story: **[TO MEASURE]**, cross-check `apps/www/public/r/registry.json` against those files. |
| `packages/design-md` | Each flavor expresses its identity on Aura's structure, in light and dark modes. | 34 flavors in `packages/design-md/designs/order.json`. Build time: **[TO MEASURE]**, `time pnpm --filter @aura/design-md build`; review light mode, dark mode, 360 px width, and reduced motion. |
| `packages/registry`, `packages/system`, `packages/styled-system` | Additive, versioned contract for Free and Pro. | 187 items in `apps/www/public/r/registry.json`. Breaking changes per release: **[TO MEASURE]**, compare items and tokens between the previous and new release with `git diff`. |
| `packages/cli` | Install and update while preserving consumer customizations. | Observed version 1.5.0. Installation success and failure rate: **[TO MEASURE]**, installation e2e tests in the first-party consumer apps. |

## Performance and adoption

- `www` build and e2e: **[TO MEASURE]**, `build.durationMs` and `e2e.durationMs` in `.verify-gate/<run-id>/verdict.json`; threshold **[TO MEASURE]** after recording that baseline.
- LCP of `/` and `/docs`: **[TO MEASURE]**, Lighthouse (`pnpm dlx lighthouse https://auradesignsystem.com --only-categories=performance`) on mobile and desktop; threshold **[TO MEASURE]**.
- `www` bundle size: **[TO MEASURE]**, `pnpm --filter @aura-design/www build && du -sh apps/www/.next/static`; threshold **[TO MEASURE]**.
- Adoption and compatibility: **[TO MEASURE]**, number of first-party consumer apps with passing e2e tests on the current registry (target: the 3 reference consumer apps), and monthly downloads of `@aura-design/cli` from `https://api.npmjs.org/downloads/point/last-month/@aura-design/cli`.

Do not replace a **[TO MEASURE]** value with an estimate. The project maintainer sets new numeric thresholds after reviewing the baseline.
