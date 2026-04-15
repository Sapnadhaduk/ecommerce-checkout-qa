# Bug Reports: E-Commerce Checkout

## [BUG-001] Layout Overlap on Mobile Checkout Summary
- **Environment**: Chrome (Emulated iPhone 12), Production Sandbox
- **Severity**: High (UI/UX)
- **Status**: Open

### Steps to Reproduce
1. Open the website on a mobile device or emulated mobile view.
2. Add any item to the cart.
3. Navigate to the Checkout page.
4. Scroll down to the 'Order Summary' section.

### Expected Result
The "Place Order" button should be clearly visible and not overlapping with the footer or other elements.

### Actual Result
The "Place Order" button overlaps with the bottom navigation bar/footer, making it difficult to click.
- **Evidence**: `checkout_mobile_overlap.png` (Attached in Jira)

---

## [BUG-002] Inventory Not Restored After Failed Payment
- **Environment**: Staging v2.4, Windows 11, Edge
- **Severity**: Critical (Data Integrity)
- **Status**: Open

### Steps to Reproduce
1. Select a product with exact stock = 1.
2. Add it to the cart and proceed to checkout.
3. Enter invalid Credit Card details to trigger a "Payment Failed" error.
4. Go back to the product page and check stock level.

### Expected Result
Inventory should remain at 1 since the transaction failed.

### Actual Result
Inventory is deducted to 0. Stock is not restored upon payment failure, preventing other users from purchasing the item.
- **Evidence**: SQL Log showing `inventory_count` decreased despite `order_status` being 'payment_failed'.

---

## [BUG-003] Incorrect Tax Calculation for Zip Code 90210
- **Environment**: Production, Chrome
- **Severity**: Medium (Functional)
- **Status**: Open

### Steps to Reproduce
1. Add an item costing $100.00 to the cart.
2. Proceed to checkout and enter Zip Code: 90210 (Beverly Hills, CA).
3. Observe the Tax line item.

### Expected Result
Tax should be calculated at 9.5% ($9.50).

### Actual Result
Tax is calculated at 7.5% ($7.50). System is using the state default instead of the specific local municipality rate for this zip code.
- **Evidence**: Checkout screenshot showing incorrect tax total.
