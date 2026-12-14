import { expect, test, type APIRequestContext } from "@playwright/test";

type JsonRpcSuccess = {
  result?: {
    tools?: Array<{ name: string }>;
    content?: Array<{ type: string; text: string }>;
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

function parseToolPayload(json: JsonRpcSuccess | null) {
  const text = json?.result?.content?.[0]?.text;
  expect(text).toBeTruthy();
  return JSON.parse(text as string) as {
    results: Array<Record<string, string>>;
  };
}

test.describe("public Aura MCP", () => {
  test("lists tools and searches components and docs", async ({ request }) => {
    const list = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/list",
    });
    expect(list.status).toBe(200);
    const toolNames = (list.json?.result?.tools ?? []).map((tool) => tool.name);
    expect(toolNames).toEqual(
      expect.arrayContaining(["search_components", "search_docs"]),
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
    const componentPayload = parseToolPayload(components.json);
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

    const docs = await mcpCall(request, {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name: "search_docs",
        arguments: { query: "registry", limit: 5 },
      },
    });
    expect(docs.status).toBe(200);
    const docsPayload = parseToolPayload(docs.json);
    expect(docsPayload.results.length).toBeGreaterThan(0);
    expect(docsPayload.results[0]).toEqual(
      expect.objectContaining({
        title: expect.any(String),
        url: expect.stringContaining("/docs/"),
        snippet: expect.any(String),
      }),
    );
  });
});
