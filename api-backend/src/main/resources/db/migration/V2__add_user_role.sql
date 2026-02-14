-- Añadir columna de rol a usuarios existentes
ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'USER';

-- Los usuarios existentes tendrán rol USER por defecto