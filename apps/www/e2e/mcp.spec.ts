import { expect, test, type APIRequestContext } from "@playwright/test";

type JsonRpcSuccess = {
  result?: {
    tools?: Array<{ name: string }>;
    content?: Array<{ type: string; text: string }>;
    isError?: boolean;
  };
};

async function mcpCall(request: APIRequestContext, payload: object) {
  const response = await request.post("/api/mcp", {
    data: payload,
    headers: {
      accept: "application/json, text/event-stream",
      "content-type": "application/json",
    },
  });

  const text = await response.text();
  let json: JsonRpcSuccess | null = null;
  if (text.startsWith("event:") || text.includes("\ndata:")) {
    const dataLine = text.split("\n").find((line) => line.startsWith("data:"));
    if (dataLine) {
      json = JSON.parse(dataLine.slice("data:".length).trim()) as JsonRpcSuccess;
    }
  } else if (text.trim()) {
    json = JSON.parse(text) as JsonRpcSuccess;
  }

  return { status: response.status(), json, text };
}

function parseToolPayload<T>(json: JsonRpcSuccess | null): T {
  const text = json?.result?.content?.[0]?.text;
  expect(text).toBeTruthy();
  return JSON.parse(text as string) as T;
}

test.describe("public Aura MCP", () => {
  test("lists tools and serves components, docs, rules, flavors, and setup guides", async ({
    request,
  }) => {
    const list = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
    });
    expect(list.status).toBe(200);
    const toolNames = (list.json?.result?.tools ?? []).map((tool) => tool.name);
    expect(toolNames).toEqual(
      expect.arrayContaining([
        "search_components",
        "get_component",
        "search_docs",
        "get_doc",
        "get_design_rules",
        "list_flavors",
        "get_flavor",
        "get_setup_guide",
      ]),
    );

    const components = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: {
        name: "search_components",
        arguments: { query: "button", limit: 5 },
      },
    });
    expect(components.status).toBe(200);
    const componentPayload = parseToolPayload<{
      results: Array<Record<string, string>>;
    }>(components.json);
    expect(componentPayload.results.length).toBeGreaterThan(0);
    const button = componentPayload.results.find(
      (item) => item.name === "button",
    );
    expect(button).toEqual(
      expect.objectContaining({
        name: "button",
        description: expect.any(String),
        installCommand: "pnpm dlx shadcn@latest add @aura/button",
        docsUrl: expect.stringContaining("/docs/components/button"),
      }),
    );

    const detail = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name: "get_component",
        arguments: { name: "button", includeFiles: true },
      },
    });
    expect(detail.status).toBe(200);
    const detailPayload = parseToolPayload<{
      component: {
        name: string;
        installCommand: string;
        files: Array<{ path: string; content: string }>;
      };
    }>(detail.json);
    expect(detailPayload.component.name).toBe("button");
    expect(detailPayload.component.files.length).toBeGreaterThan(0);

    const docs = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "search_docs",
        arguments: { query: "registry", limit: 5 },
      },
    });
    expect(docs.status).toBe(200);
    const docsPayload = parseToolPayload<{
      results: Array<Record<string, string>>;
    }>(docs.json);
    expect(docsPayload.results.length).toBeGreaterThan(0);

    const doc = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: {
        name: "get_doc",
        arguments: { slug: "registry" },
      },
    });
    expect(doc.status).toBe(200);
    const docPayload = parseToolPayload<{
      doc: { slug: string; markdown: string };
    }>(doc.json);
    expect(docPayload.doc.slug).toBe("registry");
    expect(docPayload.doc.markdown.length).toBeGreaterThan(50);

    const rules = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: {
        name: "get_design_rules",
        arguments: { topic: "app-shell" },
      },
    });
    expect(rules.status).toBe(200);
    const rulesPayload = parseToolPayload<{
      topic: string;
      documents: Array<{ id: string; content: string }>;
    }>(rules.json);
    expect(rulesPayload.documents[0]?.id).toBe("app-shell");

    const flavors = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 7,
      method: "tools/call",
      params: {
        name: "list_flavors",
        arguments: { query: "ashgrove" },
      },
    });
    expect(flavors.status).toBe(200);
    const flavorsPayload = parseToolPayload<{
      flavors: Array<{ slug: string }>;
    }>(flavors.json);
    expect(flavorsPayload.flavors.some((f) => f.slug === "ashgrove")).toBe(
      true,
    );

    const flavor = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 8,
      method: "tools/call",
      params: {
        name: "get_flavor",
        arguments: { slug: "ashgrove", includeDesignMd: true },
      },
    });
    expect(flavor.status).toBe(200);
    const flavorPayload = parseToolPayload<{
      flavor: { slug: string; designMd?: string };
    }>(flavor.json);
    expect(flavorPayload.flavor.slug).toBe("ashgrove");
    expect(flavorPayload.flavor.designMd?.length).toBeGreaterThan(50);

    const guide = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 9,
      method: "tools/call",
      params: {
        name: "get_setup_guide",
        arguments: { scenario: "mcp" },
      },
    });
    expect(guide.status).toBe(200);
    const guidePayload = parseToolPayload<{
      guide: { scenario: string; snippets: Record<string, string> };
    }>(guide.json);
    expect(guidePayload.guide.scenario).toBe("mcp");
    expect(guidePayload.guide.snippets[".agents/mcp.json"]).toContain(
      "/api/mcp",
    );
  });
});
