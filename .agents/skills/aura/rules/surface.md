# Ownership

| Layer | Owns |
| --- | --- |
| `DESIGN.md` | Narrative / brand judgment |
| Theme CSS + ESLint | Tokens and enforceable UI policy |
| `.agents/skills/aura/` | Design guardrails + Incorrect/Correct |
| `.agents/rules/*` | Always-on process (feature-map, comments, DESIGN.md flavors, monorepo agents-md) |
| Other skills | Procedures (`aura-forms`, `verify-aura-ui`, `update-feature-map`, …) |

## Aura Keep (wins over shadcn skill)

- 12-step accent/gray + APCA roles for 11–12 on step 2
- Fluid type; editable controls ≥ 17px
- 13px spacing grid
- Radix icons + `className="icon"`; no icon margins in gap-owning controls
- Forms: `useFormDynamic` + `validateFormData` (ajv) — no zod/yup/valibot
- Feature map is the only project documentation
- Sentence case only — no Tailwind `uppercase`

When `.agents/skills/shadcn` conflicts with Keep, follow Aura. Do not vendor shadcn or gdp-ts into this skill.
