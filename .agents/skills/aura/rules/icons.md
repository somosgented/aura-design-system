# Icons

`@radix-ui/react-icons` with `className="icon"`. Lint bans `size` / `width` / `height` props and horizontal margins inside `Button` / `Badge`.

**Incorrect:** `<MagnifyingGlassIcon className="icon mr-2 size-4" />`
**Correct:** `<MagnifyingGlassIcon className="icon" />` (row gap via container `gap-0.5` when needed)
