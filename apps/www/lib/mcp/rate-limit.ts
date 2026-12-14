import { timingSafeEqual } from "node:crypto";

const WINDOW_MS = 60_000;
const PUBLIC_REQUESTS_PER_WINDOW = 30;
const ELEVATED_REQUESTS_PER_WINDOW = 120;

type RateLimitWindow = {
  index: number;
  requests: Map<string, number>;
};

const runtime = globalThis as typeof globalThis & {
  auraMcpRateLimitWindow?: RateLimitWindow;
};

function readConfiguredToken(): string | undefined {
  const value = process.env.AURA_MCP_RATE_LIMIT_TOKEN;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function tokensMatch(provided: string, expected: string): boolean {
  const left = Buffer.from(provided);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function readClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function readBearerToken(request: Request): string | undefined {
  const header = request.headers.get("authorization");
  if (!header) return undefined;
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  const token = match?.[1]?.trim();
  return token && token.length > 0 ? token : undefined;
}

export function hasElevatedRateLimit(request: Request): boolean {
  const configured = readConfiguredToken();
  if (!configured) return false;
  const provided = readBearerToken(request);
  if (!provided) return false;
  return tokensMatch(provided, configured);
}

export function retryAfterForIp(
  ip: string,
  elevated: boolean,
  now = Date.now(),
): number | null {
  const limit = elevated
    ? ELEVATED_REQUESTS_PER_WINDOW
    : PUBLIC_REQUESTS_PER_WINDOW;
  const index = Math.floor(now / WINDOW_MS);
  if (runtime.auraMcpRateLimitWindow?.index !== index) {
    runtime.auraMcpRateLimitWindow = { index, requests: new Map() };
  }

  const key = `${elevated ? "e" : "p"}:${ip}`;
  const { requests } = runtime.auraMcpRateLimitWindow;
  const count = requests.get(key) ?? 0;
  if (count >= limit) {
    return Math.ceil(((index + 1) * WINDOW_MS - now) / 1000);
  }
  requests.set(key, count + 1);
  return null;
}

export function rateLimitedResponse(retryAfter: number): Response {
  return new Response(JSON.stringify({ error: "rate_limited" }), {
    status: 429,
    headers: {
      "content-type": "application/json",
      "retry-after": String(retryAfter),
    },
  });
}
