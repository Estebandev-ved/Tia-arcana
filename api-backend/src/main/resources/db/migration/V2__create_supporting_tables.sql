-- ============================================
-- V2: Crear tablas de soporte
-- ============================================
-- Tablas: resources, testimonials, coupons, availability_slots
-- Descripción: Tablas complementarias del negocio
-- ============================================

-- Tabla de recursos (PDFs, Videos, etc.)
CREATE TABLE resources (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255),
    file_url VARCHAR(500),
    type VARCHAR(50) NOT NULL,
    upload_date TIMESTAMP,
    user_id BIGINT,
    CONSTRAINT fk_resources_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
    CONSTRAINT chk_type CHECK (
        type IN ('PDF', 'VIDEO', 'AUDIO')
    )
);

-- Índice para búsqueda por usuario
CREATE INDEX idx_resources_user ON resources (user_id);

CREATE INDEX idx_resources_type ON resources(type);

-- Tabla de testimonios
CREATE TABLE testimonials (
    id BIGSERIAL PRIMARY KEY,
    client_name VARCHAR(255),
    content TEXT NOT NULL,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índice para testimonios aprobados
CREATE INDEX idx_testimonials_approved ON testimonials (is_approved);

-- Tabla de cupones de descuento
CREATE TABLE coupons (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(100) NOT NULL UNIQUE,
    discount_percent DECIMAL(5, 2),
    expiration_date TIMESTAMP,
    active BOOLEAN DEFAULT TRUE
);

-- Índice para búsqueda por código
CREATE INDEX idx_coupons_code ON coupons (code);

CREATE INDEX idx_coupons_active ON coupons (active);

-- Tabla de slots de disponibilidad
CREATE TABLE availability_slots (
    id BIGSERIAL PRIMARY KEY,
    day_of_week VARCHAR(20) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    max_bookings INTEGER DEFAULT 1,
    CONSTRAINT chk_day_of_week CHECK (
        day_of_week IN (
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY'
        )
    )
);

-- Índice para búsqueda por día
CREATE INDEX idx_availability_day ON availability_slots (day_of_week);

CREATE INDEX idx_availability_active ON availability_slots (is_active);