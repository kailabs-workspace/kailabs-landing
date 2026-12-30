import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/services", "/integrations", "/cases", "/pricing", "/dashboard"] as const;

for (const route of ROUTES) {
  test(`route ${route} loads without errors and has title and description meta`, async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBe(true);

    await expect(page).toHaveTitle(/.+/);

    const description = page.locator('head meta[name="description"]');
    await expect(description).toHaveCount(1);
    const content = await description.getAttribute("content");
    expect(content?.trim().length).toBeGreaterThan(0);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}
