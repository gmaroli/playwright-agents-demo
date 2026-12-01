// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";
import { expectNotLoggedIn } from "../helpers/expectNotLoggedIn";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L1 to L4", () => {
  test("Submitting without a username says the username is required (L3)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-4. Leave the username empty, enter the password (D9), then click Login.
    await loginPage.login({ password: env("SAUCE_PASSWORD") });

    // [L3] The error message is visible.
    const errorMessage = loginPage.errorMessage;
    await expect(errorMessage).toBeVisible();

    // [L3, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L3 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L3, D5] The error text contains "username", ignoring case.
    await expect(errorMessage).toContainText(/username/i);

    // [L3, D5] The error text contains "required", ignoring case.
    await expect(errorMessage).toContainText(/required/i);

    // [L3, D3] The user is not logged in.
    await expectNotLoggedIn(page, loginPage);
  });
});
