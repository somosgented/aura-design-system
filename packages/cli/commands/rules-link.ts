import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from "fs";
import { dirname, join, relative } from "path";

export const AGENTS_RULES_DIR = join(".agents", "rules");
export const AGENTS_SKILLS_DIR = join(".agents", "skills");
export const AURA_MCP_URL = "https://auradesignsystem.com/api/mcp";
const LEGACY_CURSOR_DIR = ".cursor";
const LEGACY_CURSOR_RULES = join(LEGACY_CURSOR_DIR, "rules");
const LEGACY_CURSOR_SKILLS = join(LEGACY_CURSOR_DIR, "skills");

function pathExists(path: string): boolean {
  try {
    lstatSync(path);
    return true;
  } catch {
    return false;
  }
}

export function ensureAgentsRules(projectRoot: string): void {
  const agentsDir = join(projectRoot, AGENTS_RULES_DIR);
  const legacyDir = join(projectRoot, LEGACY_CURSOR_RULES);
  mkdirSync(agentsDir, { recursive: true });

  if (!pathExists(legacyDir)) return;

  const stat = lstatSync(legacyDir);
  if (stat.isSymbolicLink()) {
    unlinkSync(legacyDir);
    console.log("  remove: .cursor/rules symlink (agent rules live in .agents/rules)");
    return;
  }

  if (!stat.isDirectory()) {
    throw new Error(`${LEGACY_CURSOR_RULES} exists and is not a directory`);
  }

  for (const name of readdirSync(legacyDir)) {
    const from = join(legacyDir, name);
    const to = join(agentsDir, name);
    if (!existsSync(to)) {
      renameSync(from, to);
      console.log(`  move: .cursor/rules/${name} -> .agents/rules/${name}`);
    } else {
      rmSync(from, { recursive: true, force: true });
      console.log(
        `  drop duplicate .cursor/rules/${name} (.agents/rules/${name} already exists)`,
      );
    }
  }
  rmSync(legacyDir, { recursive: true, force: true });
}

export function migrateLegacySkill(projectRoot: string, name: string): void {
  const from = join(projectRoot, ".cursor", "skills", name);
  const to = join(projectRoot, ".agents", "skills", name);
  if (!existsSync(from) || existsSync(to)) return;
  mkdirSync(dirname(to), { recursive: true });
  renameSync(from, to);
  console.log(`  move: .cursor/skills/${name} -> .agents/skills/${name}`);
}

function filesUnder(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...filesUnder(abs));
    else out.push(abs);
  }
  return out;
}

function sameTree(a: string, b: string): boolean {
  if (lstatSync(a).isDirectory() !== lstatSync(b).isDirectory()) return false;
  if (!lstatSync(a).isDirectory()) return readFileSync(a).equals(readFileSync(b));
  const left = filesUnder(a).map((f) => relative(a, f)).sort();
  const right = filesUnder(b).map((f) => relative(b, f)).sort();
  if (left.join("\n") !== right.join("\n")) return false;
  return left.every((rel) => readFileSync(join(a, rel)).equals(readFileSync(join(b, rel))));
}

function removeIfEmpty(dir: string): void {
  if (pathExists(dir) && lstatSync(dir).isDirectory() && readdirSync(dir).length === 0) {
    rmdirSync(dir);
  }
}

function migrateCursorMcp(projectRoot: string): void {
  const from = join(projectRoot, LEGACY_CURSOR_DIR, "mcp.json");
  if (!pathExists(from)) return;
  const to = join(projectRoot, ".agents", "mcp.json");
  mkdirSync(dirname(to), { recursive: true });
  if (!pathExists(to)) {
    renameSync(from, to);
    console.log("  move: .cursor/mcp.json -> .agents/mcp.json");
    return;
  }
  rmSync(from, { force: true });
  console.log("  drop duplicate .cursor/mcp.json (.agents/mcp.json already exists)");
}

export function migrateCursorSkills(projectRoot: string): string[] {
  const legacyDir = join(projectRoot, LEGACY_CURSOR_SKILLS);
  const kept: string[] = [];
  if (pathExists(legacyDir)) {
    if (lstatSync(legacyDir).isSymbolicLink()) {
      unlinkSync(legacyDir);
      console.log("  remove: .cursor/skills symlink (agent skills live in .agents/skills)");
    } else {
      const agentsDir = join(projectRoot, AGENTS_SKILLS_DIR);
      mkdirSync(agentsDir, { recursive: true });
      for (const name of readdirSync(legacyDir)) {
        const from = join(legacyDir, name);
        const to = join(agentsDir, name);
        if (!pathExists(to)) {
          renameSync(from, to);
          console.log(`  move: .cursor/skills/${name} -> .agents/skills/${name}`);
        } else if (sameTree(from, to)) {
          rmSync(from, { recursive: true, force: true });
          console.log(`  drop duplicate .cursor/skills/${name} (same as .agents/skills/${name})`);
        } else {
          kept.push(name);
          console.warn(
            `  keep: .cursor/skills/${name} differs from .agents/skills/${name}; merge it by hand, then delete .cursor/`,
          );
        }
      }
      removeIfEmpty(legacyDir);
    }
  }
  migrateCursorMcp(projectRoot);
  removeIfEmpty(join(projectRoot, LEGACY_CURSOR_DIR));
  return kept;
}

export function ensureAgentsMcp(projectRoot: string): void {
  const mcpPath = join(projectRoot, ".agents", "mcp.json");
  mkdirSync(dirname(mcpPath), { recursive: true });

  const defaultServers = {
    aura: {
      url: AURA_MCP_URL,
    },
    shadcn: {
      command: "npx",
      args: ["shadcn@latest", "mcp"],
    },
  };

  if (!existsSync(mcpPath)) {
    writeFileSync(
      mcpPath,
      `${JSON.stringify({ mcpServers: defaultServers }, null, 2)}\n`,
      "utf-8",
    );
    console.log("  write: .agents/mcp.json (aura + shadcn)");
    return;
  }

  let parsed: { mcpServers?: Record<string, unknown> };
  try {
    parsed = JSON.parse(readFileSync(mcpPath, "utf-8")) as {
      mcpServers?: Record<string, unknown>;
    };
  } catch {
    console.warn("  skip: .agents/mcp.json (could not parse JSON)");
    return;
  }

  const servers =
    parsed.mcpServers && typeof parsed.mcpServers === "object"
      ? { ...parsed.mcpServers }
      : {};

  let changed = false;
  if (!servers.aura) {
    servers.aura = defaultServers.aura;
    changed = true;
  }
  if (!servers.shadcn) {
    servers.shadcn = defaultServers.shadcn;
    changed = true;
  }

  if (!changed) {
    console.log("  .agents/mcp.json: aura + shadcn already configured");
    return;
  }

  writeFileSync(
    mcpPath,
    `${JSON.stringify({ ...parsed, mcpServers: servers }, null, 2)}\n`,
    "utf-8",
  );
  console.log("  patch: .agents/mcp.json (aura + shadcn)");
}
