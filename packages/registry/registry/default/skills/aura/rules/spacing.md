# Spacing

`--spacing` is 13px (`p-4` = 52px). Half-unit steps only. `shadcn/no-arbitrary-values` bans `p-[16px]`-style spacing unless explicitly requested.

**Incorrect:** `gap-1.2 p-[16px]`
**Correct:** `flex flex-col gap-1.5 p-1.5`

Prefer `gap-*` over `space-y-*`. Sections use a defined container (`<Section inset>` inside app shells). Give app cards `p-1.5` (19.5px) and grids `gap-1.5` so layouts breathe; keep `min-w-0 overflow-x-clip` on `SidebarInset` so wide tables and boards scroll inside their own `overflow-x-auto` wrapper.
