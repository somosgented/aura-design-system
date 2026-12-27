import { Command } from "commander";
import { execa } from "execa";
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, rmSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";
import { installFormStack, syncFormAgentFiles } from "./forms-stack.js";
import { applyGdpToProject } from "./gdp.js";
import {
  ensureAgentsMcp,
  ensureAgentsRules,
  migrateCursorSkills,
  migrateLegacySkill,
} from "./rules-link.js";
import { ensureAgentsEntry } from "./agents-entry.js";
import { installerOptions } from "../utils/run.js";
import {
  isNodeStack,
  parseModules,
  parseStack,
  resolveProfile,
  type OptionalModule,
  type ProjectProfile,
  type Stack,
} from "../utils/stack.js";
import { scaffoldSonar, sonarGitignoreLines } from "./sonar.js";
import { BRUNO_GITIGNORE_LINES, scaffoldBruno } from "./bruno.js";

type ScriptGroup = "node" | "next" | "images" | "sonar";

const BLUEPRINT_SCRIPTS: [string, string, ScriptGroup][] = Object.entries({
  preflight: "tsx scripts/preflight.ts",
  "ai:image":
    "node .agents/skills/generate-brand-images/generate-images.mjs",
  "dev:server": "next dev",
  dev: "pnpm run preflight && pnpm run dev:server",
  typecheck: "tsc --noEmit",
  "sonar:up":
    "docker start sonarqube 2>/dev/null || docker run -d --name sonarqube -p 9000:9000 sonarqube:lts",
  "sonar:setup":
    'sleep 45 && curl -fsS -u admin:admin -X POST "http://localhost:9000/api/users/change_password?login=admin&previousPassword=admin&password=$npm_package_name" && curl -fsS -u admin:$npm_package_name -X POST "http://localhost:9000/api/user_tokens/generate?name=local-token" | jq -r .token > .sonar-token',
  "sonar:scan":
    "sonar-scanner-npm -Dsonar.login=$(cat .sonar-token) -Dsonar.projectKey=$npm_package_name -Dsonar.host.url=http://localhost:9000",
  "sonar:report":
    "curl -u admin:$npm_package_name \"http://localhost:9000/api/issues/search?componentKeys=$npm_package_name&resolved=false\" | jq '[.issues[] | {message: .message, severity: .severity, component: .component, line: .line}]' > sonar-issues.json",
  "sonar:full": "pnpm run sonar:up && pnpm run sonar:setup && pnpm run sonar:scan",
}).map(([name, command]) => [name, command, scriptGroup(name)]);

function scriptGroup(name: string): ScriptGroup {
  if (name.startsWith("sonar:")) return "sonar";
  if (name === "ai:image") return "images";
  if (name === "dev" || name === "dev:server") return "next";
  return "node";
}

const SHADCN_SKILL = join(".agents", "skills", "shadcn", "SKILL.md");

const BLUEPRINT_DEV_DEPS: [string, string, ScriptGroup][] = [
  ["sonarqube-scanner", "^5.1.0", "sonar"],
  ["tsx", "^4.19.1", "node"],
  ["ajv", "^8.17.1", "node"],
];

const AGENT_DOCS_LINT = "tsx scripts/agent-docs-check.ts";
const ESLINT_CONFIG_NAMES = [
  "eslint.config.mjs",
  "eslint.config.js",
  "eslint.config.ts",
  "eslint.config.mts",
] as const;

export const NEXT_PROFILE: ProjectProfile = {
  stack: "next",
  name: "app",
  frontend: true,
  backend: false,
  react: true,
  sonar: true,
  bruno: false,
  images: true,
};

function enabledGroups(profile: ProjectProfile): Set<ScriptGroup> {
  const groups = new Set<ScriptGroup>();
  const node = isNodeStack(profile.stack);
  if (node) groups.add("node");
  if (profile.stack === "next") groups.add("next");
  if (profile.images) groups.add("images");
  if (node && profile.sonar) groups.add("sonar");
  return groups;
}

export function gitignoreLines(profile: ProjectProfile): string[] {
  return [
    ".env",
    OBSIDIAN_GITIGNORE_LINE,
    ...(profile.sonar ? sonarGitignoreLines(profile.stack) : []),
    ...(profile.bruno ? BRUNO_GITIGNORE_LINES : []),
  ];
}

function templatesRoot(): string {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  return join(__dirname, "..", "templates");
}

function readTpl(rel: string): string {
  return readFileSync(join(templatesRoot(), rel), "utf-8");
}

function interpolate(
  content: string,
  vars: Record<string, string>,
): string {
  let out = content;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{{${k}}}`).join(v);
  }
  return out;
}

function writeIfMissing(path: string, content: string, label: string): void {
  writeManaged(path, content, false, label);
}

function writeManaged(
  path: string,
  content: string,
  force: boolean,
  label: string,
): void {
  if (existsSync(path) && !force) {
    console.log(`  skip (exists): ${label}`);
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf-8");
  console.log(`  write: ${label}`);
}

export function mergePackageJson(projectRoot: string, profile: ProjectProfile): void {
  const path = join(projectRoot, "package.json");
  const pkg = JSON.parse(readFileSync(path, "utf-8")) as {
    scripts?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };

  pkg.scripts = pkg.scripts ?? {};
  const legacyImageScript =
    "node .cursor/skills/generate-brand-images/generate-images.mjs";
  let scriptsAdded = 0;
  const groups = enabledGroups(profile);
  for (const [key, value, group] of BLUEPRINT_SCRIPTS) {
    if (!groups.has(group)) continue;
    const current = pkg.scripts[key];
    const replaceLegacyImage = key === "ai:image" && current === legacyImageScript;
    if (current === undefined || replaceLegacyImage) {
      if (current !== value) {
        pkg.scripts[key] = value;
        scriptsAdded += 1;
      }
    }
  }

  if (groups.has("node")) {
    const lint = pkg.scripts.lint;
    if (lint === undefined) {
      pkg.scripts.lint = `eslint && ${AGENT_DOCS_LINT}`;
      scriptsAdded += 1;
    } else if (!lint.includes("agent-docs-check")) {
      pkg.scripts.lint = `${lint} && ${AGENT_DOCS_LINT}`;
      scriptsAdded += 1;
    }
  }

  pkg.devDependencies = pkg.devDependencies ?? {};
  let depsAdded = 0;
  for (const [key, value, group] of BLUEPRINT_DEV_DEPS) {
    if (groups.has(group) && pkg.devDependencies[key] === undefined) {
      pkg.devDependencies[key] = value;
      depsAdded += 1;
    }
  }

  writeFileSync(path, JSON.stringify(pkg, null, 2) + "\n", "utf-8");
  console.log(
    `  package.json: +${scriptsAdded} script(s), +${depsAdded} devDependency key(s) (existing entries unchanged)`,
  );
}

function ensureGitignoreLines(projectRoot: string, lines: string[]): void {
  const path = join(projectRoot, ".gitignore");
  if (!existsSync(path)) {
    writeFileSync(path, lines.join("\n") + "\n", "utf-8");
    console.log("  write: .gitignore (blueprint entries)");
    return;
  }
  const current = readFileSync(path, "utf-8");
  const toAppend = lines.filter((l) => !current.split(/\r?\n/).includes(l));
  if (toAppend.length === 0) {
    console.log("  .gitignore: blueprint lines already present");
    return;
  }
  const sep = current.endsWith("\n") ? "" : "\n";
  writeFileSync(path, current + sep + toAppend.join("\n") + "\n", "utf-8");
  console.log(`  patch: .gitignore (+${toAppend.length} blueprint line(s))`);
}

function ensureEnvExample(projectRoot: string): void {
  const path = join(projectRoot, ".env.example");
  const variable = "GOOGLE_API_KEY=";
  if (!existsSync(path)) {
    writeFileSync(
      path,
      "# Google AI Studio key for `pnpm ai:image`; never commit the real value\n" +
        variable +
        "\n",
      "utf-8",
    );
    console.log("  write: .env.example (Gemini image key)");
    return;
  }

  const current = readFileSync(path, "utf-8");
  if (/^(GOOGLE_API_KEY|GEMINI_API_KEY)=/m.test(current)) {
    console.log("  .env.example: Gemini image key already present");
    return;
  }
  const separator = current.endsWith("\n") ? "\n" : "\n\n";
  writeFileSync(
    path,
    current +
      separator +
      "# Google AI Studio key for `pnpm ai:image`\n" +
      variable +
      "\n",
    "utf-8",
  );
  console.log("  patch: .env.example (Gemini image key)");
}

const LEGACY_BRAIN_SCRIPT = "tsx scripts/brain-progress.ts";

const LEGACY_AGENT_PATHS = [
  ".cursor/rules/self-documenting-system.mdc",
  ".agents/rules/self-documenting-system.mdc",
  ".cursor/skills/update-project-brain",
  "scripts/brain-progress.ts",
];

export const FEATURE_MAP_DIR = "Feature-Map";

export const VAULT_SECTIONS = {
  general: "00-General",
  identity: "01-Identidad",
  docs: "02-Documentación",
  config: "03-Configuración",
} as const;

export const FEATURE_MAP_PATH = `${VAULT_SECTIONS.docs}/${FEATURE_MAP_DIR}`;

export const OBSIDIAN_GITIGNORE_LINE = "wiki/**/.obsidian/";

const LEGACY_VAULT_MOVES: [string, string][] = [
  [FEATURE_MAP_DIR, FEATURE_MAP_PATH],
  ["01-Identity", VAULT_SECTIONS.identity],
];

const LEGACY_BASE_FILTER = 'file.inFolder("Feature-Map")';

export function migrateVaultLayout(obsidianDir: string, label: string): void {
  for (const [from, to] of LEGACY_VAULT_MOVES) {
    const src = join(obsidianDir, from);
    const dest = join(obsidianDir, to);
    if (!existsSync(src)) continue;
    if (existsSync(dest)) {
      console.warn(`  keep: ${label}/${from} (${label}/${to} already exists; merge by hand)`);
      continue;
    }
    mkdirSync(dirname(dest), { recursive: true });
    renameSync(src, dest);
    console.log(`  move: ${label}/${from} -> ${label}/${to}`);
  }
  const base = join(obsidianDir, FEATURE_MAP_PATH, `${FEATURE_MAP_DIR}.base`);
  if (existsSync(base)) {
    const content = readFileSync(base, "utf-8");
    if (content.includes(LEGACY_BASE_FILTER)) {
      writeFileSync(base, content.split(LEGACY_BASE_FILTER).join(`file.inFolder("${FEATURE_MAP_PATH}")`), "utf-8");
      console.log(`  patch: ${label}/${FEATURE_MAP_PATH}/${FEATURE_MAP_DIR}.base (folder filter)`);
    }
  }
}

export function scaffoldFeatureMap(
  projectRoot: string,
  suffix: string,
  force: boolean,
  withImageIdentity = true,
): void {
  const obsidianName = `obsidian-${suffix}`;
  const obsidianDir = join(projectRoot, "wiki", obsidianName);
  const label = `wiki/${obsidianName}`;

  migrateVaultLayout(obsidianDir, label);

  for (const f of ["app.json", "appearance.json", "core-plugins.json"]) {
    const src = join(templatesRoot(), "obsidian", "dotobsidian", f);
    writeManaged(
      join(obsidianDir, ".obsidian", f),
      readFileSync(src, "utf-8"),
      force,
      `${label}/.obsidian/${f}`,
    );
  }

  writeIfMissing(
    join(obsidianDir, VAULT_SECTIONS.general, "README.md"),
    readTpl("obsidian/sections/00-General.md"),
    `${label}/${VAULT_SECTIONS.general}/README.md`,
  );
  writeIfMissing(
    join(obsidianDir, VAULT_SECTIONS.identity, "README.md"),
    readTpl("obsidian/sections/01-Identidad.md"),
    `${label}/${VAULT_SECTIONS.identity}/README.md`,
  );
  writeIfMissing(
    join(obsidianDir, VAULT_SECTIONS.config, "README.md"),
    readTpl("obsidian/sections/03-Configuracion.md"),
    `${label}/${VAULT_SECTIONS.config}/README.md`,
  );

  writeManaged(
    join(obsidianDir, FEATURE_MAP_PATH, `${FEATURE_MAP_DIR}.base`),
    readTpl("obsidian/Feature-Map.base"),
    force,
    `${label}/${FEATURE_MAP_PATH}/${FEATURE_MAP_DIR}.base`,
  );

  if (!withImageIdentity) return;
  writeIfMissing(
    join(obsidianDir, VAULT_SECTIONS.identity, "Image-Identity.md"),
    interpolate(readTpl("obsidian/Image-Identity.md"), {
      DATE: new Date().toISOString().slice(0, 10),
    }),
    `${label}/${VAULT_SECTIONS.identity}/Image-Identity.md`,
  );
}

export function scaffoldFeatureMapAgentFiles(
  projectRoot: string,
  suffix: string,
  force: boolean,
): void {
  ensureAgentsRules(projectRoot);
  writeManaged(
    join(projectRoot, ".agents", "rules", "feature-map.mdc"),
    interpolate(readTpl("agents/rules/feature-map.mdc"), { SUFFIX: suffix }),
    force,
    ".agents/rules/feature-map.mdc",
  );
  migrateLegacySkill(projectRoot, "update-feature-map");
  writeManaged(
    join(projectRoot, ".agents", "skills", "update-feature-map", "SKILL.md"),
    readTpl("agents/skills/update-feature-map/SKILL.md"),
    force,
    ".agents/skills/update-feature-map/SKILL.md",
  );
}

export const REMOVED_UPSTREAM_SKILLS = [
  "emil-design-eng",
  "animate",
  "review-animations",
  "improve-animations",
  "find-animation-opportunities",
  "animation-vocabulary",
  "apple-design",
  "prototype",
  "mobile-native",
  "break-ui",
  "ask-sonner",
  "pick-ui-library",
  "react-best-practices",
  "vercel-react-best-practices",
] as const;

const REMOVED_SKILL_ROOTS = [".cursor/skills", ".agents/skills"];

export function retireUpstreamSkills(projectRoot: string): string[] {
  const removed: string[] = [];
  for (const root of REMOVED_SKILL_ROOTS) {
    for (const name of REMOVED_UPSTREAM_SKILLS) {
      const rel = `${root}/${name}`;
      const abs = join(projectRoot, rel);
      if (!existsSync(abs)) continue;
      rmSync(abs, { recursive: true, force: true });
      removed.push(rel);
      console.log(`  remove (install from upstream when you want this audit): ${rel}`);
    }
  }
  return removed;
}

export function retireProjectBrain(projectRoot: string): void {
  for (const rel of LEGACY_AGENT_PATHS) {
    const abs = join(projectRoot, rel);
    if (existsSync(abs)) {
      rmSync(abs, { recursive: true, force: true });
      console.log(`  remove (replaced by feature map): ${rel}`);
    }
  }

  const pkgPath = join(projectRoot, "package.json");
  if (!existsSync(pkgPath)) return;
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as {
    scripts?: Record<string, string>;
  };
  if (pkg.scripts?.["brain:progress"] === LEGACY_BRAIN_SCRIPT) {
    delete pkg.scripts["brain:progress"];
    writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf-8");
    console.log("  package.json: removed brain:progress");
  }
}

function scaffoldNoCommentsRule(projectRoot: string, force: boolean): void {
  ensureAgentsRules(projectRoot);
  writeManaged(
    join(projectRoot, ".agents", "rules", "no-comments.mdc"),
    readTpl("agents/rules/no-comments.mdc"),
    force,
    ".agents/rules/no-comments.mdc",
  );
}

function scaffoldImageSkill(projectRoot: string, force: boolean): void {
  migrateLegacySkill(projectRoot, "generate-brand-images");
  const skillDir = join(
    projectRoot,
    ".agents",
    "skills",
    "generate-brand-images",
  );
  for (const file of ["SKILL.md", "generate-images.mjs"]) {
    writeManaged(
      join(skillDir, file),
      readTpl(`agents/skills/generate-brand-images/${file}`),
      force,
      `.agents/skills/generate-brand-images/${file}`,
    );
  }
}

function scaffoldPreflight(projectRoot: string): void {
  const scriptsDir = join(projectRoot, "scripts");
  mkdirSync(scriptsDir, { recursive: true });
  const dest = join(scriptsDir, "preflight.ts");
  writeIfMissing(dest, readTpl("preflight.ts"), "scripts/preflight.ts");
}

function scaffoldAgentDocsCheck(projectRoot: string, force: boolean): void {
  writeManaged(
    join(projectRoot, "scripts", "agent-docs-check.ts"),
    readTpl("scripts/agent-docs-check.ts"),
    force,
    "scripts/agent-docs-check.ts",
  );
  writeManaged(
    join(projectRoot, "eslint.agent-policy.mjs"),
    readTpl("lint/eslint.agent-policy.mjs"),
    force,
    "eslint.agent-policy.mjs",
  );
  wireAgentPolicyEslint(projectRoot);
}

const AGENT_POLICY_IMPORT =
  'import { createAgentPolicyLintConfig } from "./eslint.agent-policy.mjs";\n';
const AGENT_POLICY_SNIPPET = "...createAgentPolicyLintConfig(),";

function matchingCloser(
  src: string,
  openIndex: number,
  open: string,
  close: string,
): number {
  let depth = 0;
  let i = openIndex;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      i += 1;
      while (i < src.length) {
        if (src[i] === "\\") {
          i += 2;
          continue;
        }
        if (src[i] === quote) {
          i += 1;
          break;
        }
        i += 1;
      }
      continue;
    }
    if (ch === "/" && src[i + 1] === "/") {
      i = src.indexOf("\n", i);
      if (i < 0) return -1;
      continue;
    }
    if (ch === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      if (end < 0) return -1;
      i = end + 2;
      continue;
    }
    if (ch === open) depth += 1;
    else if (ch === close) {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  return -1;
}

function insertSnippet(src: string, openIndex: number, snippet: string): string | null {
  const close = matchingCloser(src, openIndex, src[openIndex], src[openIndex] === "[" ? "]" : ")");
  if (close < 0) return null;
  let before = src.slice(0, close).replace(/\s*$/, "");
  const last = before[before.length - 1];
  if (last !== "," && last !== "[" && last !== "(") {
    before += ",";
  }
  const after = src.slice(close);
  return `${before}\n  ${snippet}\n${after}`;
}

function patchAgentPolicyEslint(src: string): string | null {
  if (src.includes("createAgentPolicyLintConfig")) return src;
  const withImport = AGENT_POLICY_IMPORT + src;
  const arrayOpeners = [
    /const eslintConfig\s*=\s*\[/g,
    /export default\s*\[/g,
    /module\.exports\s*=\s*\[/g,
  ];
  for (const pattern of arrayOpeners) {
    const match = pattern.exec(withImport);
    if (!match) continue;
    const openIndex = match.index + match[0].length - 1;
    return insertSnippet(withImport, openIndex, AGENT_POLICY_SNIPPET);
  }
  const call =
    /(?:export default|const eslintConfig\s*=|module\.exports\s*=)\s*(?:tseslint\.config|defineConfig|defineFlatConfig)\s*\(/g.exec(
      withImport,
    );
  if (call) {
    const openIndex = call.index + call[0].length - 1;
    return insertSnippet(withImport, openIndex, AGENT_POLICY_SNIPPET);
  }
  return null;
}

function wireAgentPolicyEslint(projectRoot: string): void {
  const existingName = ESLINT_CONFIG_NAMES.find((name) =>
    existsSync(join(projectRoot, name)),
  );
  if (!existingName) {
    console.log(
      "  eslint: no flat config found; add ...createAgentPolicyLintConfig() after creating eslint.config.mjs",
    );
    return;
  }
  const path = join(projectRoot, existingName);
  const src = readFileSync(path, "utf-8");
  if (src.includes("createAgentPolicyLintConfig")) {
    console.log(`  eslint: agent-policy already present in ${existingName}`);
    return;
  }
  const patched = patchAgentPolicyEslint(src);
  if (!patched) {
    console.log(
      `  eslint: left ${existingName} unchanged (spread createAgentPolicyLintConfig() from eslint.agent-policy.mjs by hand)`,
    );
    return;
  }
  writeFileSync(path, patched, "utf-8");
  console.log(`  patch: ${existingName} (agent-policy)`);
}

async function installShadcnSkills(
  projectRoot: string,
  force: boolean,
): Promise<void> {
  migrateLegacySkill(projectRoot, "shadcn");
  if (existsSync(join(projectRoot, SHADCN_SKILL)) && !force) {
    console.log("  shadcn/ui skills: already installed");
    return;
  }
  console.log("\nInstalling shadcn/ui agent skills...");
  await execa(
    "npx",
    ["--yes", "skills", "add", "shadcn/ui", "-a", "cursor", "-y", "--copy"],
    installerOptions(projectRoot),
  );
  migrateLegacySkill(projectRoot, "shadcn");
  if (!existsSync(join(projectRoot, SHADCN_SKILL))) {
    throw new Error(
      "skills add finished without writing .agents/skills/shadcn/SKILL.md. Re-run: pnpm dlx skills add shadcn/ui -a cursor -y --copy",
    );
  }
  console.log("  shadcn/ui skills: installed");
}

function normalizeSuffix(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
}

export function deriveSuffix(packageName: string): string {
  const unscoped = packageName.replace(/^@[^/]*\//, "");
  const parts = unscoped.split("-").filter(Boolean);
  const raw = parts.length <= 1 ? unscoped : parts.slice(1).join("-");
  return normalizeSuffix(raw) || "app";
}

export function scaffoldBlueprintFiles(
  projectRoot: string,
  suffix: string,
  force: boolean,
  profile: ProjectProfile = NEXT_PROFILE,
): void {
  retireProjectBrain(projectRoot);
  ensureAgentsRules(projectRoot);
  retireUpstreamSkills(projectRoot);
  migrateCursorSkills(projectRoot);
  ensureAgentsEntry(projectRoot);
  if (profile.react) ensureAgentsMcp(projectRoot);
  scaffoldFeatureMap(projectRoot, suffix, force, profile.images);
  scaffoldNoCommentsRule(projectRoot, force);
  if (profile.react) syncFormAgentFiles(projectRoot, force);
  scaffoldFeatureMapAgentFiles(projectRoot, suffix, force);
  if (profile.images) scaffoldImageSkill(projectRoot, force);
  if (isNodeStack(profile.stack)) {
    scaffoldPreflight(projectRoot);
    scaffoldAgentDocsCheck(projectRoot, force);
  }
  if (profile.sonar) {
    scaffoldSonar(projectRoot, profile.stack, normalizeSuffix(profile.name) || "app");
  }
  if (profile.bruno) scaffoldBruno(projectRoot, profile.stack, profile.name, force);
  ensureGitignoreLines(projectRoot, gitignoreLines(profile));
  if (profile.images) ensureEnvExample(projectRoot);
}

export type ApplyBlueprintOptions = {
  force?: boolean;
  suffix?: string;
  stack?: Stack;
  with?: OptionalModule[];
  without?: OptionalModule[];
};

function describeProfile(profile: ProjectProfile): string {
  const modules = [
    "agents",
    "wiki",
    profile.sonar && "sonar",
    profile.bruno && "bruno",
    profile.images && "images",
    profile.react && "react",
    isNodeStack(profile.stack) && "node",
  ].filter(Boolean);
  return modules.join(", ");
}

export async function applyBlueprintToProject(
  projectRoot: string,
  options: ApplyBlueprintOptions = {},
): Promise<void> {
  if (!existsSync(projectRoot)) {
    throw new Error(`No directory at ${projectRoot}`);
  }

  const profile = resolveProfile(projectRoot, {
    stack: options.stack,
    with: options.with,
    without: options.without,
  });
  const suffix =
    (typeof options.suffix === "string" && normalizeSuffix(options.suffix)) ||
    deriveSuffix(profile.name);
  const force = Boolean(options.force);
  const node = isNodeStack(profile.stack);

  console.log(`\n@aura-design/cli blueprint → ${projectRoot}`);
  console.log(`  project: ${profile.name}`);
  console.log(`  stack: ${profile.stack}`);
  console.log(`  modules: ${describeProfile(profile)}`);
  console.log(`  vault suffix: ${suffix}\n`);

  scaffoldBlueprintFiles(projectRoot, suffix, force, profile);
  if (profile.react) await installShadcnSkills(projectRoot, force);
  if (node) await applyGdpToProject(projectRoot, force);
  if (profile.react) await installFormStack(projectRoot);
  if (existsSync(join(projectRoot, "package.json"))) {
    mergePackageJson(projectRoot, profile);
  }

  console.log("\n✓ Blueprint scaffolding complete.\n");
}

export function registerBlueprintCommand(program: Command) {
  program
    .command("blueprint [projectDir]")
    .description(
      "Scaffold agent rules and the Obsidian feature map in any project. By detected stack it also adds Sonar where SonarQube can scan, a Bruno collection for backends, identity-aware image generation for frontends, and for Node/React the forms stack, preflight, shadcn/ui skills, and gdp-ts proofs",
    )
    .option(
      "-f, --force",
      "Overwrite Aura-owned rules, skills, and vault files, including a customized forms rule and skill; package.json, scripts/preflight.ts, sonar-project.properties, gdp-ts proofs, and Image-Identity.md are never overwritten",
      false,
    )
    .option(
      "--suffix <string>",
      "Override the wiki/obsidian-<suffix> vault suffix (default: project name with first segment removed)",
    )
    .option(
      "--stack <stack>",
      "Override the detected stack: next, node, python, go, jvm, dotnet, php, ruby, rust, generic",
    )
    .option(
      "--with <modules>",
      "Comma-separated modules to add on top of detection: sonar, bruno, images",
    )
    .option(
      "--without <modules>",
      "Comma-separated modules to leave out: sonar, bruno, images",
    )
    .action(async (projectDir: string | undefined, options) => {
      const root = resolve(process.cwd(), projectDir ?? ".");
      try {
        await applyBlueprintToProject(root, {
          force: Boolean(options.force),
          suffix:
            typeof options.suffix === "string" && options.suffix.length > 0
              ? options.suffix
              : undefined,
          stack: options.stack ? parseStack(options.stack) : undefined,
          with: options.with ? parseModules(options.with) : undefined,
          without: options.without ? parseModules(options.without) : undefined,
        });
      } catch (error) {
        console.error(error instanceof Error ? error.message : error);
        process.exit(1);
      }
    });
}
