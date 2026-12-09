# Color

Step values live in theme CSS (`globals.css` / `styles/main.css`). `shadcn/no-raw-colors` enforces tokens at call sites.

**Incorrect:** `bg-pink-500`, inline `#6d28d9`.
**Correct:** `bg-accent-9 text-accent-contrast`, `bg-gray-2 text-gray-12`.

Roles: 1–2 backgrounds, 3–5 fills, 6–8 borders/focus, 9–10 solid brand, 11–12 text. Prefer semantic tokens. Steps 11–12 must keep APCA contrast on step 2.
