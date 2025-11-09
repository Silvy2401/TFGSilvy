-- ================================================
-- MIGRACIÓN: Agregar campo currency a tablas
-- ================================================
-- Este script agrega el campo 'currency' a las tablas carrito y entradas
-- para almacenar la moneda de cada entrada

USE TFGSilvyDB;

-- Agregar campo currency a la tabla carrito (si no existe)
SET @dbname = DATABASE();
SET @tablename = 'carrito';
SET @columnname = 'currency';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' VARCHAR(10) DEFAULT "EUR" AFTER cantidad')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Agregar campo currency a la tabla entradas (si no existe)
SET @tablename = 'entradas';
SET @columnname = 'currency';
SET @preparedStatement = (SELECT IF(
  (
    SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
    WHERE
      (table_name = @tablename)
      AND (table_schema = @dbname)
      AND (column_name = @columnname)
  ) > 0,
  'SELECT 1',
  CONCAT('ALTER TABLE ', @tablename, ' ADD COLUMN ', @columnname, ' VARCHAR(10) DEFAULT "EUR" AFTER cantidad')
));
PREPARE alterIfNotExists FROM @preparedStatement;
EXECUTE alterIfNotExists;
DEALLOCATE PREPARE alterIfNotExists;

-- Verificar los cambios
DESCRIBE carrito;
DESCRIBE entradas;

SELECT 'Migración completada exitosamente' as mensaje;
