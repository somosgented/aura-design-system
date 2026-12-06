#!/usr/bin/env node
/**
 * Cheap agent-docs checks run from `pnpm lint`.
 * Fails if `.cursor/` reappears, or feature-map notes break their schema.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";

const errors: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function resolveRoot(): string {
  const fromScript = join(dirname(fileURLToPath(import.meta.url)), "..");
  if (existsSync(join(fromScript, "pnpm-workspace.yaml"))) return fromScript;
  let dir = process.cwd();
  for (;;) {
    if (existsSync(join(dir, "pnpm-workspace.yaml"))) return dir;
    if (existsSync(join(dir, "wiki"))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return process.cwd();
    dir = parent;
  }
}

const root = resolveRoot();

const cursorPath = join(root, ".cursor");
if (existsSync(cursorPath)) {
  fail(
    ".cursor/ must not exist. Agent rules and skills live under .agents/ only.",
  );
}

const featureMapGlobs = [
  "wiki/obsidian-aura-design-project/02-Documentación/Feature-Map",
];

const featureMapSchema = {
  type: "object",
  required: ["feature", "status", "updated"],
  additionalProperties: true,
  properties: {
    feature: { type: "string", minLength: 1 },
    status: {
      type: "string",
      enum: ["planned", "in-progress", "shipped", "deprecated"],
    },
    area: { type: "string" },
    routes: {
      type: "array",
      items: { type: "string" },
    },
    components: {
      type: "array",
      items: { type: "string" },
    },
    pr: { type: "string" },
    updated: {
      type: "string",
      pattern: "^\\d{4}-\\d{2}-\\d{2}$",
    },
  },
} as const;

const ajv = new Ajv({ allErrors: true, strict: false });
const validateFeatureMap = ajv.compile(featureMapSchema);

function parseFrontmatter(raw: string): Record<string, unknown> | null {
  if (!raw.startsWith("---\n") && !raw.startsWith("---\r\n")) return null;
  const end = raw.indexOf("\n---", 4);
  if (end === -1) return null;
  const block = raw.slice(4, end);
  const data: Record<string, unknown> = {};
  for (const line of block.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const colon = trimmed.indexOf(":");
    if (colon <= 0) continue;
    const key = trimmed.slice(0, colon).trim();
    let value = trimmed.slice(colon + 1).trim();
    if (value.startsWith("[") && value.endsWith("]")) {
      const inner = value.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => {
            const part = item.trim();
            if (
              (part.startsWith('"') && part.endsWith('"')) ||
              (part.startsWith("'") && part.endsWith("'"))
            ) {
              return part.slice(1, -1);
            }
            return part;
          })
        : [];
      continue;
    }
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

function walkMarkdown(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walkMarkdown(full));
    else if (entry.endsWith(".md") && entry !== "Feature-Map.base") out.push(full);
  }
  return out;
}

let foundFeatureMap = false;
for (const relDir of featureMapGlobs) {
  const featureMapDir = join(root, relDir);
  if (!existsSync(featureMapDir)) continue;
  foundFeatureMap = true;
  for (const file of walkMarkdown(featureMapDir)) {
    const rel = relative(root, file);
    const raw = readFileSync(file, "utf8");
    const data = parseFrontmatter(raw);
    if (!data) {
      fail(`${rel}: missing YAML frontmatter`);
      continue;
    }
    if (!validateFeatureMap(data)) {
      const detail = (validateFeatureMap.errors ?? [])
        .map((e) => `${e.instancePath || "/"} ${e.message}`)
        .join("; ");
      fail(`${rel}: invalid feature-map frontmatter (${detail})`);
    }
  }
}

if (!foundFeatureMap) {
  fail(
    "wiki/obsidian-aura-design-project/02-Documentación/Feature-Map/ is missing",
  );
}

const uppercaseCss = /text-transform\s*:\s*uppercase/i;
const cssTargets = [
  "apps/www/styles/main.css",
  "packages/registry/styles/main.css",
  "app/globals.css",
  "styles/main.css",
];
for (const rel of cssTargets) {
  const full = join(root, rel);
  if (!existsSync(full)) continue;
  const lines = readFileSync(full, "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    if (uppercaseCss.test(line)) {
      fail(
        `${rel}:${index + 1}: text-transform:uppercase is banned (sentence case only)`,
      );
    }
  });
}

if (errors.length > 0) {
  console.error("agent-docs-check failed:\n");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log("agent-docs-check: ok");
