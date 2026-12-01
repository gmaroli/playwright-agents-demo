// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";

test.describe("Login - requirements L1 to L4", () => {
  test("Valid user reaches the products list (L1)", async ({ page }) => {
    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await page.goto("/");

    // 2. Enter `env("SAUCE_USERNAME")` in the Username field.
    await page
      .getByRole("textbox", { name: "Username" })
      .fill(env("SAUCE_USERNAME"));

    // 3. Enter `env("SAUCE_PASSWORD")` in the Password field.
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(env("SAUCE_PASSWORD"));

    // 4. Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();

    // [L1, D1] The products list is visible and contains at least one product entry.
    const productList = page.locator('[data-test="inventory-list"]');
    await expect(productList).toBeVisible();
    await expect(
      productList.locator('[data-test="inventory-item"]').first(),
    ).toBeVisible();

    // [L1, D2] No error message is displayed (checked after the products list is visible).
    const errorMessage = page
      .getByRole("alert")
      .or(page.locator('[data-test="error"]'));
    await expect(errorMessage.filter({ visible: true })).toHaveCount(0);
  });
});
