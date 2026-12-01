import { test, expect } from "@playwright/test";

test.describe("Setup", () => {
  test("seed", async ({ page }) => {
    // Setup check only: the site loads.
    const resopnse = await page.goto("/");
    expect(resopnse?.ok()).toBe(true);
  });
});
