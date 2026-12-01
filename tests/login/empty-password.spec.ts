// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";
import { expectNotLoggedIn } from "../helpers/expectNotLoggedIn";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L5 to L8", () => {
  test("Submitting without a password says the password is required (L5)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-4. Enter the username, leave the password empty, then click Login.
    await loginPage.login({ username: env("SAUCE_USERNAME") });

    // [L5] The error message is visible.
    const errorMessage = loginPage.errorMessage;
    await expect(errorMessage).toBeVisible();

    // [L5, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L5 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L5, D6] The error text contains "password", ignoring case.
    await expect(errorMessage).toContainText(/password/i);

    // [L5, D6] The error text contains "required", ignoring case.
    await expect(errorMessage).toContainText(/required/i);

    // [L5, D3] The user is not logged in.
    await expectNotLoggedIn(page, loginPage);
  });
});
