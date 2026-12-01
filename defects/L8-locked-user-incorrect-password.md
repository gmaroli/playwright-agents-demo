# Locked-out user with an incorrect password isn't told the account is locked

**Severity:** Medium

**Requirement:** L8: "A locked-out user with an incorrect password cannot login and is told that their account is locked"

**Environment:** `https://www.saucedemo.com`, Chromium (Playwright), 1 December 2026

## Steps to reproduce

1. Open `/` in a fresh, logged-out browser.
2. Enter the value of `SAUCE_LOCKED_USERNAME` as the username.
3. Enter a made-up password that differs from `SAUCE_PASSWORD`.
4. Click **Login** once.

## Expected

Login is refused, and an error says the account is locked. The automated check is that the message contains "locked", ignoring case.

## Actual

The error reads "Epic sadface: Username and password do not match any user in this service". It doesn't mention that the account is locked.

## Impact

A locked-out user who mistypes their password isn't told the account is locked, so they may keep trying.

## Evidence

- Test: `tests/login/locked-user-incorrect-password.spec.ts` (commit `9d10cb0`)
- The test fails at the "locked" check. The message is attached to the Playwright report.

## Notes

- The "not logged in" (D3) checks come after the failing check, so the test didn't run them. A page snapshot during test generation showed the login form, with no products list or menu.
- L8 is a demo requirement for this project, not an official Sauce Demo requirement.
- Showing the same message for any wrong password may be intentional, to avoid revealing account status. This hasn't been confirmed. If it's the preferred behaviour, L8 should be changed through requirement approval, not by changing the test.
