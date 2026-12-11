import { createMcpHandler } from "mcp-handler";

import {
  hasElevatedRateLimit,
  rateLimitedResponse,
  readClientIp,
  retryAfterForIp,
} from "@/lib/mcp/rate-limit";
import { registerAuraMcpTools } from "@/lib/mcp/tools";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const mcpHandler = createMcpHandler(
  (server) => {
    registerAuraMcpTools(server);
  },
  {
    serverInfo: {
      name: "aura",
      version: "0.1.0",
    },
  },
);

async function handle(request: Request): Promise<Response> {
  const ip = readClientIp(request);
  const elevated = hasElevatedRateLimit(request);
  const retryAfter = retryAfterForIp(ip, elevated);
  if (retryAfter !== null) {
    return rateLimitedResponse(retryAfter);
  }
  return mcpHandler(request);
}

export { handle as GET, handle as POST, handle as DELETE };
