-- Verificar el rol actual del usuario admin
SELECT email, role FROM users WHERE email = 'admin@latiarcana.com';

-- Si el rol no es ADMIN, actualizarlo
UPDATE users
SET role = 'ADMIN'
WHERE
    email = 'admin@latiarcana.com';

-- Verificar que el cambio se aplicó
SELECT email, role FROM users WHERE email = 'admin@latiarcana.com';