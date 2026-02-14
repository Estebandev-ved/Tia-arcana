-- Ejecuta este script en pgAdmin para crear la base de datos
-- Paso 1: Abre pgAdmin
-- Paso 2: Click derecho en "PostgreSQL 18" -> Query Tool
-- Paso 3: Copia y pega este código
-- Paso 4: Presiona F5 o click en el botón "Execute" (▶️)

CREATE DATABASE latiarcana
WITH
    OWNER = postgres ENCODING = 'UTF8' LC_COLLATE = 'Spanish_Colombia.1252' LC_CTYPE = 'Spanish_Colombia.1252' TABLESPACE = pg_default CONNECTION
LIMIT = -1;

-- Si ves un error de que ya existe, está bien, significa que ya la creaste antes