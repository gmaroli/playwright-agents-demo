// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";
import { expectNotLoggedIn } from "../helpers/expectNotLoggedIn";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L1 to L4", () => {
  test("Locked-out user cannot log in and is told the account is locked (L4)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-4. Enter the locked-out username and the password, then click Login.
    await loginPage.login({
      username: env("SAUCE_LOCKED_USERNAME"),
      password: env("SAUCE_PASSWORD"),
    });

    // [L4, D7] The error message is visible.
    const errorMessage = loginPage.errorMessage;
    await expect(errorMessage).toBeVisible();

    // [L4, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L4 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L4, D7] The error text contains "locked", ignoring case.
    await expect(errorMessage).toContainText(/locked/i);

    // [L4, D3] The user is not logged in.
    await expectNotLoggedIn(page, loginPage);
  });
});
