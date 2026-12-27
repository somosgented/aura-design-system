import { expect, test } from "@playwright/test";

test("Quick start copies the prompt for the selected project", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Quick start" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Quick start" });
  await expect(dialog.getByRole("tabpanel")).toContainText("@latest init");
  await dialog.getByRole("tab", { name: "Existing app" }).click();
  await dialog.getByRole("button", { name: "Copy prompt" }).click();
  await expect(dialog.getByText("Copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "@aura-design/cli@latest setup",
  );
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await dialog.getByRole("link", { name: "Read the full guide" }).click();
  await expect(page).toHaveURL(/\/docs\/quick-start$/);
  await expect(
    page.getByRole("heading", { name: "Quick Start", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".sgd-clock-trigger")).toHaveCount(1);
});

test("the home example responds to controls and the clock changes the artwork", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Create a custom palette")).toHaveCount(0);
  await page.getByRole("button", { name: "pill", exact: true }).click();
  await page.getByRole("switch", { name: "Show icon" }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.locator("main pre code")).toHaveText(
    '<Button variant="pill"> Saved </Button>',
  );
  const clock = page.locator(".sgd-clock-trigger");
  await expect(clock).toHaveCount(1);
  await clock.click();
  for (const [label, phase] of [
    ["Morning", "manana"],
    ["Afternoon", "tarde"],
    ["Sunset", "sunset"],
    ["Night", "noche"],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-phase", phase);
    await expect(page.locator(".home-island")).toHaveCSS(
      "background-image",
      new RegExp(`isl-${phase}`),
    );
  }
});

test("the mobile menu leads to Quick start with a single header clock", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await expect(page.locator(".sgd-clock-trigger")).toHaveCount(1);
  await menu.getByRole("link", { name: "Quick start" }).click();
  await expect(page).toHaveURL(/\/docs\/quick-start$/);
  await expect(menu).toBeHidden();
  await expect(page.locator(".sgd-clock-trigger")).toHaveCount(1);
});
