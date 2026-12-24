# App Shell, Cards & Data Views

Standard product UI conventions across Aura/Galaxy apps (Nebula baseline).

## Shell & header

- Use `<Sidebar collapsible="icon">` with `<SidebarRail />`, full brand lockup when expanded, compact app mark when collapsed, `tooltip={label}` on every `SidebarMenuButton`, and `<AccountMenu placement="sidebar" />` in `<SidebarFooter>` on desktop (and consolidated mobile header menu below `md`). Persist state via `sidebar_state` cookie.
- Use a sticky `h-4 border-b border-gray-6 px-1.5` header with `<SidebarTrigger />`, vertical divider, and `<Breadcrumb />` on desktop. Put `min-w-0 overflow-x-clip` on `<SidebarInset>`.
- Import `styles/main.css` inside `@layer base` so Tailwind utilities win cleanly, and keep `--aura-button-radius: 6.5px`.

## Cards, tables, toolbars & states

- **Cards:** Use `rounded-lg border border-gray-a5 bg-gray-1` with an optional tinted header band (`border-b border-gray-a4 bg-gray-2/60 px-1.5 py-1`) and `p-1.5` body. Add `transition hover:border-gray-a7 hover:shadow-md` on interactive cards.
- **Tables:** Wrap in `overflow-hidden rounded-lg border border-gray-a5 bg-gray-1` + `overflow-x-auto`. Every `<th>` and `<td>` gets uniform `px-1.5 py-1` (or `py-0.75`) padding, `bg-gray-2/70` header, and `hover:bg-gray-2/60` rows.
- **Toolbars & filters:** Group view toggles and primary filters in a compact toolbar (`variant="soft" | "outline" | "ghost"`, `size="compact"`). Tuck secondary filter walls into `<details>`.
- **Status & empty states:** Use `<Badge>` (with `tabular-nums` built in and semantic `status` variants), Aura-tokenized `role="progressbar"` tracks instead of raw `<progress>`, and `<Empty>` instead of bare `<p>` lines.
- **Galaxy appearance:** Fetch `faceCode` / `avatarDecoration` / `cardTheme` server-side into shell and profile views; never permanently cache empty `{ faceCode: null }` appearances in `sessionStorage`.
