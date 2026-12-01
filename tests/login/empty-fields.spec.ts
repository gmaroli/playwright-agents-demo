// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { expectNotLoggedIn } from "../helpers/expectNotLoggedIn";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L5 to L8", () => {
  test("Submitting with both fields empty says the username is required (L6)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-3. Leave both fields empty, then click Login.
    await loginPage.login({});

    // [L6] The error message is visible.
    const errorMessage = loginPage.errorMessage;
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

    // [L6, D3] The user is not logged in.
    await expectNotLoggedIn(page, loginPage);
  });
});
