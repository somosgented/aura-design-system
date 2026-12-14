import type { McpServer } from "@modelcontextprotocol/server";
import { fromJsonSchema } from "@modelcontextprotocol/server";

import { validateFormData } from "@/utils/web-validation";

import {
  searchComponentsInputSchema,
  searchDocsInputSchema,
  type SearchComponentsInput,
  type SearchDocsInput,
} from "./schemas";
import { searchComponents, searchDocs } from "./search";

export const AURA_MCP_TOOL_NAMES = ["search_components", "search_docs"] as const;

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

function validationErrorMessage(errors: ReturnType<typeof validateFormData>["errors"]) {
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

function resolveLimit(limit: number | undefined): number {
  if (typeof limit !== "number" || !Number.isFinite(limit)) return 10;
  return Math.min(50, Math.max(1, Math.trunc(limit)));
}

export function registerAuraMcpTools(server: McpServer): void {
  server.registerTool(
    "search_components",
    {
      description:
        "Search Aura registry components by name, description, and tags. Returns name, description, install command, and docs URL.",
      inputSchema: fromJsonSchema<SearchComponentsInput>(searchComponentsInputSchema),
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
        const results = searchDocs(input.query.trim(), resolveLimit(input.limit));
        return jsonContent({ results });
      } catch {
        return errorContent("Could not search docs.");
      }
    },
  );
}
