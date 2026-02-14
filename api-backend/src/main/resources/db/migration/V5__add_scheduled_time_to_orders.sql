-- V5: Add scheduled_time and client_name to orders table
ALTER TABLE orders ADD COLUMN IF NOT EXISTS scheduled_time TIMESTAMP;

ALTER TABLE orders ADD COLUMN IF NOT EXISTS client_name VARCHAR(255);

-- Index for faster availability queries
CREATE INDEX IF NOT EXISTS idx_orders_scheduled_time ON orders (scheduled_time);