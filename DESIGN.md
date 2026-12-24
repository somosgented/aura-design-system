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

- **App views vs. marketing:** Inside authenticated app shells, size page titles with `<h1 className="h3 text-gray-12">` plus a `text-sm text-gray-11` subtitle; reserve bare `<h1>` / `.h1` for marketing or auth heroes.
- **Data alignment:** Use `tabular-nums` for counts, dates, percentages, and currency columns, and `font-mono` for technical IDs, codes, and currency tickers.

---

## 4. Components & surfaces (judgment)

Compose Aura variants/sizes; `className` is for layout/width (`shadcn/no-restyle`). Form controls own padding. Marketing sections prefer tonal shifts and spacing before full-width rules; **inputs, dialogs, and focus** keep legible borders. Editorial cards may drop chrome; overlays stay structured.

- **Control height parity:** Any `<Button>` sitting inline beside an `<Input>` or `<select>` (search bars, filter rows, date ranges, copy/create fields, tag pickers) must match the control's `h-4` (52px) height using the default button size — never `size="sm"` (`h-3`) next to an `h-4` field. Keep `--aura-button-radius: 6.5px` (do not override globally to pill radius) and give native `select:not(.default)` the same `gray-a6` border and chevron affordance as inputs.
- **App shell & navigation:** Use `<Sidebar collapsible="icon">` with `<SidebarRail />`, full brand lockup expanded / app mark collapsed, `tooltip` on every `SidebarMenuButton`, and the account menu in `<SidebarFooter>` on desktop (consolidating nav, apps, and clock into a mobile header menu below `md`). Place `<SidebarTrigger />` + divider + `<Breadcrumb />` in a sticky `h-4` header bar.
- **Structured app cards:** Prefer `rounded-lg border border-gray-a5 bg-gray-1` with a subtle header band (`border-b border-gray-a4 bg-gray-2/60 px-1.5 py-1`) and `p-1.5` body over flat, cramped `bg-gray-2 p-1` boxes. Interactive cards add `transition hover:border-gray-a7 hover:shadow-md`.
- **Tables, toolbars & states:** Wrap tables in `overflow-hidden rounded-lg border border-gray-a5 bg-gray-1` + `overflow-x-auto` with uniform `px-1.5 py-1` cells, `bg-gray-2/70` header, and `hover:bg-gray-2/60` rows. Group view/status controls into a compact toolbar (`variant="soft" | "outline" | "ghost"`, `size="compact"`) and collapse large secondary filter sets in `<details>`. Use `<Badge>` for status/counts, Aura progress tracks (`role="progressbar"`) instead of raw `<progress>`, and `<Empty>` for zero-state views.

---

## 5. Layout & depth (judgment)

Every section sits in a defined container (`<Section inset>` inside app shells). Prefer ≤ five container variants. Major section rhythm uses large gaps on the 13px grid (`gap-1.5`–`gap-2` inside app views). Import `styles/main.css` inside `@layer base` so Tailwind utilities always win cleanly.

- **Responsive discipline:** Put `min-w-0 overflow-x-clip` on `SidebarInset` so wide tables and Kanban boards scroll inside their own `overflow-x-auto` containers without overflowing the viewport. Inline input + button rows stack vertically on mobile (`flex-col sm:flex-row sm:items-end`) with `w-full sm:w-auto` on buttons and `min-w-0 flex-1` on inputs.
- **Depth:** Soft tinted shadows and optional glass/blur are fine when contrast holds; avoid harsh black shadows and zero outer radius on page chrome.

---

## 6. Do / Don't (judgment only)

**Do:** tokens and Aura components; fluid type (`h3` for app page headers); matched `h-4` buttons beside inline inputs/selects; Radix icons with `icon`; transform/opacity motion; `validateFormData` + `<Form>` error wiring; server-fetched Galaxy profile appearance (`faceCode`, `avatarDecoration`, `cardTheme`) without permanently caching empty states.

**Don't:** invent product apps or figures; put `size="sm"` buttons beside `h-4` inputs; override `--aura-button-radius` to pill globally; dump unpadded raw `<table>`/`<progress>`/`<p>` empty states; animate layout properties (except documented Radix height); use raw palette / off-grid spacing (lint); import zod/yup/valibot.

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
