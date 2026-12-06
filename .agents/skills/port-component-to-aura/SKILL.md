---
name: port-component-to-aura
description: >-
  Ports a UI component from a URL (shadcn, another registry, or design-system docs)
  into Aura-styled code. Detects two scenarios: (1) consumer app — write into the
  project's components; (2) aura-design-system monorepo — add to the registry with
  Ladle story + metadata for docs. Use when the user pastes ui.shadcn.com,
  auradesignsystem.com, a registry JSON URL, or asks to recreate/adapt a component in Aura.
---

# Port component to Aura

Prefer Aura patterns; do not paste upstream class soup. Enforceable mapping is lint + `DESIGN.md` — this skill is the procedure.

## Detect scenario

| Signal | Scenario |
| --- | --- |
| `packages/registry/registry/default/components/` + Ladle stories exist | **A — Aura registry** |
| Otherwise (`components.json`, `@aura` registry) | **B — Consumer (this app)** |

If unclear, ask once which scenario.

## Shared mapping

- Reuse Aura primitives already installed
- Lucide → `@radix-ui/react-icons` + `className="icon"`
- Spacing / color / type / restyle: follow lint; do not restate scales here
- After the port: skill `verify-aura-ui`

## B — Consumer

1. Prefer `pnpm dlx shadcn@latest add @aura/<name>` when it already covers the need.
2. Otherwise write into paths from `components.json` aliases.
3. Wire to local utilities (`@/utils/class-names`, existing UI).
4. Do not create registry/Ladle/metadata paths.

Done when it compiles, uses Aura tokens, and passes `pnpm lint` on touched files.

## A — Aura registry monorepo

Deliver:

| Artifact | Path |
| --- | --- |
| Component | `packages/registry/registry/default/components/ui/{PascalName}.tsx` (or `components/` for non-ui peers) |
| Ladle story | `packages/registry/src/{kebab-name}.stories.tsx` with **`export const Default`** |
| Metadata | `packages/registry/metadata/{kebab-name}.yml` |
| Built JSON | `apps/www/public/r/{kebab-name}.json` via `registry:generate` / `registry:build` |

Do not `shadcn add` upstream into the registry — fetch and rewrite. Then `docs:generate` when MDX/demos should update. Verify with Ladle (`pnpm --filter @aura-design/registry dev`) and skill `verify-aura-ui`.
