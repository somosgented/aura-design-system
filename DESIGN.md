# Design System: Aura

Aura is a **registry-first** design system in **shadcn mode** (copy source, own it, pull updates via CLI), on **React**, **Radix**, **Tailwind CSS v4**, and a **13px spacing grid**.

**Product principles:** accessibility, consistency, reusable components, shareable tooling, user control, forgiveness, and a perceived sense of stability.

This is the **only** narrative design spec in this monorepo. Token values, scales, radii, and component CSS live in theme CSS (`packages/registry/styles/globals.css`, `main.css`, and consumer `globals.css`). Spacing math and restyle contracts are enforced by `@shadcn/lint` / `eslint.aura-shadcn.mjs`. Form validation is ajv (`validateFormData`); zod/yup/valibot are lint errors. Sentence case only — Tailwind `uppercase` and display `text-xl`+ on primary type are lint errors.

---

## 1. Atmosphere

Modern, accessible product UI: clear hierarchy, fluid typography, 12-step accent + gray palette. Surfaces lean on gray 1–2; brand actions on accent 9; borders/focus on 6–8.

**Editorial layer:** intentional asymmetry, generous space, tonal depth over “boxes on a grid.” Marketing may emphasize relationships by light and spacing; **app chrome and controls** still keep accessible focus and control borders.

**Ownership:** install with `pnpm dlx @aura-design/cli@latest init`; registry items are `@aura/<name>` via `components.json`.

---

## 2. Color roles (judgment)

| Steps | Role |
|------|------|
| 1–2 | Canvas / cards |
| 3–5 | Interactive fills |
| 6–8 | Borders and focus |
| 9–10 | Solid brand / hover |
| 11–12 | Muted / primary text |

Prefer semantic tokens. Status uses paired `--info` / `--success` / `--warning` / `--danger` (+ contrast). Never hard-code hex in production components — consume tokens. Steps 11–12 keep APCA contrast on step 2. Dark mode preserves the same step meanings.

---

## 3. Typography (judgment)

Primary copy uses the fluid clamp scale via `h1`–`h6` / `.h1`–`.h6` / `p` / `.p`. Do not use `text-xl`+ for primary hierarchy (`agent-policy/no-display-text-utility`). `text-sm` / `text-xs` are utility/meta only — never on editable controls (17px floor). Sentence case only — no Tailwind `uppercase` (`agent-policy/no-uppercase-class`). Font stacks live in theme CSS.

---

## 4. Components & surfaces (judgment)

Compose Aura variants/sizes; `className` is for layout/width (`shadcn/no-restyle`). Form controls own padding. Marketing sections prefer tonal shifts and spacing before full-width rules; **inputs, dialogs, and focus** keep legible borders. Editorial cards may drop chrome; overlays stay structured.

---

## 5. Layout & depth (judgment)

Every section sits in a defined container. Prefer ≤ five container variants. Major section rhythm uses large gaps on the 13px grid. Soft tinted shadows and optional glass/blur are fine when contrast holds; avoid harsh black shadows and zero outer radius on page chrome.

---

## 6. Do / Don't (judgment only)

**Do:** tokens and Aura components; fluid type; Radix icons with `icon`; transform/opacity motion; `validateFormData` + `<Form>` error wiring.

**Don't:** invent product apps or figures; layout-property animation (except documented Radix height); distracting autoplay; raw palette / off-grid spacing (lint); zod/yup/valibot.

---

## 7. Agent pointers

| Need | Where |
| --- | --- |
| Tokens / CSS | Theme CSS (`globals.css` / `styles/main.css`) |
| UI lint | `eslint.aura-shadcn.mjs`, `eslint.agent-policy.mjs`, skill `verify-aura-ui` |
| Agent docs check | `scripts/agent-docs-check.ts` |
| Forms | skill `aura-forms`, `@/utils/web-validation` |
| Design guardrails | `.agents/skills/aura/` |
| Monorepo scope | root `AGENTS.md` |
| Install component | `pnpm dlx shadcn@latest add @aura/<name>` |
