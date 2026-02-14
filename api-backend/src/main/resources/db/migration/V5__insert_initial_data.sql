-- ============================================
-- V5: Datos iniciales para producción
-- ============================================
-- Descripción: Inserta datos iniciales necesarios
-- ============================================

-- Insertar usuario administrador por defecto
-- IMPORTANTE: Cambiar la contraseña después del primer login
-- Password hasheado con BCrypt para: "admin123" (DEBE CAMBIARSE)
INSERT INTO
    users (
        email,
        password,
        full_name,
        role
    )
VALUES (
        'admin@latiarcana.com',
        '$2a$10$rYqPVNGmzVxGJ9KqN8Z8h.X4xKqK/F9Wz8F5Sx0aQU5FqU3vN9s0K',
        'Administrador',
        'ADMIN'
    ) ON CONFLICT (email) DO NOTHING;

-- Insertar servicios iniciales de ejemplo
INSERT INTO
    services (
        internal_name,
        commercial_name,
        description,
        price,
        currency
    )
VALUES (
        'Lectura Básica',
        'Lectura de Tarot Básica',
        'Consulta de tarot de 30 minutos para responder tus preguntas más importantes',
        50000.00,
        'COP'
    ),
    (
        'Lectura Completa',
        'Lectura de Tarot Completa',
        'Sesión completa de 60 minutos con análisis profundo de tu situación actual',
        100000.00,
        'COP'
    ),
    (
        'Carta Astral',
        'Carta Astral Personalizada',
        'Análisis completo de tu carta astral con interpretación detallada',
        150000.00,
        'COP'
    ) ON CONFLICT DO NOTHING;

-- Insertar configuraciones iniciales
INSERT INTO
    configurations (config_key, config_value)
VALUES ('tasa_cambio_usd', '4000'),
    (
        'session_duration_minutes',
        '60'
    ),
    ('reminder_hours_before', '24'),
    ('max_reschedules', '2') ON CONFLICT (config_key) DO NOTHING;

-- Insertar slots de disponibilidad por defecto (Lunes a Viernes, 9am-5pm)
INSERT INTO
    availability_slots (
        day_of_week,
        start_time,
        end_time,
        is_active,
        max_bookings
    )
VALUES (
        'MONDAY',
        '09:00:00',
        '17:00:00',
        TRUE,
        1
    ),
    (
        'TUESDAY',
        '09:00:00',
        '17:00:00',
        TRUE,
        1
    ),
    (
        'WEDNESDAY',
        '09:00:00',
        '17:00:00',
        TRUE,
        1
    ),
    (
        'THURSDAY',
        '09:00:00',
        '17:00:00',
        TRUE,
        1
    ),
    (
        'FRIDAY',
        '09:00:00',
        '17:00:00',
        TRUE,
        1
    ) ON CONFLICT DO NOTHING;