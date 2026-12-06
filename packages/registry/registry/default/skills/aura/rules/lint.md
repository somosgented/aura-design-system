# Lint

After UI edits, run `pnpm lint` and clear findings you introduced. Fix loop: skill `verify-aura-ui`.

| Rule | Catches |
| --- | --- |
| `shadcn/no-arbitrary-values` | Off-grid arbitrary spacing |
| `shadcn/no-raw-colors` | Raw palette instead of tokens |
| `shadcn/no-restyle` | Restyling DS components via `className` |
| `aura/no-icon-margin` | Horizontal margin on icons in gap-owning controls |
| `agent-policy/no-banned-validators` | zod / yup / valibot |
| `agent-policy/no-uppercase-class` | Tailwind `uppercase` |
| `agent-policy/no-display-text-utility` | `text-xl`+ on primary type |
| `agent-policy/no-icon-size-props` | `size` / `width` / `height` on icons |
