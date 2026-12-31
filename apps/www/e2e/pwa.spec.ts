import { expect, test } from "@playwright/test";

test.describe("installable PWA", () => {
  test("manifest includes id, scope, launch_handler, and icons", async ({
    request,
  }) => {
    const response = await request.get("/manifest.webmanifest");
    expect(response.status()).toBe(200);

    const manifest = await response.json();
    expect(manifest.id).toBe("/");
    expect(manifest.scope).toBe("/");
    expect(manifest.start_url).toBe("/");
    expect(manifest.display).toBe("standalone");
    expect(manifest.lang).toBe("es");
    expect(manifest.launch_handler).toEqual({
      client_mode: ["navigate-existing", "auto"],
    });
    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          src: "/aura-design-192.png",
          sizes: "192x192",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/aura-design-512.png",
          sizes: "512x512",
          purpose: "any",
        }),
        expect.objectContaining({
          src: "/aura-design-192-maskable.png",
          sizes: "192x192",
          purpose: "maskable",
        }),
        expect.objectContaining({
          src: "/aura-design-512-maskable.png",
          sizes: "512x512",
          purpose: "maskable",
        }),
      ]),
    );
  });

  test("service worker and offline route are reachable signed-out", async ({
    request,
  }) => {
    const sw = await request.get("/sw.js");
    expect(sw.status()).toBe(200);
    expect(sw.headers()["service-worker-allowed"]).toBe("/");
    expect(sw.headers()["cache-control"]).toContain("no-cache");

    const offline = await request.get("/offline");
    expect(offline.status()).toBe(200);
    expect(await offline.text()).toContain("Sin conexión");
  });

  test("service worker precaches offline UI and the offline route renders it", async ({
    page,
  }) => {
    await page.goto("/");

    await page.waitForFunction(async () => {
      if (!("serviceWorker" in navigator)) {
        return false;
      }
      const registration = await navigator.serviceWorker.getRegistration("/");
      return Boolean(registration?.active);
    });

    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

    const cached = await page.waitForFunction(async () => {
      const cache = await caches.open("aura-www-v1");
      const match = await cache.match("/offline");
      if (!match) {
        return null;
      }
      return match.text();
    });
    const cachedText = await cached.jsonValue();
    expect(cachedText).toContain("Sin conexión");
    expect(cachedText).toContain("Reintentar");

    await page.goto("/offline");
    await expect(
      page.getByRole("heading", { name: "Sin conexión" }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /Reintentar/ })).toBeVisible();
  });
});
