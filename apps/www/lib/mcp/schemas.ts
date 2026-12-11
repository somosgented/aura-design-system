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

export type SearchComponentsInput = {
  query: string;
  limit?: number;
};

export type SearchDocsInput = {
  query: string;
  limit?: number;
};
