# Sauce Demo Login Test Plan (APPROVED)

## Application Overview

**Status: APPROVED.**

Approved by: gmaroli (1-Dec-2026)

## Scope and source

- Scope: login only. Load and security testing (including brute force, lockout probing and injection) are out of scope.
- Only source of expected behaviour: `specs/login-requirements.md` (L1-L8) and the reviewer decisions recorded below. The live site was used only to learn how to perform steps (labels, controls, locators).
- Seed file: `tests/seed.spec.ts`.
- Base URL: set in `playwright.config.ts`; steps use the relative path `/`.
- Dropped during review: logout (not part of login testing), opening the products page directly while logged out (dropped for now), and dismissing a login error.

## How to read this plan

- An expected result tagged with a requirement ID, e.g. `[L1]`, restates that requirement.
- A tag such as `[L1, D1]` is a reviewer decision (see below) about how to check that requirement, or an extra check added to it.
- Scenarios 1.1 to 1.4 cover L1-L4. Scenarios 2.1 to 2.4 cover L5-L8.

## Starting state (every scenario)

A fresh browser context, logged out, with no cookies or stored data from earlier scenarios. Each scenario is independent and can run in any order.

## Test data

| Data                                 | Source                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| Valid username                       | `env("SAUCE_USERNAME")`                                                        |
| Locked-out username                  | `env("SAUCE_LOCKED_USERNAME")`                                                 |
| Password for both users              | `env("SAUCE_PASSWORD")`                                                        |
| Incorrect password                   | A made-up value that differs from `SAUCE_PASSWORD`                             |
| Unknown username (scenario 2.3 only) | A made-up value that differs from `SAUCE_USERNAME` and `SAUCE_LOCKED_USERNAME` |

Tests must read credentials with `env()` from `tests/utils/env.ts`. Never hardcode them and never take them from page content.

## Locators (how to perform and observe, not expected behaviour)

| Element        | Locator                                           |
| -------------- | ------------------------------------------------- |
| Username field | `getByRole('textbox', { name: 'Username' })`      |
| Password field | `getByRole('textbox', { name: 'Password' })`      |
| Login button   | `getByRole('button', { name: 'Login' })`          |
| Error message  | `getByRole('alert')` (also `[data-test="error"]`) |
| Products list  | `locator('[data-test="inventory-list"]')`         |
| Product entry  | `locator('[data-test="inventory-item"]')`         |
| Menu button    | `getByRole('button', { name: 'Open Menu' })`      |
| Logout option  | `locator('[data-test="logout-sidebar-link"]')`    |

## Reviewer decisions

| ID | Applies to | Decision |
| --- | --- | --- |
| D1 | L1 | "Reaches the products list" means the list is visible and contains at least one product entry. No particular URL, title, product count or product names are checked. |
| D2 | L1 | Extra check: no error message is displayed after a valid login. |
| D3 | L2-L8 | "Not logged in" means all of the following, checked after the error message has appeared: the products list is not displayed; the user is still on the login page (username field, password field and Login button available); neither the menu button nor a logout option is displayed. For L3 this is an extra check, as L3 describes only the error. |
| D4 | L2, L7 | "Clear error message": automation checks that the message is visible and non-empty. Exact wording is not checked. The message need not name the password or say what to do next. The current wording is accepted for L2, although better wording would be preferred. |
| D5 | L3, L6 | "Username is required": the error text contains both "username" and "required", ignoring case. For L6 the message need not mention the password. |
| D6 | L5 | "Password is required": the error text contains both "password" and "required", ignoring case. |
| D7 | L4, L8 | "Told that their account is locked": automation checks that the error text contains "locked", ignoring case. The word "account" is not mandatory if a reviewer agrees the meaning is the same. |
| D8 | L2-L8 | Message review: the test records the message text in the test report. A reviewer reads it, and an unclear message is a failure against the requirement. The automated test may still pass, so the report must be read. |
| D9 | L3 | Test design: the password field is filled in, so that the username is the only missing value. |

## Test Scenarios

### 1. Login - requirements L1 to L4

**Seed:** `tests/seed.spec.ts`

#### 1.1. Valid user reaches the products list (L1)

**File:** `tests/login/valid-login.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter `env("SAUCE_USERNAME")` in the Username field.
3. Enter `env("SAUCE_PASSWORD")` in the Password field.
4. Click the Login button.


    - expect: [L1] The user reaches the products list.
    - expect: [L1, D1] The products list is visible and contains at least one product entry.
    - expect: [L1, D2] No error message is displayed.
    - expect: Success criteria [L1, D1, D2]: the products list is visible with at least one product entry, and no error message is displayed.
    - expect: Failure conditions [L1, D1, D2]: the products list is not visible, or it is empty, or an error message is displayed.

#### 1.2. Incorrect password is refused with a clear error message (L2)

**File:** `tests/login/incorrect-password.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter `env("SAUCE_USERNAME")` in the Username field.
3. Enter a made-up password that differs from `SAUCE_PASSWORD` in the Password field.
4. Click the Login button.


    - expect: [L2] The user is not allowed to log in.
    - expect: [L2] A clear error message is shown.
    - expect: [L2, D4] The error message is visible and non-empty.
    - expect: [L2, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L2, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L2, D3, D4, D8]: login is refused and a clear error message is shown.
    - expect: Failure conditions [L2, D3, D4, D8]: any "not logged in" check fails, or no error message is shown, or the reviewer finds the message unclear.

#### 1.3. Submitting without a username says the username is required (L3)

**File:** `tests/login/missing-username.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Leave the Username field empty.
3. Enter `env("SAUCE_PASSWORD")` in the Password field (D9).
4. Click the Login button.


    - expect: [L3] An error is shown saying that the username is required.
    - expect: [L3, D5] The error text contains both "username" and "required", ignoring case.
    - expect: [L3, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L3, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L3, D3, D5, D8]: the error clearly says the username is required and the user is not logged in.
    - expect: Failure conditions [L3, D3, D5, D8]: no error is shown, or it lacks "username" or "required", or any "not logged in" check fails, or the reviewer finds the message unclear.

#### 1.4. Locked-out user cannot log in and is told the account is locked (L4)

**File:** `tests/login/locked-out-user.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter `env("SAUCE_LOCKED_USERNAME")` in the Username field.
3. Enter `env("SAUCE_PASSWORD")` in the Password field.
4. Click the Login button.


    - expect: [L4] The user cannot log in.
    - expect: [L4] The user is told that their account is locked.
    - expect: [L4, D7] A visible error message contains "locked", ignoring case.
    - expect: [L4, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L4, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L4, D3, D7, D8]: login is refused and the user is told that their account is locked.
    - expect: Failure conditions [L4, D3, D7, D8]: any "not logged in" check fails, or the message lacks "locked", or the reviewer finds the message unclear.

### 2. Login - requirements L5 to L8

**Seed:** `tests/seed.spec.ts`

#### 2.1. Submitting without a password says the password is required (L5)

**File:** `tests/login/empty-password.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter `env("SAUCE_USERNAME")` in the Username field.
3. Leave the Password field empty.
4. Click the Login button.


    - expect: [L5] The user is not allowed to log in.
    - expect: [L5] An error is shown saying that the password is required.
    - expect: [L5, D6] The error text contains both "password" and "required", ignoring case.
    - expect: [L5, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L5, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L5, D3, D6, D8]: login is refused and the error clearly says the password is required.
    - expect: Failure conditions [L5, D3, D6, D8]: any "not logged in" check fails, or no error is shown, or it lacks "password" or "required", or the reviewer finds the message unclear.

#### 2.2. Submitting with both fields empty says the username is required (L6)

**File:** `tests/login/empty-fields.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Leave the Username and Password fields empty.
3. Click the Login button.


    - expect: [L6] The user is not allowed to log in.
    - expect: [L6] An error is shown saying that the username is required.
    - expect: [L6, D5] The error text contains both "username" and "required", ignoring case.
    - expect: [L6, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L6, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L6, D3, D5, D8]: login is refused and the error clearly says the username is required.
    - expect: Failure conditions [L6, D3, D5, D8]: any "not logged in" check fails, or no error is shown, or it lacks "username" or "required", or the reviewer finds the message unclear.

#### 2.3. Unknown username is refused with a clear error message (L7)

**File:** `tests/login/unknown-username.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter a made-up username that differs from `SAUCE_USERNAME` and `SAUCE_LOCKED_USERNAME` in the Username field.
3. Enter `env("SAUCE_PASSWORD")` in the Password field.
4. Click the Login button.


    - expect: [L7] The user is not allowed to log in.
    - expect: [L7] A clear error message is shown.
    - expect: [L7, D4] The error message is visible and non-empty.
    - expect: [L7, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L7, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L7, D3, D4, D8]: login is refused and a clear error message is shown.
    - expect: Failure conditions [L7, D3, D4, D8]: any "not logged in" check fails, or no error message is shown, or the reviewer finds the message unclear.

#### 2.4. Locked-out user with an incorrect password is told the account is locked (L8)

**File:** `tests/login/locked-user-incorrect-password.spec.ts`

**Steps:**

1. Starting state: fresh browser context, logged out. Open `/`.
2. Enter `env("SAUCE_LOCKED_USERNAME")` in the Username field.
3. Enter a made-up password that differs from `SAUCE_PASSWORD` in the Password field.
4. Click the Login button once only (no repeated attempts; this is not lockout probing).


    - expect: [L8] The user cannot log in.
    - expect: [L8] The user is told that their account is locked.
    - expect: [L8, D7] A visible error message contains "locked", ignoring case.
    - expect: [L8, D3] The products list is not displayed, the user is still on the login page, and neither the menu button nor a logout option is displayed.
    - expect: [L8, D8] The message text is recorded in the test report for review.
    - expect: Success criteria [L8, D3, D7, D8]: login is refused and the user is told that their account is locked.
    - expect: Failure conditions [L8, D3, D7, D8]: any "not logged in" check fails, or the message lacks "locked", or the reviewer finds the message unclear.
