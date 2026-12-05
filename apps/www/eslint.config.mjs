import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import { plugin as shadcn } from '@shadcn/lint';
import { createAuraShadcnLintConfig } from '../../packages/registry/registry/default/lint/eslint.aura-shadcn.mjs';
import { createAgentPolicyLintConfig } from '../../packages/registry/registry/default/lint/eslint.agent-policy.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      '.source/**',
      'next-env.d.ts',
    ],
  },
  ...createAuraShadcnLintConfig(shadcn),
  ...createAgentPolicyLintConfig(),
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "react/display-name": "warn",
      "react-hooks/rules-of-hooks": "warn",
      "react-hooks/exhaustive-deps": "warn",
      "react/no-unescaped-entities": "warn",
      "react/jsx-no-undef": "warn",
      "prefer-const": "warn",
    },
  },
];

export default eslintConfig;
