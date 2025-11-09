-- ================================================
-- SCRIPTS ÚTILES PARA LA BASE DE DATOS
-- ================================================

USE TFGSilvyDB;

-- ================================================
-- CONSULTAS DE VERIFICACIÓN
-- ================================================

-- Ver todos los usuarios registrados
SELECT 
    BIN_TO_UUID(id) as id, 
    nombre, 
    email, 
    fecha_registro 
FROM usuarios
ORDER BY fecha_registro DESC;

-- Ver eventos favoritos de un usuario (reemplazar el UUID)
SELECT 
    BIN_TO_UUID(id) as id,
    evento_id,
    evento_nombre,
    evento_fecha,
    fecha_agregado
FROM eventos_favoritos
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000')
ORDER BY fecha_agregado DESC;

-- Ver carrito de un usuario (reemplazar el UUID)
SELECT 
    BIN_TO_UUID(id) as id,
    evento_id,
    evento_nombre,
    precio,
    cantidad,
    precio * cantidad as total,
    fecha_agregado
FROM carrito
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000')
ORDER BY fecha_agregado DESC;

-- Ver entradas compradas de un usuario (reemplazar el UUID)
SELECT 
    BIN_TO_UUID(id) as id,
    evento_id,
    evento_nombre,
    precio,
    cantidad,
    precio * cantidad as total,
    fecha_compra
FROM entradas
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000')
  AND comprado = TRUE
ORDER BY fecha_compra DESC;

-- Total gastado por un usuario
SELECT 
    BIN_TO_UUID(usuario_id) as usuario_id,
    COUNT(*) as total_compras,
    SUM(cantidad) as total_entradas,
    SUM(precio * cantidad) as total_gastado
FROM entradas
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000')
  AND comprado = TRUE
GROUP BY usuario_id;

-- Eventos más populares (más favoritos)
SELECT 
    evento_id,
    evento_nombre,
    COUNT(*) as total_favoritos
FROM eventos_favoritos
GROUP BY evento_id, evento_nombre
ORDER BY total_favoritos DESC
LIMIT 10;

-- Eventos más comprados
SELECT 
    evento_id,
    evento_nombre,
    COUNT(*) as total_compras,
    SUM(cantidad) as total_entradas_vendidas,
    SUM(precio * cantidad) as ingresos_totales
FROM entradas
WHERE comprado = TRUE
GROUP BY evento_id, evento_nombre
ORDER BY total_compras DESC
LIMIT 10;

-- ================================================
-- DATOS DE PRUEBA
-- ================================================

-- Insertar un usuario de prueba
INSERT INTO usuarios (id, nombre, email, password) 
VALUES (
    UUID_TO_BIN(UUID()), 
    'Usuario Prueba', 
    'test@example.com', 
    '123456'
);

-- Obtener el ID del último usuario insertado (para usarlo en las siguientes inserciones)
SELECT BIN_TO_UUID(id) as user_id FROM usuarios WHERE email = 'test@example.com';

-- Agregar un favorito (reemplazar el UUID del usuario)
INSERT INTO eventos_favoritos (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen)
VALUES (
    UUID_TO_BIN(UUID()),
    UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000'),
    'vvG1ZZZZZZZZZZZZ',
    'Concierto de Rock',
    '2025-12-31 20:00:00',
    'https://example.com/imagen.jpg'
);

-- Agregar items al carrito (reemplazar el UUID del usuario)
INSERT INTO carrito (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad)
VALUES 
    (UUID_TO_BIN(UUID()), UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000'), 'vvG1ZZZZZZZZZZZZ', 'Concierto de Rock', '2025-12-31 20:00:00', 'https://example.com/imagen.jpg', 45.50, 2),
    (UUID_TO_BIN(UUID()), UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000'), 'vvG2YYYYYYYYYYYYY', 'Festival de Jazz', '2025-11-15 19:00:00', 'https://example.com/imagen2.jpg', 35.00, 1);

-- Simular una compra (mover del carrito a entradas)
-- Paso 1: Copiar del carrito a entradas
INSERT INTO entradas (id, usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, comprado)
SELECT UUID_TO_BIN(UUID()), usuario_id, evento_id, evento_nombre, evento_fecha, evento_imagen, precio, cantidad, TRUE
FROM carrito
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- Paso 2: Limpiar el carrito
DELETE FROM carrito WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- ================================================
-- LIMPIEZA Y MANTENIMIENTO
-- ================================================

-- Eliminar todos los favoritos de un usuario
DELETE FROM eventos_favoritos 
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- Vaciar el carrito de un usuario
DELETE FROM carrito 
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- Eliminar todas las entradas de un usuario
DELETE FROM entradas 
WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- Eliminar un usuario (esto también eliminará todos sus datos relacionados por CASCADE)
DELETE FROM usuarios 
WHERE id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- Limpiar todas las tablas (CUIDADO: Esto borra TODOS los datos)
TRUNCATE TABLE entradas;
TRUNCATE TABLE carrito;
TRUNCATE TABLE eventos_favoritos;
TRUNCATE TABLE usuarios;

-- ================================================
-- ESTADÍSTICAS GENERALES
-- ================================================

-- Contar registros en cada tabla
SELECT 'usuarios' as tabla, COUNT(*) as total FROM usuarios
UNION ALL
SELECT 'eventos_favoritos', COUNT(*) FROM eventos_favoritos
UNION ALL
SELECT 'carrito', COUNT(*) FROM carrito
UNION ALL
SELECT 'entradas', COUNT(*) FROM entradas;

-- Usuarios más activos (más entradas compradas)
SELECT 
    u.nombre,
    u.email,
    COUNT(e.id) as total_compras,
    SUM(e.cantidad) as total_entradas,
    SUM(e.precio * e.cantidad) as total_gastado
FROM usuarios u
LEFT JOIN entradas e ON u.id = e.usuario_id AND e.comprado = TRUE
GROUP BY u.id, u.nombre, u.email
ORDER BY total_gastado DESC;

-- Items en carritos activos
SELECT 
    COUNT(DISTINCT usuario_id) as usuarios_con_carrito,
    SUM(cantidad) as total_items,
    SUM(precio * cantidad) as valor_total_carritos
FROM carrito;

-- ================================================
-- BÚSQUEDAS ÚTILES
-- ================================================

-- Buscar usuario por email
SELECT BIN_TO_UUID(id) as id, nombre, email, fecha_registro
FROM usuarios
WHERE email LIKE '%example%';

-- Buscar eventos favoritos por nombre
SELECT 
    BIN_TO_UUID(ef.id) as id,
    u.nombre as usuario,
    ef.evento_nombre,
    ef.evento_fecha
FROM eventos_favoritos ef
JOIN usuarios u ON ef.usuario_id = u.id
WHERE ef.evento_nombre LIKE '%Rock%';

-- ================================================
-- RESPALDOS Y RESTAURACIÓN
-- ================================================

-- Para hacer un respaldo de la base de datos desde la terminal:
-- mysqldump -u root -p TFGSilvyDB > backup_tfgsilvy.sql

-- Para restaurar desde un respaldo:
-- mysql -u root -p TFGSilvyDB < backup_tfgsilvy.sql

-- ================================================
-- ÍNDICES Y OPTIMIZACIÓN
-- ================================================

-- Ver índices de una tabla
SHOW INDEX FROM usuarios;
SHOW INDEX FROM eventos_favoritos;
SHOW INDEX FROM carrito;
SHOW INDEX FROM entradas;

-- Analizar el rendimiento de una consulta
EXPLAIN SELECT * FROM entradas WHERE usuario_id = UUID_TO_BIN('550e8400-e29b-41d4-a716-446655440000');

-- ================================================
-- INFORMACIÓN DE LA BASE DE DATOS
-- ================================================

-- Ver tamaño de las tablas
SELECT 
    table_name AS 'Tabla',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Tamaño (MB)'
FROM information_schema.TABLES
WHERE table_schema = 'TFGSilvyDB'
ORDER BY (data_length + index_length) DESC;

-- Ver estructura de una tabla
DESCRIBE usuarios;
DESCRIBE eventos_favoritos;
DESCRIBE carrito;
DESCRIBE entradas;
