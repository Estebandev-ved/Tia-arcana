-- ============================================
-- V4: Optimizaciones adicionales
-- ============================================
-- Descripción: Índices adicionales para mejorar performance
-- ============================================

-- Índice compuesto para búsquedas frecuentes de órdenes
CREATE INDEX idx_orders_status_created ON orders (status, created_at DESC);

-- Índice para búsquedas de citas futuras
CREATE INDEX idx_appointments_future ON appointments (scheduled_time)
WHERE
    attended = FALSE;

-- Índice para cupones activos y válidos
CREATE INDEX idx_coupons_active_valid ON coupons (active, expiration_date)
WHERE
    active = TRUE
    AND expiration_date > CURRENT_TIMESTAMP;

-- Índice para recursos por tipo y usuario
CREATE INDEX idx_resources_user_type ON resources(user_id, type);

-- Índice para órdenes completadas por fecha
CREATE INDEX idx_orders_completed ON orders (created_at DESC)
WHERE
    status = 'COMPLETED';