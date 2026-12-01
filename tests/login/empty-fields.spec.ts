// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";

test.describe("Login - requirements L5 to L8", () => {
  test("Submitting with both fields empty says the username is required (L6)", async ({
    page,
  }) => {
    const usernameField = page.getByRole("textbox", { name: "Username" });
    const passwordField = page.getByRole("textbox", { name: "Password" });
    const loginButton = page.getByRole("button", { name: "Login" });

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await page.goto("/");

    // 2. Leave the Username and Password fields empty.

    // 3. Click the Login button.
    await loginButton.click();

    // [L6] The error message is visible.
    const errorMessage = page.getByRole("alert");
    await expect(errorMessage).toBeVisible();

    // [L6, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L6 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L6, D5] The error text contains "username", ignoring case.
    await expect(errorMessage).toContainText(/username/i);

    // [L6, D5] The error text contains "required", ignoring case.
    await expect(errorMessage).toContainText(/required/i);

    // [L6, D3] The products list is not displayed.
    await expect(page.locator('[data-test="inventory-list"]')).toBeHidden();

    // [L6, D3] The user is still on the login page.
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();

    // [L6, D3] Neither the menu button nor the logout option is displayed.
    await expect(
      page.getByRole("button", { name: "Open Menu" }),
    ).toBeHidden();
    await expect(
      page.locator('[data-test="logout-sidebar-link"]'),
    ).toBeHidden();
  });
});
