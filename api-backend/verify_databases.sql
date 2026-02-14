-- Script para verificar qué bases de datos existen
-- Ejecuta esto en pgAdmin Query Tool conectando al servidor "PostgreSQL 18"

-- Listar todas las bases de datos
SELECT datname
FROM pg_database
WHERE
    datistemplate = false
ORDER BY datname;

-- Si "latiarcana" NO aparece en la lista de arriba, ejecuta esto para crearla:
-- CREATE DATABASE latiarcana;