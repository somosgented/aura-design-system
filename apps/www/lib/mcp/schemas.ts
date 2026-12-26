export const DESIGN_RULE_TOPICS = [
  "overview",
  "all",
  "design-md",
  "skill",
  "app-shell",
  "colors",
  "forms",
  "icons",
  "lint",
  "motion",
  "principles",
  "spacing",
  "surface",
  "typography",
  "cli",
  "customization",
] as const;

export type DesignRuleTopic = (typeof DESIGN_RULE_TOPICS)[number];

export const SETUP_SCENARIOS = [
  "existing",
  "new",
  "mcp",
  "lint",
  "forms",
  "pro",
] as const;

export type SetupScenario = (typeof SETUP_SCENARIOS)[number];

export const searchComponentsInputSchema = {
  type: "object",
  additionalProperties: false,
  required: ["query"],
  properties: {
    query: {
      type: "string",
      minLength: 1,
      maxLength: 200,
      description: "Search text matched against name, description, and tags.",
    },
    limit: {
      type: "integer",
      minimum: 1,
      maximum: 50,
      default: 10,
      description: "Maximum number of components to return.",
    },
  },
} as const;

export const getComponentInputSchema = {
  type: "object",
  additionalProperties: false,
  required: ["name"],
  properties: {
    name: {
      type: "string",
      minLength: 1,
      maxLength: 120,
      description:
        "Registry item name (e.g. 'button', 'sidebar', 'form', 'data-table').",
    },
    includeFiles: {
      type: "boolean",
      default: true,
      description: "Include full source file contents from the registry JSON.",
    },
  },
} as const;

export const searchDocsInputSchema = {
  type: "object",
  additionalProperties: false,
  required: ["query"],
  properties: {
    query: {
      type: "string",
      minLength: 1,
      maxLength: 200,
      description: "Search text matched against docs titles and descriptions.",
    },
    limit: {
      type: "integer",
      minimum: 1,
      maximum: 50,
      default: 10,
      description: "Maximum number of docs pages to return.",
    },
  },
} as const;

export const getDocInputSchema = {
  type: "object",
  additionalProperties: false,
  required: ["slug"],
  properties: {
    slug: {
      type: "string",
      minLength: 1,
      maxLength: 240,
      description:
        "Docs page slug or path (e.g. 'components/button', 'foundations/color', '/docs/mcp-agent-blueprint').",
    },
  },
} as const;

export const getDesignRulesInputSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    topic: {
      type: "string",
      enum: [...DESIGN_RULE_TOPICS],
      default: "overview",
      description:
        "Rule slice to return. Defaults to 'overview' (DESIGN.md + Aura SKILL.md). Use 'all' or a focused topic like 'app-shell', 'forms', 'spacing', 'colors', 'typography', 'icons', 'lint', 'motion', 'surface'.",
    },
  },
} as const;

export const listFlavorsInputSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    query: {
      type: "string",
      maxLength: 200,
      description: "Optional filter matched against flavor slug, name, or description.",
    },
    limit: {
      type: "integer",
      minimum: 1,
      maximum: 50,
      default: 50,
      description: "Maximum number of flavors to return.",
    },
  },
} as const;

export const getFlavorInputSchema = {
  type: "object",
  additionalProperties: false,
  required: ["slug"],
  properties: {
    slug: {
      type: "string",
      minLength: 1,
      maxLength: 80,
      description: "Flavor slug from list_flavors (e.g. 'ashgrove').",
    },
    includeDesignMd: {
      type: "boolean",
      default: true,
      description: "Include the full flavor DESIGN.md markdown.",
    },
  },
} as const;

export const getSetupGuideInputSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    scenario: {
      type: "string",
      enum: [...SETUP_SCENARIOS],
      default: "existing",
      description:
        "Target setup guide: 'existing' (consumer app), 'new' (greenfield), 'mcp', 'lint', 'forms', or 'pro' (@aura-pro).",
    },
  },
} as const;

export type SearchComponentsInput = {
  query: string;
  limit?: number;
};

export type GetComponentInput = {
  name: string;
  includeFiles?: boolean;
};

export type SearchDocsInput = {
  query: string;
  limit?: number;
};

export type GetDocInput = {
  slug: string;
};

export type GetDesignRulesInput = {
  topic?: DesignRuleTopic;
};

export type ListFlavorsInput = {
  query?: string;
  limit?: number;
};

export type GetFlavorInput = {
  slug: string;
  includeDesignMd?: boolean;
};

export type GetSetupGuideInput = {
  scenario?: SetupScenario;
};
