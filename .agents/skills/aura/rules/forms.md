# Forms

Procedure: skill `aura-forms`. Lint bans zod / yup / valibot.

Use `useFormDynamic` + `<Form errors={…}>` + `validateFormData` (ajv) from `@/utils/web-validation`. One shared JSON Schema for client and server action. Server actions re-validate after authz. Do not pass errors per field. Controls own padding; stay ≥ 17px.
