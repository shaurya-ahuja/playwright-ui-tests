# UI Test Automation with Playwright

Automated UI tests for [the-internet.herokuapp.com](https://the-internet.herokuapp.com/), built with Playwright and TypeScript. The suite covers login, checkboxes, dropdowns, and dynamic loading, using the Page Object Model to keep selectors and test logic separate.

## Tech Stack

- Playwright Test
- TypeScript
- Node.js

## What's Covered

11 tests across 4 suites:

| Suite | File | Tests |
|---|---|---|
| Login | `tests/login.spec.ts` | Valid login, invalid username, invalid password, logout |
| Checkboxes | `tests/checkboxes.spec.ts` | Check an unchecked box, uncheck a checked box, verify state before and after |
| Dropdown | `tests/dropdown.spec.ts` | Select Option 1 and Option 2, verifying both the value and the selected text |
| Dynamic Loading | `tests/dynamic-loading.spec.ts` | Example 1 (element hidden in the DOM) and Example 2 (element added to the DOM), each waiting for loading to finish and verifying "Hello World!" |

## Project Structure

```
.
├── pages/                      # Page Object Models (selectors + actions)
│   ├── login.page.ts
│   ├── checkboxes.page.ts
│   ├── dropdown.page.ts
│   └── dynamic-loading.page.ts
├── tests/                      # Test specs (assertions)
│   ├── login.spec.ts
│   ├── checkboxes.spec.ts
│   ├── dropdown.spec.ts
│   └── dynamic-loading.spec.ts
├── playwright.config.ts        # Base URL, browser, reporter, screenshots/trace
├── tsconfig.json               # TypeScript settings for the editor
├── package.json
└── .gitignore
```

## Setup

Requires Node.js 18 or newer.

1. Install dependencies:

```bash
npm install
```

2. Install the Playwright browser:

```bash
npx playwright install chromium
```

## Running the Tests

Run everything:

```bash
npx playwright test
```

Run a single suite:

```bash
npx playwright test tests/login.spec.ts
```

Run by test name:

```bash
npx playwright test -g "invalid"
```

Watch the browser while it runs:

```bash
npx playwright test --headed
```

Open the HTML report from the last run:

```bash
npx playwright show-report
```

## Test Design

**Page Object Model.** Each page has a class under `pages/` that holds its locators and actions (like `login()` or `goto()`). The test files in `tests/` only call those methods and make assertions. If a selector on the site changes, I update it in one place instead of across every test.

**Selectors.** I used stable IDs and role-based locators where I could, for example `#username` and `getByRole('button', { name: /login/i })`. These hold up better than CSS class chains, which break when styling changes.

**Waits.** No hard-coded sleeps anywhere. Playwright's assertions like `toBeVisible()` and `toBeHidden()` auto-wait until the condition is met or they time out. The dynamic loading tests wait for the loading spinner to disappear before checking the result, and use a longer timeout there since the page takes a few seconds.

**State checks.** For checkboxes and dynamic loading, I assert the starting state before acting, not just the final state. That way the test actually proves the action caused the change instead of passing by accident.

**Config.** `baseURL` is set in `playwright.config.ts` so the tests use relative paths like `/login`. Screenshots are saved on failure and traces are recorded on retry, which makes debugging a failed run much easier.

## Test Credentials

The login tests use the public demo credentials provided by the site:
- Username: `tomsmith`
- Password: `SuperSecretPassword!`