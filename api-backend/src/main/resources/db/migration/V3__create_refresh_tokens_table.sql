-- V3: Create refresh_tokens table for JWT refresh token storage
CREATE TABLE refresh_tokens (
    id SERIAL PRIMARY KEY,
    token VARCHAR(500) UNIQUE NOT NULL,
    user_id INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    expiry_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast token lookup
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens (token);

-- Index for user lookup (useful for logout all devices)
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens (user_id);

-- Index for cleanup of expired tokens
CREATE INDEX idx_refresh_tokens_expiry ON refresh_tokens (expiry_date);