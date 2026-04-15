-- Database Validation Queries for E-Commerce Order Flow
-- Database: MySQL

-- 1. Verify Inventory Deduction
-- Ensures that the product stock decreases correctly after a successful order.
SELECT 
    p.id, 
    p.name, 
    p.stock_quantity AS current_stock,
    (SELECT quantity FROM order_items WHERE product_id = p.id AND order_id = '?') AS quantity_ordered
FROM products p
WHERE p.id = '?';


-- 2. Verify Order and Payment State
-- Ensures that orders with successful payments have 'completed' or 'processing' status.
SELECT 
    o.id AS order_id, 
    o.status AS order_status, 
    p.status AS payment_status, 
    p.transaction_id
FROM orders o
JOIN payments p ON o.id = p.order_id
WHERE o.user_id = '?' 
ORDER BY o.created_at DESC 
LIMIT 1;


-- 3. Integrity Check: Failed Payments
-- Ensures that no active/processing orders exist for failed payment attempts.
SELECT 
    o.id, 
    o.status, 
    p.amount, 
    p.error_code
FROM orders o
JOIN payments p ON o.id = p.order_id
WHERE p.status = 'failed' 
AND o.status NOT IN ('cancelled', 'payment_pending');


-- 4. Teardown: Clean up Test Data
-- Removes test orders and payments to maintain a pristine environment (State Isolation).
-- WARNING: Run only in Staging/Sandbox environments with specific test IDs.
DELETE FROM payments WHERE order_id IN (SELECT id FROM orders WHERE user_id = '?');
DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE user_id = '?');
DELETE FROM orders WHERE user_id = '?';
