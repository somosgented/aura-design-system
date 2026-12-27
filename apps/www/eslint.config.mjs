import { defineConfig, globalIgnores } from 'eslint/config';
import coreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import { plugin as shadcn } from '@shadcn/lint';
import { createAuraShadcnLintConfig } from '../../packages/registry/registry/default/lint/eslint.aura-shadcn.mjs';
import { createAgentPolicyLintConfig } from '../../packages/registry/registry/default/lint/eslint.agent-policy.mjs';

const eslintConfig = defineConfig([
  ...coreWebVitals,
  ...nextTypescript,
  globalIgnores([
    'node_modules/**',
    '.next/**',
    'out/**',
    'build/**',
    '.source/**',
    'next-env.d.ts',
  ]),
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
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react/no-unescaped-entities": "warn",
      "react/jsx-no-undef": "warn",
      "prefer-const": "warn",
    },
  },
]);

export default eslintConfig;
