-- ============================================
-- V3: Crear tablas del sistema
-- ============================================
-- Tablas: refresh_tokens, configurations, audit_logs
-- Descripción: Tablas de infraestructura y auditoría
-- ============================================

-- Tabla de tokens de refresco (autenticación)
CREATE TABLE refresh_tokens (
    id BIGSERIAL PRIMARY KEY,
    token VARCHAR(500) NOT NULL UNIQUE,
    user_id BIGINT NOT NULL,
    expiry_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP,
    CONSTRAINT fk_refresh_tokens_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

-- Índices para tokens
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens (token);

CREATE INDEX idx_refresh_tokens_user ON refresh_tokens (user_id);

CREATE INDEX idx_refresh_tokens_expiry ON refresh_tokens (expiry_date);

-- Tabla de configuraciones (key-value)
CREATE TABLE configurations (
    config_key VARCHAR(255) PRIMARY KEY,
    config_value TEXT
);

-- Tabla de logs de auditoría
CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT,
    previous_status VARCHAR(50),
    new_status VARCHAR(50),
    event_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    details TEXT,
    CONSTRAINT fk_audit_logs_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE
);

-- Índices para auditoría
CREATE INDEX idx_audit_logs_order ON audit_logs (order_id);

CREATE INDEX idx_audit_logs_event_date ON audit_logs (event_date);