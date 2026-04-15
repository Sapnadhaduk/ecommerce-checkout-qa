const { test, expect } = require('@playwright/test');

/**
 * E-Commerce Smoke Test: Happy Path Checkout (SauceDemo)
 * Strategy: Validates the core business flow from Login to Order Confirmation on a live industry-standard sandbox.
 * Standards: Uses accessibility-first locators and web-first assertions.
 */

test('should complete a successful checkout flow on SauceDemo', async ({ page }) => {
  // 1. Navigate to SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // 2. Login
  // Accessibility-first: page.getByPlaceholder('Username')
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // 3. Verify Login success
  await expect(page.getByText('Products')).toBeVisible();

  // 4. Add item to cart
  // Accessibility-first: getByRole('button', { name: 'Add to cart' })
  // Note: Since there are many, we target the first one or a specific ID for reliability
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // 5. Navigate to Cart and Proceed to Checkout
  await page.locator('.shopping_cart_link').click();
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  await page.getByRole('button', { name: 'Checkout' }).click();

  // 6. Fill Shipping Details
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('90210');
  await page.getByRole('button', { name: 'Continue' }).click();

  // 7. Payment and Place Order (SauceDemo combines these steps)
  await expect(page.getByText('Payment Information')).toBeVisible();
  await page.getByRole('button', { name: 'Finish' }).click();

  // 8. Final Assertion: Order Confirmation
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await expect(page.locator('.complete-text')).toContainText('Your order has been dispatched');
});

