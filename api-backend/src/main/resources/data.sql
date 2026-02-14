-- Insertar servicios iniciales con Naming de Bienestar y Consultoría
INSERT INTO
    services (
        internal_name,
        commercial_name,
        description,
        price,
        currency
    )
VALUES (
        'Dominio / Desespero',
        'Armonización de Relaciones',
        'Sesión enfocada en equilibrar vínculos personales.',
        120000,
        'COP'
    );

INSERT INTO
    services (
        internal_name,
        commercial_name,
        description,
        price,
        currency
    )
VALUES (
        'Limpieza / Tumbe de trabajos',
        'Sesión de Balance Energético',
        'Acompañamiento holístico para bienestar integral.',
        150000,
        'COP'
    );

INSERT INTO
    services (
        internal_name,
        commercial_name,
        description,
        price,
        currency
    )
VALUES (
        'Nombramientos / Asensos',
        'Mentoring de Éxito Profesional',
        'Coaching para crecimiento laboral y liderazgo.',
        180000,
        'COP'
    );

-- Insertar configuración inicial de tasa de cambio
INSERT INTO
    configurations (config_key, config_value)
VALUES ('tasa_cambio_usd', '4000');