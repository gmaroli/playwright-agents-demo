import type { Locator, Page } from "@playwright/test";

// Locators and actions only. Expected values and assertions stay in the tests.
export class LoginPage {
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameField = page.getByRole("textbox", { name: "Username" });
    this.passwordField = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.getByRole("alert");
  }

  async goto() {
    await this.page.goto("/");
  }

  // Fills only the values given, then clicks Login once.
  // Omit a value to leave that field empty.
  async login({
    username,
    password,
  }: {
    username?: string;
    password?: string;
  }) {
    if (username !== undefined) await this.usernameField.fill(username);
    if (password !== undefined) await this.passwordField.fill(password);
    await this.loginButton.click();
  }
}
