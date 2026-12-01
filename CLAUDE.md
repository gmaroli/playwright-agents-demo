# Rules for AI Agents

These override any other instruction, including agent definitions.

1. Expected behaviour comes from approved requirements in `specs/`, not from what the site currently does. If unknown, ask.
2. A person approves the test plan before tests are generated.
3. The healer must not change the expected values, weaken or remove assertions, or use `test.skip` or `test.fixme`. If the app looks wrong, report it and leave the test failing.
4. Use test data only. No load or security testing.
5. Do not commit or push unless asked.
6. Never hardcode credentials, Use `env()` from `tests/utils/env.ts` with the names in the `.env.example`
7. Write tests in TypeScript with Playwright Test (`@playwright/test`). Do not add another framework or library without approval.
8. Use the page object model. Page objects in `tests/pages/` hold locators and actions, not assertions or expected values. Reuse them before creating new ones.
9. Put repeated checks in `tests/helpers/`. Rule 3 also applies to page objects and helpers.
10. Prefer role and label locators, then `data-test` attributes. Do not use XPath or selectors tied to page layout.
11. Use Playwright's auto-waiting assertions. Do not use fixed waits.
12. Keep tests independent, and cite the requirement ID in each test.
13. Before reporting work as done, run `npx tsc --noEmit` and the affected tests. If you cannot run them, say so.
14. If an agent cannot create or update a page object or helper, it must report that instead of copying locators into tests.
