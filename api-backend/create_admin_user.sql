-- Script para crear el primer usuario ADMIN
-- Ejecutar en PostgreSQL después de que las tablas se hayan creado

-- 1. Verificar si existe la base de datos
\c latiarcana;

-- 2. Crear usuario ADMIN
-- Password: Admin123! (hasheado con BCrypt)
-- Este hash es para "Admin123!"
INSERT INTO
    users (
        full_name,
        email,
        password,
        role,
        created_at
    )
VALUES (
        'Administrador',
        'admin@latiarcana.com',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhCu', -- Password: Admin123!
        'ADMIN',
        NOW()
    ) ON CONFLICT (email) DO NOTHING;

-- 3. Verificar que se creó
SELECT id, full_name, email, role FROM users WHERE role = 'ADMIN';

-- CREDENCIALES DE ACCESO:
-- Email: admin@latiarcana.com
-- Password: Admin123!

-- Para cambiar la contraseña, genera un nuevo hash:
-- https://bcrypt-generator.com/
-- O en Java con BCryptPasswordEncoder