# Typography

Fluid scale and font stacks live in theme CSS. Lint bans `text-xl`+ for primary type and `uppercase`.

**Incorrect:** `<h1 className="text-4xl font-bold">`
**Correct:** `<h1 className="h1">`

`text-sm` / `text-xs` are utility/meta only. Editable `input` / `textarea` / `select` stay ≥ 17px.
