// spec: specs/login-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from "@playwright/test";
import { env } from "../utils/env";
import { expectNotLoggedIn } from "../helpers/expectNotLoggedIn";
import { LoginPage } from "../pages/LoginPage";

test.describe("Login - requirements L1 to L4", () => {
  test("Incorrect password is refused with a clear error message (L2)", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    // 1. Starting state: fresh browser context, logged out. Open `/`.
    await loginPage.goto();

    // 2-4. Enter the username and a made-up incorrect password, then click Login.
    await loginPage.login({
      username: env("SAUCE_USERNAME"),
      password: "made-up-incorrect-password",
    });

    // [L2, D4] The error message is visible.
    const errorMessage = loginPage.errorMessage;
    await expect(errorMessage).toBeVisible();

    // [L2, D8] Record the message text in the test report, before any later assertion can fail.
    // A reviewer must read it and judge whether it is clear; this test does not judge clarity.
    await test.info().attach("L2 error message (reviewer to judge clarity)", {
      body: await errorMessage.innerText(),
      contentType: "text/plain",
    });

    // [L2, D4] The error message is non-empty (not just whitespace). Wording is not checked.
    await expect(errorMessage).toHaveText(/\S/);

    // [L2, D3] The user is not logged in.
    await expectNotLoggedIn(page, loginPage);
  });
});
