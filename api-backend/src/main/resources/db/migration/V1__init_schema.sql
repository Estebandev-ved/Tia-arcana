-- Tabla de Usuarios para el Área Privada
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Recursos (Guías y Grabaciones)
CREATE TABLE resources (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users (id),
    title VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    description TEXT,
    type VARCHAR(50), -- GUIDE_PDF, RECORDING_MP4
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);