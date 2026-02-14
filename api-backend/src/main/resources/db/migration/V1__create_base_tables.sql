-- ============================================
-- V1: Crear tablas base del sistema
-- ============================================
-- Tablas: users, services, orders, appointments
-- Descripción: Estructura principal del negocio
-- ============================================

-- Tabla de usuarios
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    CONSTRAINT chk_role CHECK (role IN ('USER', 'ADMIN'))
);

-- Índice para búsqueda por email
CREATE INDEX idx_users_email ON users (email);

-- Tabla de servicios
CREATE TABLE services (
    id BIGSERIAL PRIMARY KEY,
    internal_name VARCHAR(255),
    commercial_name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(19, 2),
    currency VARCHAR(3) DEFAULT 'COP'
);

-- Tabla de órdenes
CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    service_id BIGINT NOT NULL,
    client_email VARCHAR(255) NOT NULL,
    client_name VARCHAR(255),
    created_at TIMESTAMP NOT NULL,
    scheduled_time TIMESTAMP,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    payment_gateway_id VARCHAR(255),
    session_recorded BOOLEAN DEFAULT FALSE,
    discount_amount DECIMAL(19, 2) DEFAULT 0.0,
    applied_coupon_code VARCHAR(100),
    final_price DECIMAL(19, 2),
    CONSTRAINT fk_orders_service FOREIGN KEY (service_id) REFERENCES services (id),
    CONSTRAINT chk_status CHECK (
        status IN (
            'PENDING',
            'PAID',
            'COMPLETED',
            'CANCELLED',
            'REFUNDED'
        )
    )
);

-- Índices para órdenes
CREATE INDEX idx_orders_service ON orders (service_id);

CREATE INDEX idx_orders_email ON orders (client_email);

CREATE INDEX idx_orders_status ON orders (status);

CREATE INDEX idx_orders_created_at ON orders (created_at);

-- Tabla de citas
CREATE TABLE appointments (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL UNIQUE,
    scheduled_time TIMESTAMP NOT NULL,
    meeting_link VARCHAR(500),
    attended BOOLEAN DEFAULT FALSE,
    session_summary TEXT,
    CONSTRAINT fk_appointments_order FOREIGN KEY (order_id) REFERENCES orders (id)
);

-- Índice para búsqueda por fecha
CREATE INDEX idx_appointments_scheduled_time ON appointments (scheduled_time);