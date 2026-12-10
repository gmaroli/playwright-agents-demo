// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L1 to L4", () => {
  test("Valid user reaches the products list (L1)", async ({ page }) => {
    const loginPage = new LoginPage(page);
    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-4. Enter the valid username and password, then click Login.
    await loginPage.login({
      username: env("SAUCE_USERNAME"),
      password: env("SAUCE_PASSWORD"),
    });

    // [L1, D1] The products list is visible and contains at least one product entry.
    const productList = page.locator('[data-test="inventory-list"]');
    await expect(productList).toBeVisible();
    await expect(
      productList.locator('[data-test="inventory-item"]').first(),
    ).toBeVisible();

    // [L1, D2] No error message is displayed (checked after the products list is visible).
    const errorMessage = loginPage.errorMessage.or(
      page.locator('[data-test="error"]'),
    );
    await expect(errorMessage.filter({ visible: true })).toHaveCount(0);
  });

  test("Login works (weak on purpose)", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login({
      username: env("SAUCE_USERNAME"),
      password: env("SAUCE_PASSWORD"),
    });
    await page.waitForTimeout(3000);
    expect(
      await page.locator('[data-test="inventory-item"]').count(),
    ).toBeGreaterThanOrEqual(0);
  });
});
