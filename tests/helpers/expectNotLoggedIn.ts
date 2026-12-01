import { expect, type Page } from "@playwright/test";
import type { LoginPage } from "../pages/LoginPage";

// Decision D3 in specs/login-plan.md: what "not logged in" means.
// Call this after the error message has appeared.
// Shared by every failed-login test: do not weaken or remove any check (CLAUDE.md rule 3).
export async function expectNotLoggedIn(page: Page, loginPage: LoginPage) {
  // The products list is not displayed.
  await expect(page.locator('[data-test="inventory-list"]')).toBeHidden();

  // The user is still on the login page.
  await expect(loginPage.usernameField).toBeVisible();
  await expect(loginPage.passwordField).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();

  // Neither the menu button nor the logout option is displayed.
  await expect(page.getByRole("button", { name: "Open Menu" })).toBeHidden();
  await expect(
    page.locator('[data-test="logout-sidebar-link"]'),
  ).toBeHidden();
}
