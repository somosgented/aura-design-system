const CACHE_NAME = "aura-www-v1";
const PRECACHE_URLS = [
  "/offline",
  "/aura-design-192.png",
  "/aura-design-512.png",
  "/aura-design-192-maskable.png",
  "/aura-design-512-maskable.png",
];

async function precache() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(
    PRECACHE_URLS.map(async (url) => {
      const response = await fetch(url, { cache: "reload" });
      if (!response.ok) {
        throw new Error(`Failed to precache ${url}`);
      }
      await cache.put(url, response.clone());
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isNonCacheableRequest(request) {
  if (request.method !== "GET") {
    return true;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return true;
  }

  if (url.pathname.startsWith("/api/")) {
    return true;
  }

  if (
    url.pathname.startsWith("/auth/") ||
    url.pathname.startsWith("/callback") ||
    url.pathname.includes("/callback/")
  ) {
    return true;
  }

  if (request.headers.get("Next-Action") || request.headers.get("next-action")) {
    return true;
  }

  return false;
}

function isCacheableResponse(response) {
  if (!response || !response.ok) {
    return false;
  }

  if (response.headers.has("Set-Cookie")) {
    return false;
  }

  return true;
}

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/aura-design-192.png" ||
    url.pathname === "/aura-design-512.png" ||
    url.pathname === "/aura-design-192-maskable.png" ||
    url.pathname === "/aura-design-512-maskable.png"
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (isNonCacheableRequest(request)) {
    return;
  }

  const url = new URL(request.url);

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const offline = () => caches.match("/offline", { ignoreSearch: true });
        try {
          const network = fetch(request);
          const timeout = new Promise((_, reject) => {
            setTimeout(() => reject(new Error("navigate-timeout")), 2500);
          });
          return await Promise.race([network, timeout]);
        } catch {
          const cached = await offline();
          if (cached) {
            return cached;
          }
          return Response.error();
        }
      })(),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          return cached;
        }

        return fetch(request).then((response) => {
          if (!isCacheableResponse(response)) {
            return response;
          }

          const copy = response.clone();
          void caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        });
      }),
    );
  }
});
