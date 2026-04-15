# Test Plan: E-Commerce Checkout Flow

## 1. Introduction
This document outlines the test strategy and test cases for the "Add to Cart" and "Checkout" functionalities of the E-Commerce platform. The goal is to ensure a seamless purchasing experience for the user while maintaining data integrity on the backend.

## 2. Test Scope
- **Add to Cart**: Adding single/multiple items, updating quantities, removing items.
- **Checkout**: Shipping information, payment processing, order confirmation.

## 3. Test Environment
- **OS**: Windows / macOS
- **Browsers**: Chrome, Firefox, Safari
- **Database**: MySQL (for backend validation)

## 4. Test Cases

### 4.1 Happy Path
| TC ID | Title | Steps | Expected Result |
|-------|-------|-------|-----------------|
| HP_01 | Successful Checkout | 1. Login to account<br>2. Add a product to cart<br>3. Proceed to Checkout<br>4. Enter valid shipping & payment<br>5. Click 'Place Order' | Order is placed successfully. Order ID is displayed. Inventory is deducted. |
| HP_02 | Update Cart Quantity | 1. Add item to cart<br>2. Change quantity from 1 to 3<br>3. Verify total price | Cart total reflects the updated quantity and price. |

### 4.2 Edge Cases
| TC ID | Title | Steps | Expected Result |
|-------|-------|-------|-----------------|
| EC_01 | Max Order Quantity | 1. Add a product to cart<br>2. Set quantity to 999 (above stock)<br>3. Attempt checkout | System displays "Insufficient stock" or limits quantity to available amount. |
| EC_02 | Expired Promo Code | 1. Add item to cart<br>2. Proceed to checkout<br>3. Apply an expired coupon code | System displays "Coupon code has expired" and price remains unchanged. |

### 4.3 Negative Tests
| TC ID | Title | Steps | Expected Result |
|-------|-------|-------|-----------------|
| NT_01 | Checkout with Empty Cart | 1. Navigate to /checkout directly via URL with 0 items in cart | System redirects to home page or displays "Cart is empty". 'Place Order' is disabled. |
| NT_02 | Invalid Credit Card | 1. Navigate to payment step<br>2. Enter card number "1111 1111 1111 1111"<br>3. Submit payment | Payment is rejected with an error: "Invalid card details". No order is created. |

## 5. Exit Criteria
- 100% of Happy Path tests passed.
- All Critical/High bugs resolved.
- Database state verified for all successful transactions.
