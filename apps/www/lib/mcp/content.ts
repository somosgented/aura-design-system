import { readFile } from "node:fs/promises";
import path from "node:path";

import { normalizeSearchText } from "@/utils/search-index";
import { siteUrl } from "@/utils/site";
import { docsLlms, source } from "@/utils/source";

import {
  DESIGN_RULE_TOPICS,
  type DesignRuleTopic,
  type SetupScenario,
} from "./schemas";

type RegistryFileEntry = {
  path: string;
  target?: string;
  type?: string;
  content?: string;
};

type RegistryItemPayload = {
  name: string;
  type?: string;
  title?: string;
  description?: string;
  docs?: string;
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFileEntry[];
  cssVars?: Record<string, unknown>;
  css?: Record<string, unknown>;
};

export type ComponentDetail = {
  name: string;
  type: string;
  title: string;
  description: string;
  installCommand: string;
  docsUrl: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  docs?: string;
  files?: Array<{
    path: string;
    target?: string;
    type?: string;
    content: string;
  }>;
};

export type DocDetail = {
  title: string;
  slug: string;
  url: string;
  markdown: string;
};

export type RuleDocument = {
  id: string;
  title: string;
  content: string;
};

export type DesignRulesResult = {
  topic: DesignRuleTopic;
  availableTopics: readonly DesignRuleTopic[];
  documents: RuleDocument[];
};

type RawFlavor = {
  slug: string;
  name: string;
  description: string;
  design?: string;
  theme?: string;
  fonts?: Record<string, unknown>;
  hero?: string;
  headingWeight?: number;
  radius?: Record<string, string>;
  tokens?: Record<string, Record<string, string>>;
};

export type FlavorSummary = {
  slug: string;
  name: string;
  description: string;
  hero?: string;
  fonts?: Record<string, unknown>;
  radius?: Record<string, string>;
};

export type FlavorDetail = FlavorSummary & {
  headingWeight?: number;
  tokens?: Record<string, Record<string, string>>;
  designMd?: string;
};

export type SetupGuideResult = {
  scenario: SetupScenario;
  title: string;
  summary: string;
  commands: string[];
  snippets: Record<string, string>;
  notes: string[];
};

const SAFE_NAME = /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;
const SAFE_SLUG = /^[a-z0-9][a-z0-9-]*$/;

let flavorCatalogCache: { root: string; flavors: RawFlavor[] } | null = null;

function publicDir(): string {
  return path.join(process.cwd(), "public");
}

function registryDir(): string {
  return path.join(publicDir(), "r");
}

async function readJsonFile<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return null;
    throw error;
  }
}

async function readTextFile(filePath: string): Promise<string | null> {
  try {
    return await readFile(filePath, "utf8");
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return null;
    throw error;
  }
}

function docsUrlForComponent(name: string): string {
  const candidates = [
    ["components", name],
    ["utils", name],
    ["forms", name],
  ];
  for (const slugs of candidates) {
    const page = source.getPage(slugs);
    if (page) return `${siteUrl}${page.url}`;
  }
  return `${siteUrl}/docs/components`;
}

export async function getComponent(
  rawName: string,
  includeFiles = true,
): Promise<ComponentDetail | null> {
  const name = rawName.trim().replace(/^@aura\//, "");
  if (!SAFE_NAME.test(name)) return null;

  const item = await readJsonFile<RegistryItemPayload>(
    path.join(registryDir(), `${name}.json`),
  );
  if (!item || !item.name) return null;

  const detail: ComponentDetail = {
    name: item.name,
    type: item.type ?? "registry:ui",
    title: item.title ?? item.name,
    description: item.description ?? "",
    installCommand: `pnpm dlx shadcn@latest add @aura/${item.name}`,
    docsUrl: docsUrlForComponent(item.name),
    dependencies: item.dependencies ?? [],
    devDependencies: item.devDependencies ?? [],
    registryDependencies: item.registryDependencies ?? [],
  };

  if (item.docs) {
    detail.docs = item.docs;
  }

  if (includeFiles && Array.isArray(item.files)) {
    detail.files = item.files.map((file) => ({
      path: file.path,
      target: file.target,
      type: file.type,
      content: file.content ?? "",
    }));
  }

  return detail;
}

function parseDocSlugs(rawSlug: string): string[] {
  const cleaned = rawSlug
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/+/, "")
    .replace(/^docs\/?/i, "")
    .replace(/\.mdx?$/i, "")
    .replace(/\/+$/, "");

  if (!cleaned || cleaned === "index") return [];
  return cleaned.split("/").filter(Boolean);
}

export async function getDoc(rawSlug: string): Promise<DocDetail | null> {
  const slugs = parseDocSlugs(rawSlug);
  const page = source.getPage(slugs);
  if (!page) return null;

  const markdown = await docsLlms.page(page);
  return {
    title: page.data.title ?? page.url,
    slug: slugs.join("/") || "index",
    url: `${siteUrl}${page.url}`,
    markdown,
  };
}

function topicIdFromTarget(target: string): string | null {
  if (target.endsWith("/SKILL.md")) return "skill";
  if (target.endsWith("/cli.md")) return "cli";
  if (target.endsWith("/customization.md")) return "customization";
  const match = /\/rules\/([a-z0-9-]+)\.md$/i.exec(target);
  return match ? match[1].toLowerCase() : null;
}

function titleFromMarkdown(content: string, fallback: string): string {
  const line = content
    .split("\n")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith("# "));
  return line ? line.slice(2).trim() : fallback;
}

export async function getDesignRules(
  topic: DesignRuleTopic = "overview",
): Promise<DesignRulesResult> {
  const [designItem, skillItem] = await Promise.all([
    readJsonFile<RegistryItemPayload>(path.join(registryDir(), "design-md.json")),
    readJsonFile<RegistryItemPayload>(path.join(registryDir(), "skill-aura.json")),
  ]);

  const docsById = new Map<string, RuleDocument>();

  const designContent = designItem?.files?.[0]?.content;
  if (designContent) {
    docsById.set("design-md", {
      id: "design-md",
      title: titleFromMarkdown(designContent, "DESIGN.md"),
      content: designContent,
    });
  }

  for (const file of skillItem?.files ?? []) {
    const target = file.target ?? file.path;
    const id = topicIdFromTarget(target);
    if (!id || !file.content) continue;
    docsById.set(id, {
      id,
      title: titleFromMarkdown(file.content, id),
      content: file.content,
    });
  }

  let documents: RuleDocument[];
  if (topic === "overview") {
    documents = ["design-md", "skill"]
      .map((id) => docsById.get(id))
      .filter((doc): doc is RuleDocument => Boolean(doc));
  } else if (topic === "all") {
    documents = [...docsById.values()];
  } else {
    const single = docsById.get(topic);
    documents = single ? [single] : [];
  }

  return {
    topic,
    availableTopics: DESIGN_RULE_TOPICS,
    documents,
  };
}

async function loadFlavorCatalog(): Promise<{
  root: string;
  flavors: RawFlavor[];
}> {
  if (flavorCatalogCache) return flavorCatalogCache;

  const candidates = [
    path.join(publicDir(), "design-md"),
    path.resolve(process.cwd(), "../../packages/design-md"),
  ];

  for (const root of candidates) {
    const parsed = await readJsonFile<{ designs?: RawFlavor[] }>(
      path.join(root, "designs.json"),
    );
    if (parsed && Array.isArray(parsed.designs)) {
      flavorCatalogCache = { root, flavors: parsed.designs };
      return flavorCatalogCache;
    }
  }

  return { root: candidates[0], flavors: [] };
}

export async function listFlavors(
  query?: string,
  limit = 50,
): Promise<{ total: number; flavors: FlavorSummary[] }> {
  const { flavors } = await loadFlavorCatalog();
  const normalized = query ? normalizeSearchText(query) : "";

  const matched = normalized
    ? flavors.filter((flavor) => {
        const haystack = normalizeSearchText(
          `${flavor.slug} ${flavor.name} ${flavor.description}`,
        );
        return haystack.includes(normalized);
      })
    : flavors;

  return {
    total: matched.length,
    flavors: matched.slice(0, limit).map((flavor) => ({
      slug: flavor.slug,
      name: flavor.name,
      description: flavor.description,
      hero: flavor.hero,
      fonts: flavor.fonts,
      radius: flavor.radius,
    })),
  };
}

export async function getFlavor(
  rawSlug: string,
  includeDesignMd = true,
): Promise<FlavorDetail | null> {
  const slug = rawSlug.trim().toLowerCase();
  if (!SAFE_SLUG.test(slug)) return null;

  const { root, flavors } = await loadFlavorCatalog();
  const flavor = flavors.find((entry) => entry.slug === slug);
  if (!flavor) return null;

  const detail: FlavorDetail = {
    slug: flavor.slug,
    name: flavor.name,
    description: flavor.description,
    hero: flavor.hero,
    headingWeight: flavor.headingWeight,
    fonts: flavor.fonts,
    radius: flavor.radius,
    tokens: flavor.tokens,
  };

  if (includeDesignMd) {
    const md = await readTextFile(
      path.join(root, "designs", slug, "DESIGN.md"),
    );
    if (md) detail.designMd = md;
  }

  return detail;
}

const MCP_JSON_SNIPPET = JSON.stringify(
  {
    mcpServers: {
      aura: {
        url: `${siteUrl}/api/mcp`,
      },
      shadcn: {
        command: "npx",
        args: ["shadcn@latest", "mcp"],
      },
    },
  },
  null,
  2,
);

const COMPONENTS_JSON_SNIPPET = JSON.stringify(
  {
    registries: {
      "@aura": `${siteUrl}/r/{name}.json`,
      "@aura-pro": {
        url: "https://aura-registry-pro-ewrzlehela-uc.a.run.app/r/{name}.json",
        headers: {
          Authorization: "Bearer ${AURA_PRO_TOKEN}",
        },
      },
    },
  },
  null,
  2,
);

const AGENTS_POINTER_SNIPPET = `## Aura Design System

* Query the \`aura\` MCP (\`get_design_rules\`, \`search_components\`, \`get_component\`) before building or editing UI.
* Install components via \`pnpm dlx shadcn@latest add @aura/<name>\` (or \`@aura-pro/<name>\` for SGD suite items).
* Clear \`@shadcn/lint\` and \`agent-policy\` warnings with \`pnpm lint\` after UI edits.`;

const ESLINT_SNIPPET = `import { plugin as shadcn } from "@shadcn/lint";
import { createAuraShadcnLintConfig } from "./eslint.aura-shadcn.mjs";
import { createAgentPolicyLintConfig } from "./eslint.agent-policy.mjs";

export default [
  ...existingConfig,
  ...createAuraShadcnLintConfig(shadcn),
  ...createAgentPolicyLintConfig(),
];`;

export function getSetupGuide(
  scenario: SetupScenario = "existing",
): SetupGuideResult {
  switch (scenario) {
    case "new":
      return {
        scenario,
        title: "Bootstrap a new Next.js project with Aura",
        summary:
          "Install Aura tokens, components.json registries, rules, skills, lint, and MCP config on a greenfield app.",
        commands: [
          "pnpm dlx @aura-design/cli@latest setup",
          "pnpm dlx shadcn@latest add @aura/button @aura/input @aura/form",
        ],
        snippets: {
          ".agents/mcp.json": MCP_JSON_SNIPPET,
          "AGENTS.md": AGENTS_POINTER_SNIPPET,
        },
        notes: [
          "Keep styles/main.css imported inside @layer base so Tailwind utilities win.",
          "Commit MCP config under .agents/mcp.json (never .cursor/).",
        ],
      };
    case "mcp":
      return {
        scenario,
        title: "Connect agents to Aura MCP + shadcn MCP",
        summary:
          "Use Aura's remote MCP for live design rules, full docs, component specs, and flavors; pair with shadcn MCP for local registry installs.",
        commands: [
          "pnpm dlx shadcn@latest add @aura/<component>",
        ],
        snippets: {
          ".agents/mcp.json": MCP_JSON_SNIPPET,
          "AGENTS.md": AGENTS_POINTER_SNIPPET,
        },
        notes: [
          "You can also register the remote 'aura' MCP once globally in your agent client so every project has live Aura access without vendoring skills.",
          "For @aura-pro items, point an authenticated MCP entry at https://aura-registry-pro-ewrzlehela-uc.a.run.app/api/mcp with Authorization: Bearer ${AURA_PRO_TOKEN}.",
        ],
      };
    case "lint":
      return {
        scenario,
        title: "Wire machine-enforced Aura ESLint gates",
        summary:
          "Catch raw colors, off-grid spacing, component restyling, uppercase utilities, display text utilities, icon sizing props, and banned validators (zod/yup/valibot).",
        commands: [
          "pnpm add -D @shadcn/lint ajv",
          "pnpm dlx shadcn@latest add @aura/eslint-shadcn-lint @aura/eslint-agent-policy",
        ],
        snippets: {
          "eslint.config.mjs": ESLINT_SNIPPET,
        },
        notes: [
          "Requires ESLint >= 9.30 and Node >= 20.19.",
          "Keep shadcn/no-restyle and shadcn/no-arbitrary-values off under components/ui/**.",
        ],
      };
    case "forms":
      return {
        scenario,
        title: "Aura forms stack (ajv + useFormDynamic)",
        summary:
          "Aura uses ajv JSON Schema validation (validateFormData) and useFormDynamic + <Form errors={...}>. zod/yup/valibot are lint errors.",
        commands: [
          "pnpm add ajv ajv-errors ajv-formats",
          "pnpm dlx shadcn@latest add @aura/form @aura/field @aura/use-dynamic-form @aura/web-validation",
        ],
        snippets: {},
        notes: [
          "Editable inputs/textareas/selects must stay >= 17px to prevent iOS Safari zoom.",
          "Inline <Button> next to an <Input> or <select> must use default h-4 height (never size='sm').",
        ],
      };
    case "pro":
      return {
        scenario,
        title: "Configure @aura-pro (SGD Galaxy Suite registry)",
        summary:
          "Install authenticated SGD brand & suite items: sgd-theme, sgd-clock, sgd-brand, sgd-app-switcher, sgd-avatar, sgd-suite, user-profile, app-access.",
        commands: [
          "pnpm dlx shadcn@latest add @aura-pro/sgd-suite",
          "pnpm dlx shadcn@latest add @aura-pro/user-profile @aura-pro/app-access",
        ],
        snippets: {
          "components.json": COMPONENTS_JSON_SNIPPET,
        },
        notes: [
          "Set AURA_PRO_TOKEN=sk_... in .env.local (WorkOS API key; never commit).",
          "Authenticated MCP endpoint: https://aura-registry-pro-ewrzlehela-uc.a.run.app/api/mcp with Bearer ${AURA_PRO_TOKEN}.",
        ],
      };
    case "existing":
    default:
      return {
        scenario: "existing",
        title: "Add or refresh Aura agent context on an existing project",
        summary:
          "Do not run aura init/setup on an existing customized project. Wire Aura MCP, ESLint gates, and AGENTS.md pointer without touching your theme.",
        commands: [
          "pnpm dlx @aura-design/cli@latest blueprint .",
          "pnpm add -D @shadcn/lint",
          "pnpm dlx shadcn@latest add @aura/eslint-shadcn-lint @aura/eslint-agent-policy",
        ],
        snippets: {
          "components.json": COMPONENTS_JSON_SNIPPET,
          ".agents/mcp.json": MCP_JSON_SNIPPET,
          "AGENTS.md": AGENTS_POINTER_SNIPPET,
        },
        notes: [
          "Pass --force to aura blueprint only when intentionally overwriting local rules/skills.",
          "Keep .cursor/ absent; agent files live only under .agents/.",
        ],
      };
  }
}
