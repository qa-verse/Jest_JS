# Jest Integration Tests

This repo is a straightforward Jest harness pointed at the AutomationExercise public API. The goal is to keep everything easy to skim and run: an Axios client under `src/clients` plus a single Jest suite in `tests/integration`.

## Project layout

- `config/` – framework settings and Jest hooks.
- `src/clients/` – API wrappers (currently just `userClient.js`).
- `tests/integration/` – Jest specs.
- `reports/` – JUnit XML artifact from Jest.

## Getting started

1. Install Node 18 or later.
2. Run `npm install`.
3. Create a `.env` file with the API host, credentials, and product values you care about.
4. Execute `npm run test:integration`. `npm test` and `npm run test:watch` share the same config.

Linting (`npm run lint`) and formatting (`npm run format`) help keep the project tidy but are optional for casual runs.

## Environment variables

`config/framework.config.js` loads every setting from the environment so you rarely need to touch code when URLs or credentials change. Useful keys include:

- `API_BASE_URL` (defaults to `https://automationexercise.com/api`)
- `DEFAULT_TIMEOUT_MS` (defaults to `30000`)
- `REPORT_DIR` (defaults to `reports`)
- `TEST_EMAIL`, `TEST_PASSWORD`, `DELETE_ACCOUNT_*`, `PRODUCT_ID`, `SEARCH_TERM`, `RANDOM_SEARCH_PREFIX`, etc.

## Updating tests

1. Extend `src/clients/userClient.js` if you need another endpoint.
2. Drop a new `test()` block into `tests/integration/__tests__/userApi.spec.js`.
3. Run `npm run test:integration` to confirm the flow still passes.

## QA approach

- Assert API contracts (`responseCode`, expected payload shape) instead of checking `null`/`undefined`.
- Keep deterministic negative tests (unknown email, invalid delete/update payloads) to validate error handling.
- Prefer low side-effect checks against public APIs. If you add mutating tests, isolate data with unique emails and clean up afterward.
- The AutomationExercise API expects form-encoded payloads for write/verification endpoints (`createAccount`, `verifyLogin`, `updateAccount`, `deleteAccount`, `searchProduct`).

## CI

The old GitHub Actions workflow was removed. Hook it into your own pipeline by calling `npm run test:integration` and collecting `reports/jest-junit.xml`.

## License

MIT.

