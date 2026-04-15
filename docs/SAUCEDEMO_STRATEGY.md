# SauceDemo Testing Strategy

## Overview
This project utilizes **SauceDemo** (`https://www.saucedemo.com/`) as the target environment for end-to-end (E2E) verification. SauceDemo is the industry-standard "Swag Labs" testing sandbox provided by Sauce Labs to demonstrate automation best practices.

## Why SauceDemo?
Using SauceDemo for a QA portfolio project provides several advantages:
- **Public & Reliable**: No private VPN or local backend required.
- **Predictable State**: The standard user flow is well-documented and consistent.
- **Accessibility-First Design**: The UI provides clear labels and placeholders, allowing for robust, non-brittle locators.

## Mapping Test Plan to SauceDemo

| Requirement (from `TEST_PLAN.md`) | SauceDemo Implementation |
| :--- | :--- |
| **Happy Path: Successful Checkout** | `smoke-test.spec.js` executes the full flow: Login -> Add to Cart -> Checkout Information -> Finish. |
| **Edge Case: Max Order Quantity** | Verified manual flow for adding multiple items to the cart. |
| **Negative Test: Invalid Login** | Automated/Manual verification that incorrect credentials trigger the error message: `Epic sadface: Username and password do not match any user in this service`. |

## Automation Standards Applied
- **Locators**: Accessibility-first `getByPlaceholder` and `getByRole` are used for login and checkout fields.
- **Reliability**: `data-test` attributes (e.g., `data-test="add-to-cart-sauce-labs-backpack"`) are used where accessibility-first roles might be ambiguous (e.g., multiple "Add to cart" buttons).
- **Web-First Assertions**: Playwright's `await expect()` is used to ensure the UI is ready before proceeding, avoiding flaky hardcoded waits.

## How to execute tests
1. Navigate to the `automation/` folder.
2. Run `npm install`.
3. Run `npx playwright test`.
