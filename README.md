# Playwright agents demo

## Purpose

A learning demo that shows QA teams how Playwright test agents can fit into a CI pipeline, with people approving and reviewing their work. It tests login on [Sauce Demo](https://www.saucedemo.com).

The requirements in [`specs/login-requirements.md`](specs/login-requirements.md) were written for this demo. They are **not** official Sauce Demo requirements.

## Setup

You need Node.js (CI uses the current LTS release) and Git.

```bash
git clone https://github.com/gmaroli/playwright-agents-demo.git
cd playwright-agents-demo
npm ci
npx playwright install chromium
cp .env.example .env
```

Fill in `.env` with Sauce Demo's demo logins:

| Variable                | Used for                    |
| ----------------------- | --------------------------- |
| `SAUCE_USERNAME`        | Valid user                  |
| `SAUCE_LOCKED_USERNAME` | Locked-out user             |
| `SAUCE_PASSWORD`        | Password for both users     |

`.env` is ignored by Git. Never commit it.

## Running the tests

```bash
npx tsc --noEmit            # type check
npx playwright test         # all tests
npx playwright show-report  # open the last report
```

Tests run against `https://www.saucedemo.com`. Set `BASE_URL` to use another address.

**Expected result: 8 passed, 1 failed.** The failure is a known gap, described under [Results](#results).

## Workflow

| Step            | Who                | Output                                                        |
| --------------- | ------------------ | ------------------------------------------------------------- |
| 1. Requirements | Person             | [`specs/login-requirements.md`](specs/login-requirements.md) |
| 2. Plan         | Planner agent      | [`specs/login-plan.md`](specs/login-plan.md)                 |
| 3. Approve      | Person             | Decisions and approval recorded in the plan                   |
| 4. Generate     | Generator agent    | Tests in `tests/login/`                                       |
| 5. Review       | Person             | Diff, test run and error message wording checked              |
| 6. CI           | GitHub Actions     | Test results and report                                       |
| 7. Triage       | Person             | Test bug, application defect or environment problem           |
| 8. Heal         | Healer agent       | A proposed fix for a test bug, reviewed by a person           |

The agent definitions are in `.claude/agents/`. In this demo they were run locally from Claude Code, using the Playwright MCP server configured in `.mcp.json`.

## Rules for the agents

The full rules are in [`CLAUDE.md`](CLAUDE.md). In short:

- Expected behaviour comes from approved requirements, not from what the site does.
- A person approves the test plan before tests are generated.
- The healer must not change expected values, weaken or remove assertions, or skip tests.
- Use test data only. No load or security testing.
- Credentials come from environment variables.
- Follow the coding standards: Playwright Test with TypeScript, page objects, shared helpers and stable locators.

These are written instructions. They guide the agents but do not enforce anything, so review every change.

## Results

Recorded on 1 December 2026, in Chromium. The site can change, so later results may differ.

| ID  | Behaviour                                       | Result   |
| --- | ----------------------------------------------- | -------- |
| L1  | Valid user reaches the products list            | Pass     |
| L2  | Incorrect password is refused                   | Pass     |
| L3  | Missing username is reported                    | Pass     |
| L4  | Locked-out user is told the account is locked   | Pass     |
| L5  | Missing password is reported                    | Pass     |
| L6  | Both fields empty reports the missing username  | Pass     |
| L7  | Unknown username is refused                     | Pass     |
| L8  | Locked-out user with an incorrect password is told the account is locked | **Fail** |

The ninth test is the seed test, which checks that the site loads.

L8 fails because the site shows its general "do not match" message. See the [defect report](defects/L8-locked-user-incorrect-password.md). The test is left failing on purpose, so CI stays red until the behaviour or the approved requirement changes. Check **which** tests failed on every run, so a new failure is not mistaken for this one.

**Message review:** for L2 to L8, each test attaches the error message to the report. A person must read it. An unclear message counts as a failure even when the test passes.

## Project structure

```text
.claude/agents/       Planner, generator and healer definitions
.github/workflows/    CI workflow
defects/              Defect reports
specs/                Requirements and approved test plan
tests/helpers/        Shared checks, such as "not logged in"
tests/login/          One file per login scenario
tests/pages/          Page objects: locators and actions
tests/utils/env.ts    Reads required environment variables
tests/seed.spec.ts    Seed test used by the agents
playwright.config.ts  Playwright settings
CLAUDE.md             Rules for the agents
```

## CI setup

The workflow in [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs on pushes and pull requests to `main` or `master`. It runs the tests only. It does **not** run any agent.

To use it in your own copy:

1. In your repository, go to **Settings → Secrets and variables → Actions**.
2. Add `SAUCE_USERNAME`, `SAUCE_LOCKED_USERNAME` and `SAUCE_PASSWORD` as repository secrets.
3. Push to `main` or open a pull request.

Failed tests are retried twice on CI. The HTML report is uploaded as an artifact and kept for 7 days.

> **Credential warning:** reports and traces can contain the usernames and passwords the tests typed. Secret masking in logs does not protect files inside an artifact, and in a public repository anyone signed in to GitHub can download it. This demo accepts that because the logins are public demo accounts. With real credentials, do not upload these reports publicly.

## What we learned

- **Approval added real decisions.** Review tightened the definition of "not logged in" and added requirements L5 to L8. One of them, L8, found the gap.
- **Generated tests need to be run.** The generator had no tool to run the tests it wrote.
- **Passing tests can hide mistakes.** During a manual refactor, duplicate checks and a wrong comment were found by reading the diff, not by the test run.
- **A type check is not a test.** A missing page navigation passed the type check and failed only when run.
- **The healer behaved well in two trials.** It repaired a deliberately broken locator, and left the L8 test failing and unchanged. Both ran with the project rules in place, and two runs do not guarantee future behaviour.
- **Watch for leftovers.** Agent browser processes sometimes stayed open and had to be stopped.
- **Agents see what the page shows.** Typed credentials appeared in agent tool logs and can be saved under `.playwright-mcp/`, which Git ignores.

## Limitations

- Login only, in desktop Chromium only.
- Demo requirements, not official ones.
- No load or security testing.
- The healer has only been run locally. Running it in CI has not been set up or tested.
- No linting, and CI does not run the type check.
- Tests depend on a public website that this project does not control.
