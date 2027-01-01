---
name: design-principles
description: >-
  Durable judgment for changes to Aura Design System: Free versus Pro, the token
  contract, UX tradeoffs, boundaries, and approvals. Use before proposing or
  building a feature or changing behavior in this repo.
---

# Aura design principles

This skill covers judgment only. Mechanics live in `scripts/verify-gate.sh`, types, and lint; visual details live in `DESIGN.md` and the `aura` skill.

## Priority when values conflict

1. Security and privacy of this public repository.
2. Accessibility and user control.
3. Compatibility with existing Aura installations.
4. Consistency and reuse.
5. Implementation convenience or visual novelty.

## Free and Pro

- **Free** (`somosgented/aura-design-system`, MIT, `@aura/*`): tokens, base components, CLI, docs, and gallery. It must install and work without a Pro account or token.
- **Pro** (`@aura-pro/*`, separate registry): Pro/commercial modules. The profile menu and profile page live there, independent of each app's login; the app supplies user data and sign-out.
- A generic component useful to any consumer goes in Free. A component tied to a first-party suite, authentication, or a specific product goes in Pro.
- Never copy Pro code, artifacts, tokens, or data into this repo, and never make a Free item depend on Pro.
- If placement is unclear, publish nothing and escalate. The project maintainer decides pricing, commercial licensing, and moving components between Free and Pro.

## Token and preset contract

- Default: a single font family, Gabarito (`--aura-font-stack`), and the **Aura** preset (accent `#4015ca`, gray `#7254cb`, dark background `#100b21`).
- Apps copy the full scales from `packages/registry/styles/globals.css` on `canary`. That file is the contract; do not create another source of truth.
- Other presets in the site's color mixer affect only the Aura site. A `packages/design-md` flavor is an explicit consumer choice and does not change the default.
- Changing a token's name, meaning, or default value breaks consumers that already copied the code. Add tokens or variants instead of changing existing ones.

## Accessibility and UX

- When marketing or customization conflicts with contrast, keyboard access, focus, or reduced motion, accessibility wins in both light and dark modes.
- Improve an existing component before creating another one for the same purpose. Solve app-specific needs in that app.
- Keep the user in control: explicit submission, a clear way out, and the ability to undo or retry.
- Confirm mobile fixes in Safari on iOS; an emulator is not enough.

## Do not touch without an explicit decision

- Do not hand-edit generated files, including those in `packages/design-md`; change their source. Keep the app icon (ring on a white tile in light mode, purple tile in dark mode). Do not add code for product-specific apps.
- Do not publish brands, copyright notices, or source URLs of recreated sites in code, commits, branches, or PRs. Keep provenance private.
- Do not enable `VERIFY_GATE_ALLOW_E2E_DELETIONS` or `VERIFY_GATE_ALLOW_SENSITIVE_EDITS`, or weaken an e2e test, to obtain a `PASS`.
- Do not add test CI or new unit tests. Automated behavior tests are local e2e only; GitHub Actions is used only for deployment.
- Do not rewrite published history.

## Project maintainer approvals

- The project maintainer directly approves every merge and every deploy. Integrate into `canary` one PR at a time through a single integrator; the DevOps maintainer promotes to `deploy/production`.
- The project maintainer also decides changes to the default contract, breaking changes, licensing, and any exception to these principles.
- Within these limits, choose the smallest reversible option without asking.
