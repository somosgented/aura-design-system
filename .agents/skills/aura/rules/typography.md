# Typography

Fluid scale and font stacks live in theme CSS. Lint bans `text-xl`+ for primary type and `uppercase`.

**Incorrect:** `<h1 className="text-4xl font-bold">`
**Correct:** `<h1 className="h1">` (marketing/auth) or `<h1 className="h3 text-gray-12">` (app shell views)

`text-sm` / `text-xs` are utility/meta only. Editable `input` / `textarea` / `select` stay ≥ 17px. Use `tabular-nums` for metrics, dates, and currency values, and `font-mono` for technical IDs and codes.
