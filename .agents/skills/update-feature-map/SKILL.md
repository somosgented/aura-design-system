---
name: update-feature-map
description: >-
  Add or update the feature's note in the Obsidian feature map
  (wiki/obsidian-*/02-Documentación/Feature-Map/) when opening or updating a PR. Use only at PR
  time; never read or write other wiki or progress files.
---

# Update feature map

Run once per PR after code is final. Guardrails: `.agents/rules/feature-map.mdc`. Schema: `scripts/agent-docs-check.ts`.

1. Open `wiki/obsidian-*/02-Documentación/Feature-Map/`. Read only the note(s) for features this PR changes.
2. Update or create `02-Documentación/Feature-Map/<Feature-Name>.md` with the shape below. One note per feature.
3. Set `pr` to this PR's URL and `updated` to today. Fix `status`, `routes`, `components` if they moved.
4. Body: 2–4 sentences on what it does for the user and where it lives. No session log.
5. Commit the note in the same PR. Do not edit `Feature-Map.base`.

```markdown
---
feature: Checkout
status: shipped
area: commerce
routes: [/checkout]
components: [app/checkout/page.tsx, components/checkout-form.tsx]
pr: https://github.com/org/repo/pull/123
updated: 2026-01-31
---
What it does for the user. Where the entry points live.
```

`status`: `planned` | `in-progress` | `shipped` | `deprecated`.
