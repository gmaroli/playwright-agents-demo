// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";

test.describe("Login - requirements L1 to L4", () => {
  test("Locked-out user cannot log in and is told the account is locked (L4)", async ({
    page,
  }) => {
    const usernameField = page.getByRole("textbox", { name: "Username" });
    const passwordField = page.getByRole("textbox", { name: "Password" });
    const loginButton = page.getByRole("button", { name: "Login" });

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await page.goto("/");

    // 2. Enter `env("SAUCE_LOCKED_USERNAME")` in the Username field.
    await usernameField.fill(env("SAUCE_LOCKED_USERNAME"));

    // 3. Enter `env("SAUCE_PASSWORD")` in the Password field.
    await passwordField.fill(env("SAUCE_PASSWORD"));

    // 4. Click the Login button.
    await loginButton.click();

    // [L4, D7] The error message is visible.
    const errorMessage = page.getByRole("alert");
    await expect(errorMessage).toBeVisible();

    // [L4, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L4 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L4, D7] The error text contains "locked", ignoring case.
    await expect(errorMessage).toContainText(/locked/i);

    // [L4, D3] The products list is not displayed.
    await expect(page.locator('[data-test="inventory-list"]')).toBeHidden();

    // [L4, D3] The user is still on the login page.
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();

    // [L4, D3] Neither the menu button nor the logout option is displayed.
    await expect(
      page.getByRole("button", { name: "Open Menu" }),
    ).toBeHidden();
    await expect(
      page.locator('[data-test="logout-sidebar-link"]'),
    ).toBeHidden();
  });
});
