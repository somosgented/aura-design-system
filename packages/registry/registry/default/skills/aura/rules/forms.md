# Forms

Procedure: skill `aura-forms`. Lint bans zod / yup / valibot.

Use `useFormDynamic` + `<Form errors={…}>` + `validateFormData` (ajv) from `@/utils/web-validation`. One shared JSON Schema for client and server action. Server actions re-validate after authz. Do not pass errors per field. Controls own padding; stay ≥ 17px.

## Inline input + button height parity

`Input` and `select` are `h-4` (52px). Any `<Button>` next to them must use the default `h-4` size (not `size="sm"`) and stack cleanly on mobile.

**Incorrect:**
```tsx
<form className="flex items-end gap-1">
  <Input name="q" />
  <Button type="submit" size="sm">Search</Button>
</form>
```

**Correct:**
```tsx
<form className="flex flex-col gap-0.75 sm:flex-row sm:items-end">
  <Input name="q" className="min-w-0 flex-1" />
  <Button type="submit" className="w-full sm:w-auto">Search</Button>
</form>
```
