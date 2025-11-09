# 🔄 Cambios Importantes - Actualización del Sistema

## Cambios Realizados

### 1. 🗄️ Cambio de Nombre de Base de Datos
- **Antes:** `TicketmasterDB`
- **Ahora:** `TFGSilvyDB`

**Qué hacer:**
- Si ya tenías una base de datos creada, puedes renombrarla:
  ```sql
  RENAME DATABASE TicketmasterDB TO TFGSilvyDB;
  ```
  O simplemente crear la nueva base de datos ejecutando:
  ```bash
  mysql -u root -p < database/schema.sql
  ```

### 2. 💰 Precios Automáticos desde Ticketmaster

**Antes:** Tenías que proporcionar el precio manualmente al agregar entradas al carrito.

**Ahora:** El sistema obtiene automáticamente el precio desde la API de Ticketmaster.

**Cambios en el endpoint:**

**Antes:**
```json
POST /usuarios/:userId/carrito
{
  "evento_id": "vvG1ZZZZZZZZZZZZ",
  "evento_nombre": "Concierto de Rock",
  "evento_fecha": "2025-12-31T20:00:00Z",
  "evento_imagen": "https://example.com/imagen.jpg",
  "precio": 45.50,  // ❌ Ya no necesario
  "cantidad": 2
}
```

**Ahora:**
```json
POST /usuarios/:userId/carrito
{
  "evento_id": "vvG1ZZZZZZZZZZZZ",
  "evento_nombre": "Concierto de Rock",
  "evento_fecha": "2025-12-31T20:00:00Z",
  "evento_imagen": "https://example.com/imagen.jpg",
  "cantidad": 2  // ✅ El precio se obtiene automáticamente
}
```

**Respuesta:**
```json
{
  "message": "Entrada agregada al carrito",
  "precio": 45.50,
  "currency": "EUR",
  "precio_rango": "45.50 - 85.00 EUR"
}
```

### 3. 💱 Soporte para Múltiples Monedas

Se agregó el campo `currency` a las tablas:
- `carrito`
- `entradas`

Esto permite almacenar eventos con precios en diferentes monedas (EUR, USD, GBP, etc.)

**Migración de base de datos:**
Si ya tienes una base de datos existente, ejecuta:
```bash
mysql -u root -p < database/migration_add_currency.sql
```

### 4. 🗑️ Eliminación de Código de la API de Makeup

Se han eliminado todos los archivos relacionados con la API de maquillaje:

**Archivos eliminados:**
- ❌ `Controllers/productController.js`
- ❌ `Models/local/productModel.js`
- ❌ `Models/mysql/productModel.js`
- ❌ `routes/maquillaje/productos.js`
- ❌ `Schemas/products.js`
- ❌ `makeupProducts/product.json`

El proyecto ahora está 100% enfocado en la gestión de eventos de Ticketmaster.

## 🚀 Cómo Actualizar

### Paso 1: Actualizar la Base de Datos

**Opción A - Nueva Instalación:**
```bash
mysql -u root -p < database/schema.sql
```

**Opción B - Migrar Base de Datos Existente:**
```sql
-- Renombrar la base de datos
CREATE DATABASE TFGSilvyDB;
-- Copiar datos de la base anterior (si la tienes)
-- O simplemente ejecutar el nuevo schema
```

```bash
# Agregar campo currency a tablas existentes
mysql -u root -p < database/migration_add_currency.sql
```

### Paso 2: Actualizar Variables de Entorno

Edita tu archivo `.env`:
```env
# Cambiar el nombre de la base de datos
DB_NAME=TFGSilvyDB
```

### Paso 3: Actualizar el Código

Si hiciste cambios manuales en los archivos de configuración, actualiza:

**`Models/mysql/userModel.js`:**
```javascript
database: 'TFGSilvyDB'  // Cambiar de TicketmasterDB
```

**`Models/mysql/ticketModel.js`:**
```javascript
database: 'TFGSilvyDB'  // Cambiar de TicketmasterDB
```

### Paso 4: Reiniciar el Servidor

```bash
npm run dev
```

## 🔍 Verificar que Todo Funciona

### 1. Verificar Base de Datos
```sql
USE TFGSilvyDB;
SHOW TABLES;
DESCRIBE carrito;  -- Debe mostrar el campo 'currency'
DESCRIBE entradas; -- Debe mostrar el campo 'currency'
```

### 2. Probar el Endpoint de Carrito

```bash
# Obtener un evento de Ticketmaster
GET http://localhost:1234/eventos?countryCode=ES&city=Madrid

# Copiar el ID del evento y agregarlo al carrito (sin precio)
POST http://localhost:1234/usuarios/{userId}/carrito
{
  "evento_id": "{id_del_evento}",
  "evento_nombre": "Nombre del Evento",
  "cantidad": 1
}
```

Deberías recibir una respuesta con el precio automático:
```json
{
  "message": "Entrada agregada al carrito",
  "precio": 50.00,
  "currency": "EUR",
  "precio_rango": "50.00 - 100.00 EUR"
}
```

## ⚠️ Notas Importantes

### Eventos sin Precio
Algunos eventos en Ticketmaster no tienen información de precios disponible. En estos casos, recibirás un error:

```json
{
  "error": "No se pudo obtener el precio del evento",
  "info": "Este evento no tiene información de precios disponible en Ticketmaster"
}
```

**Solución:** Intenta con otro evento que sí tenga precios publicados.

### Compatibilidad con Frontend
Si tienes un frontend conectado a esta API, deberás actualizar las peticiones para **NO** enviar el campo `precio` al agregar al carrito.

### Performance
La primera vez que agregues un evento al carrito puede tardar un poco más porque hace una petición adicional a Ticketmaster para obtener el precio. Los siguientes eventos del mismo tipo serán más rápidos.

## 📊 Resumen de Ventajas

✅ **Precios siempre actualizados** - No hay precios desactualizados  
✅ **Menos errores** - No es necesario ingresar el precio manualmente  
✅ **Soporte multimoneda** - Eventos en EUR, USD, GBP, etc.  
✅ **Información completa** - Se muestra el rango de precios disponible  
✅ **Código más limpio** - Eliminado todo el código obsoleto de makeup  

## 🆘 Problemas Comunes

### "Unknown database 'TFGSilvyDB'"
**Solución:** Ejecuta el script de schema.sql para crear la base de datos.

### "Unknown column 'currency'"
**Solución:** Ejecuta el script de migración para agregar el campo currency.

### "No se pudo obtener el precio del evento"
**Solución:** Ese evento no tiene precios en Ticketmaster. Prueba con otro evento.

### El servidor no inicia después de los cambios
**Solución:** 
1. Verifica que el archivo `.env` tenga `DB_NAME=TFGSilvyDB`
2. Reinicia el servidor
3. Revisa los logs de errores

---

¿Necesitas ayuda? Revisa la documentación completa en `README.md` y `API_DOCUMENTATION.md`
