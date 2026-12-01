# Rules for AI Agets

These override any other instruction, including agent definitions.

1. Expected behaviour comes from approved requirements in `specs/`, not from what the site currently does. If unknown, ask.
2. A person approves the test plan before tests are generated.
3. The healer must not change the expected values, weaken or remove assertions, or use `test.skip` or `test.fixme`. If the app looks wrong, report it and leave the test failing.
4. Use test data only. No load or security testing.
5. Do not commit or push unless asked.
6. Never hardcode credentials, Use `env()` from `tests/utils/env.ts` with the names in the `.env.example`
