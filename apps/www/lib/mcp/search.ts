import { readFile } from "node:fs/promises";
import path from "node:path";

import { siteUrl } from "@/utils/site";
import { source } from "@/utils/source";
import { normalizeSearchText } from "@/utils/search-index";

export type RegistryItem = {
  name: string;
  type?: string;
  title?: string;
  description?: string;
  tags?: string[];
  categories?: string[];
};

export type ComponentSearchHit = {
  name: string;
  description: string;
  installCommand: string;
  docsUrl: string;
};

export type DocsSearchHit = {
  title: string;
  url: string;
  snippet: string;
};

const DEFAULT_LIMIT = 10;
const SNIPPET_MAX = 240;

let registryCache: RegistryItem[] | null = null;

function itemTags(item: RegistryItem): string[] {
  const tags = new Set<string>();
  if (item.type) {
    tags.add(item.type.replace(/^registry:/, ""));
  }
  for (const tag of item.tags ?? []) {
    if (tag) tags.add(tag);
  }
  for (const category of item.categories ?? []) {
    if (category) tags.add(category);
  }
  return [...tags];
}

function scoreMatch(haystack: string, query: string): number {
  if (!haystack || !query) return 0;
  if (haystack === query) return 100;
  if (haystack.startsWith(query)) return 80;
  if (haystack.includes(query)) return 50;
  const parts = query.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 0;
  const hits = parts.filter((part) => haystack.includes(part)).length;
  return hits === 0 ? 0 : (hits / parts.length) * 30;
}

async function loadRegistryItems(): Promise<RegistryItem[]> {
  if (registryCache) return registryCache;
  const filePath = path.join(process.cwd(), "public", "r", "registry.json");
  const raw = await readFile(filePath, "utf8");
  const parsed = JSON.parse(raw) as { items?: RegistryItem[] };
  registryCache = Array.isArray(parsed.items) ? parsed.items : [];
  return registryCache;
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

function installCommandFor(name: string): string {
  return `pnpm dlx shadcn@latest add @aura/${name}`;
}

export async function searchComponents(
  query: string,
  limit = DEFAULT_LIMIT,
): Promise<ComponentSearchHit[]> {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const items = await loadRegistryItems();
  const ranked: Array<{ score: number; hit: ComponentSearchHit }> = [];

  for (const item of items) {
    if (!item.name) continue;
    const tags = itemTags(item);
    const name = normalizeSearchText(item.name);
    const title = normalizeSearchText(item.title ?? "");
    const description = normalizeSearchText(item.description ?? "");
    const tagText = normalizeSearchText(tags.join(" "));
    const score =
      scoreMatch(name, normalizedQuery) * 3 +
      scoreMatch(title, normalizedQuery) * 2 +
      scoreMatch(description, normalizedQuery) +
      scoreMatch(tagText, normalizedQuery) * 1.5;
    if (score <= 0) continue;
    ranked.push({
      score,
      hit: {
        name: item.name,
        description: item.description ?? "",
        installCommand: installCommandFor(item.name),
        docsUrl: docsUrlForComponent(item.name),
      },
    });
  }

  return ranked
    .sort((a, b) => b.score - a.score || a.hit.name.localeCompare(b.hit.name))
    .slice(0, limit)
    .map(({ hit }) => hit);
}

function snippetFromPage(page: {
  data: { title?: string; description?: string };
}): string {
  const description = page.data.description?.trim();
  if (description) {
    return description.length > SNIPPET_MAX
      ? `${description.slice(0, SNIPPET_MAX - 1)}…`
      : description;
  }
  const title = page.data.title?.trim() ?? "";
  return title;
}

export function searchDocs(
  query: string,
  limit = DEFAULT_LIMIT,
): DocsSearchHit[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const ranked: Array<{ score: number; hit: DocsSearchHit }> = [];

  for (const page of source.getPages()) {
    const title = page.data.title ?? page.url;
    const description = page.data.description ?? "";
    const titleNorm = normalizeSearchText(title);
    const descriptionNorm = normalizeSearchText(description);
    const urlNorm = normalizeSearchText(page.url);
    const score =
      scoreMatch(titleNorm, normalizedQuery) * 3 +
      scoreMatch(descriptionNorm, normalizedQuery) * 2 +
      scoreMatch(urlNorm, normalizedQuery);
    if (score <= 0) continue;
    ranked.push({
      score,
      hit: {
        title,
        url: `${siteUrl}${page.url}`,
        snippet: snippetFromPage(page),
      },
    });
  }

  return ranked
    .sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title))
    .slice(0, limit)
    .map(({ hit }) => hit);
}
