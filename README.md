# Playwright + TypeScript Study Project

This is a personal study project for learning test automation with Playwright and TypeScript. I work as a QA Analyst with experience in manual, exploratory, and API testing, and I am using this repository to practice end-to-end automation. Work in progress.

## What is covered

The tests in `e2e/example.spec.ts` run against [Sauce Demo](https://www.saucedemo.com/) and currently cover:

- Successful login followed by a complete purchase flow: adding an item to the cart, filling in the checkout form, finishing the order, and checking the thank-you message.
- Login attempt with both the username and password invalid, checking the error message.
- Login attempt with only the password invalid, checking the error message.
- Login attempt with only the username invalid, checking the error message.

## How to run

```bash
npm install
npx playwright install
npx playwright test
```

There is no test script in `package.json` yet, so the tests are run directly with the Playwright CLI. The configuration in `playwright.config.ts` points `testDir` to `./e2e` and runs the tests on Chromium, Firefox, and WebKit.

## Notes

- The comments in the code are study notes explaining what each line does.
- `tests/example.spec.ts` contains an earlier version of the successful login and purchase flow; the current configuration runs the tests in `e2e/`.
- Next steps: add more scenarios, try Page Objects, and explore test reports.
- This is a learning project, not a production framework, and coverage is still small.
