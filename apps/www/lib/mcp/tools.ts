import type { McpServer } from "@modelcontextprotocol/server";
import { fromJsonSchema } from "@modelcontextprotocol/server";

import { validateFormData } from "@/utils/web-validation";

import {
  getComponent,
  getDesignRules,
  getDoc,
  getFlavor,
  getSetupGuide,
  listFlavors,
} from "./content";
import {
  getComponentInputSchema,
  getDesignRulesInputSchema,
  getDocInputSchema,
  getFlavorInputSchema,
  getSetupGuideInputSchema,
  listFlavorsInputSchema,
  searchComponentsInputSchema,
  searchDocsInputSchema,
  type GetComponentInput,
  type GetDesignRulesInput,
  type GetDocInput,
  type GetFlavorInput,
  type GetSetupGuideInput,
  type ListFlavorsInput,
  type SearchComponentsInput,
  type SearchDocsInput,
} from "./schemas";
import { searchComponents, searchDocs } from "./search";

export const AURA_MCP_TOOL_NAMES = [
  "search_components",
  "get_component",
  "search_docs",
  "get_doc",
  "get_design_rules",
  "list_flavors",
  "get_flavor",
  "get_setup_guide",
] as const;

function jsonContent(data: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(data, null, 2),
      },
    ],
  };
}

function errorContent(message: string) {
  return {
    isError: true as const,
    content: [{ type: "text" as const, text: message }],
  };
}

function validationErrorMessage(
  errors: ReturnType<typeof validateFormData>["errors"],
) {
  const messages =
    errors
      ?.filter(({ keyword }) => keyword !== "if")
      .map((error) =>
        error.keyword === "errorMessage" && error.message
          ? error.message
          : `${error.instancePath || "input"} is invalid.`,
      ) ?? [];
  return messages.length > 0 ? messages.join(" ") : "Invalid input.";
}

function resolveLimit(limit: number | undefined, fallback = 10): number {
  if (typeof limit !== "number" || !Number.isFinite(limit)) return fallback;
  return Math.min(50, Math.max(1, Math.trunc(limit)));
}

export function registerAuraMcpTools(server: McpServer): void {
  server.registerTool(
    "search_components",
    {
      description:
        "Search Aura registry components by name, description, and tags. Returns name, description, install command, and docs URL.",
      inputSchema: fromJsonSchema<SearchComponentsInput>(
        searchComponentsInputSchema,
      ),
    },
    async (args) => {
      const validation = validateFormData(searchComponentsInputSchema, args);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      const input = args as SearchComponentsInput;
      try {
        const results = await searchComponents(
          input.query.trim(),
          resolveLimit(input.limit),
        );
        return jsonContent({ results });
      } catch {
        return errorContent("Could not search components.");
      }
    },
  );

  server.registerTool(
    "get_component",
    {
      description:
        "Fetch full Aura registry item details by name: dependencies, registryDependencies, install command, docs URL, and source files.",
      inputSchema: fromJsonSchema<GetComponentInput>(getComponentInputSchema),
    },
    async (args) => {
      const validation = validateFormData(getComponentInputSchema, args);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      const input = args as GetComponentInput;
      try {
        const component = await getComponent(
          input.name,
          input.includeFiles ?? true,
        );
        if (!component) {
          return errorContent(`Component "${input.name}" was not found.`);
        }
        return jsonContent({ component });
      } catch {
        return errorContent("Could not load component.");
      }
    },
  );

  server.registerTool(
    "search_docs",
    {
      description:
        "Search public Aura docs pages by title and description. Returns title, URL, and snippet.",
      inputSchema: fromJsonSchema<SearchDocsInput>(searchDocsInputSchema),
    },
    async (args) => {
      const validation = validateFormData(searchDocsInputSchema, args);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      const input = args as SearchDocsInput;
      try {
        const results = searchDocs(
          input.query.trim(),
          resolveLimit(input.limit),
        );
        return jsonContent({ results });
      } catch {
        return errorContent("Could not search docs.");
      }
    },
  );

  server.registerTool(
    "get_doc",
    {
      description:
        "Read the full markdown content of any public Aura docs page by slug or path (e.g. 'components/button', 'foundations/color', 'mcp-agent-blueprint').",
      inputSchema: fromJsonSchema<GetDocInput>(getDocInputSchema),
    },
    async (args) => {
      const validation = validateFormData(getDocInputSchema, args);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      const input = args as GetDocInput;
      try {
        const doc = await getDoc(input.slug);
        if (!doc) {
          return errorContent(`Docs page "${input.slug}" was not found.`);
        }
        return jsonContent({ doc });
      } catch {
        return errorContent("Could not load docs page.");
      }
    },
  );

  server.registerTool(
    "get_design_rules",
    {
      description:
        "Read Aura's live DESIGN.md, Aura SKILL.md, and topic rules (app-shell, colors, forms, icons, lint, motion, principles, spacing, surface, typography, cli, customization).",
      inputSchema: fromJsonSchema<GetDesignRulesInput>(
        getDesignRulesInputSchema,
      ),
    },
    async (args) => {
      const payload = (args ?? {}) as GetDesignRulesInput;
      const validation = validateFormData(getDesignRulesInputSchema, payload);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      try {
        const result = await getDesignRules(payload.topic ?? "overview");
        return jsonContent(result);
      } catch {
        return errorContent("Could not load Aura design rules.");
      }
    },
  );

  server.registerTool(
    "list_flavors",
    {
      description:
        "List available Aura DESIGN.md flavors (color/font/radius themes) with optional query filtering.",
      inputSchema: fromJsonSchema<ListFlavorsInput>(listFlavorsInputSchema),
    },
    async (args) => {
      const payload = (args ?? {}) as ListFlavorsInput;
      const validation = validateFormData(listFlavorsInputSchema, payload);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      try {
        const result = await listFlavors(
          payload.query?.trim(),
          resolveLimit(payload.limit, 50),
        );
        return jsonContent(result);
      } catch {
        return errorContent("Could not list Aura flavors.");
      }
    },
  );

  server.registerTool(
    "get_flavor",
    {
      description:
        "Fetch a specific Aura DESIGN.md flavor by slug, including its light/dark tokens, typography, radii, and full DESIGN.md.",
      inputSchema: fromJsonSchema<GetFlavorInput>(getFlavorInputSchema),
    },
    async (args) => {
      const validation = validateFormData(getFlavorInputSchema, args);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      const input = args as GetFlavorInput;
      try {
        const flavor = await getFlavor(
          input.slug,
          input.includeDesignMd ?? true,
        );
        if (!flavor) {
          return errorContent(`Flavor "${input.slug}" was not found.`);
        }
        return jsonContent({ flavor });
      } catch {
        return errorContent("Could not load Aura flavor.");
      }
    },
  );

  server.registerTool(
    "get_setup_guide",
    {
      description:
        "Return concise commands and config snippets to configure Aura in a consumer project ('existing', 'new', 'mcp', 'lint', 'forms', or 'pro').",
      inputSchema: fromJsonSchema<GetSetupGuideInput>(getSetupGuideInputSchema),
    },
    async (args) => {
      const payload = (args ?? {}) as GetSetupGuideInput;
      const validation = validateFormData(getSetupGuideInputSchema, payload);
      if (!validation.isValid) {
        return errorContent(validationErrorMessage(validation.errors));
      }

      return jsonContent({
        guide: getSetupGuide(payload.scenario ?? "existing"),
      });
    },
  );
}
