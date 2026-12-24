---
name: aura
description: Applies the Aura Design System when building or editing UI, tokens, theme, forms, icons, motion, spacing, or Tailwind classes. Use for the 12-step accent and gray scales, the 13px spacing grid, fluid clamp typography, the 17px form-control floor, Radix icons with className="icon", @shadcn/lint, and Aura component composition. Triggers on Aura, DESIGN.md, aura init, aura setup, aura blueprint, @aura registry items, and any task that styles product UI with Aura tokens. Aura Keep invariants win over the upstream shadcn skill.
user-invocable: true
---

# Aura

Registry-first design system. Narrative judgment: root `DESIGN.md`. Machine checks: `eslint.aura-shadcn.mjs`, `eslint.agent-policy.mjs`, `scripts/agent-docs-check.ts`. Process rules: `.agents/rules/`.

## Principles

1. Tokens before one-off values.
2. Compose Aura components; `className` is layout/width.
3. Fluid type; editable controls ≥ 17px.
4. Leave the user in control — see [principles.md](./rules/principles.md).
5. Aura wins over shadcn defaults — see [surface.md](./rules/surface.md).

## Critical rules (examples)

Incorrect/Correct pairs live under [rules/](./rules/) (including [app-shell.md](./rules/app-shell.md) for dashboard shells, cards, tables, and [forms.md](./rules/forms.md) for inline input + button height parity). Most “don'ts” are lint errors — run skill `verify-aura-ui` after UI edits. Forms procedure: skill `aura-forms` (ajv only).

```tsx
<section className="flex flex-col gap-2 bg-gray-2 text-gray-12">
  <h2 className="h2">Section</h2>
  <p className="p">Body copy uses the fluid scale.</p>
  <Button>
    <MagnifyingGlassIcon className="icon" />
    Search
  </Button>
</section>
```

## Workflow

1. Read `DESIGN.md` for brand judgment; tokens in theme CSS.
2. Reuse installed Aura components; add via CLI ([cli.md](./cli.md)).
3. Map shadcn examples onto Aura tokens ([customization.md](./customization.md)).
4. Verify with `verify-aura-ui`. At PR time: `update-feature-map`.
5. Monorepo only: root `AGENTS.md` plus skills `aura-constraints` / `aura-verification`.

## Where to go next

| Task | Open |
| --- | --- |
| Brand / voice | `DESIGN.md` |
| Monorepo scope | `AGENTS.md` |
| CLI | [cli.md](./cli.md) |
| Theming | [customization.md](./customization.md) |
| shadcn CLI | skill `shadcn` (Aura Keep still wins) |
| Forms | skill `aura-forms` |
| Flavor from a brief | skill `generate-design-md` |
| Port a component | skill `port-component-to-aura` |
