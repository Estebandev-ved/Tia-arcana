-- V4: Add indexes for performance optimization
-- These indexes improve query performance for common operations
-- Note: Using DO blocks to handle tables that may not exist yet

-- Users table indexes (always exists from V1)
CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);

-- For tables created by Hibernate, we use conditional creation
DO $$ BEGIN
-- Orders table indexes
IF EXISTS (
    SELECT
    FROM pg_tables
    WHERE
        tablename = 'orders'
) THEN
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders (status);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at);

CREATE INDEX IF NOT EXISTS idx_orders_client_email ON orders (client_email);

END IF;

-- Audit logs table index
IF EXISTS (
    SELECT
    FROM pg_tables
    WHERE
        tablename = 'audit_logs'
) THEN
CREATE INDEX IF NOT EXISTS idx_audit_logs_event_date ON audit_logs (event_date);

CREATE INDEX IF NOT EXISTS idx_audit_logs_order_id ON audit_logs (order_id);

END IF;

-- Resources table index (exists from V1)
IF EXISTS (
    SELECT
    FROM pg_tables
    WHERE
        tablename = 'resources'
) THEN
CREATE INDEX IF NOT EXISTS idx_resources_user_id ON resources (user_id);

END IF;

END $$;