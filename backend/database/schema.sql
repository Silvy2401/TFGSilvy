-- Crear base de datos
CREATE DATABASE IF NOT EXISTS TFGSilvyDB;
USE TFGSilvyDB;

-- Tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id BINARY(16) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de eventos favoritos
CREATE TABLE IF NOT EXISTS eventos_favoritos (
    id BINARY(16) PRIMARY KEY,
    usuario_id BINARY(16) NOT NULL,
    evento_id VARCHAR(100) NOT NULL,
    evento_nombre VARCHAR(255) NOT NULL,
    evento_fecha DATETIME NULL,
    evento_imagen TEXT NULL,
    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (usuario_id, evento_id),
    INDEX idx_usuario_id (usuario_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de carrito (entradas en el carrito, no compradas aún)
CREATE TABLE IF NOT EXISTS carrito (
    id BINARY(16) PRIMARY KEY,
    usuario_id BINARY(16) NOT NULL,
    evento_id VARCHAR(100) NOT NULL,
    evento_nombre VARCHAR(255) NOT NULL,
    evento_fecha DATETIME NULL,
    evento_imagen TEXT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    currency VARCHAR(10) DEFAULT 'EUR',
    fecha_agregado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario_id (usuario_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de entradas (todas las entradas compradas)
CREATE TABLE IF NOT EXISTS entradas (
    id BINARY(16) PRIMARY KEY,
    usuario_id BINARY(16) NOT NULL,
    evento_id VARCHAR(100) NOT NULL,
    evento_nombre VARCHAR(255) NOT NULL,
    evento_fecha DATETIME NULL,
    evento_imagen TEXT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    currency VARCHAR(10) DEFAULT 'EUR',
    fecha_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    comprado BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
    INDEX idx_usuario_id (usuario_id),
    INDEX idx_evento_id (evento_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de ejemplo para pruebas (opcional)
-- Insertar un usuario de prueba (password: 123456)
-- INSERT INTO usuarios (id, nombre, email, password) 
-- VALUES (UUID_TO_BIN(UUID()), 'Usuario Prueba', 'test@example.com', '123456');
