# OrangeHRM Playwright E2E

End-to-end tests for the [OrangeHRM open-source demo](https://opensource-demo.orangehrmlive.com), written with Playwright and TypeScript using the Page Object Model.

This is a learning project, run against a public demo site that other people also use and that resets its data.

## What is tested

- **Login:** data-driven cases for a successful login, invalid credentials, an empty username and an empty password.
- **PIM search:** search for an employee that does not exist (expect "No Records Found"), create the employee through the API, then search again and expect to find the employee.
- **Add employee:** add an employee, then fill in personal details, contact details and emergency contacts (a serial flow).
- **Help:** the Help button opens a new tab.

## Project structure

```
fixtures/   page-object fixtures
pages/      one class per page, plus shared parts (BasePage, Header, Spinner)
tests/      spec files and the login setup (auth.setup.ts)
```

A `setup` project logs in once and saves the session to `playwright/.auth/user.json` (git-ignored). The `chromium` project reuses it, so most tests start logged in. The login tests opt out and start logged out.

## Getting started

```bash
npm install
npx playwright install chromium
```

## Running the tests

```bash
npx playwright test --project=chromium
npx playwright test --project=chromium --ui
npx playwright show-report
```

## Code checks

```bash
npm run lint
npm run typecheck
```

## CI

GitHub Actions runs the tests on every push and pull request to `main`. The HTML report is uploaded as the `playwright-report` artifact.

## Notes

- Only Chromium is configured. Firefox and WebKit are not set up to reuse the saved login.
- The demo site can be slow, and its data is shared and cleared regularly.
