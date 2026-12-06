# Spacing

`--spacing` is 13px (`p-4` = 52px). Half-unit steps only. `shadcn/no-arbitrary-values` bans `p-[16px]`-style spacing unless explicitly requested.

**Incorrect:** `gap-1.2 p-[16px]`
**Correct:** `flex flex-col gap-1.5 p-1.5`

Prefer `gap-*` over `space-y-*`. Sections use a defined container.
