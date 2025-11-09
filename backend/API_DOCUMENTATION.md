# API de Ticketmaster - Documentación de Endpoints

Base URL: `http://localhost:1234`

**Nota importante:** Los precios de las entradas se obtienen automáticamente desde la API de Ticketmaster cuando agregas un evento al carrito. No necesitas proporcionar el precio manualmente.

## 📅 Endpoints de Eventos

### 1. Obtener todos los eventos
```
GET /eventos
```

**Parámetros de consulta (query params):**
- `keyword` (opcional): Palabra clave para buscar eventos
- `city` (opcional): Ciudad donde se realiza el evento
- `classificationName` (opcional): Tipo de evento (música, deportes, etc.)
- `countryCode` (opcional): Código del país (por defecto: 'ES')
- `startDateTime` (opcional): Fecha de inicio en formato ISO
- `page` (opcional): Número de página (por defecto: 0)
- `size` (opcional): Tamaño de página (por defecto: 20)

**Ejemplo:**
```
GET /eventos?keyword=concierto&city=Madrid&page=0
```

---

### 2. Obtener detalles de un evento
```
GET /eventos/:id
```

**Parámetros de ruta:**
- `id`: ID del evento de Ticketmaster

**Ejemplo:**
```
GET /eventos/vvG1ZZZZZZZZZZZZ
```

---

### 3. Buscar eventos por artista
```
GET /eventos/artista
```

**Parámetros de consulta:**
- `nombreArtista` (requerido): Nombre del artista
- `city` (opcional): Ciudad
- `countryCode` (opcional): Código del país (por defecto: 'ES')
- `page` (opcional): Número de página
- `size` (opcional): Tamaño de página

**Ejemplo:**
```
GET /eventos/artista?nombreArtista=Estopa&city=Barcelona
```

---

### 4. Obtener eventos por tipo
```
GET /eventos/tipo/:tipo
```

**Parámetros de ruta:**
- `tipo`: Tipo de evento (Music, Sports, Arts & Theatre, etc.)

**Parámetros de consulta:**
- `city` (opcional): Ciudad
- `countryCode` (opcional): Código del país
- `page` (opcional): Número de página
- `size` (opcional): Tamaño de página

**Ejemplo:**
```
GET /eventos/tipo/Music?city=Madrid
```

---

### 5. Obtener todos los géneros
```
GET /eventos/generos
```

**Ejemplo:**
```
GET /eventos/generos
```

---

### 6. Buscar eventos por género
```
GET /eventos/generos?genero=:nombreGenero
```

**Parámetros de consulta:**
- `genero` (requerido): **Nombre del género** (ej: "Rock", "Pop", "Jazz", "Metal", etc.)
- `city` (opcional): Ciudad
- `countryCode` (opcional): Código del país (por defecto: 'ES')
- `page` (opcional): Número de página
- `size` (opcional): Tamaño de página

**Ejemplos:**
```
GET /eventos/generos?genero=Rock&city=Madrid
GET /eventos/generos?genero=Pop
GET /eventos/generos?genero=Jazz&countryCode=US
```

**Cómo funciona:**
1. Primero busca el género por nombre en la API de Ticketmaster
2. Encuentra coincidencias exactas o parciales (no es case-sensitive)
3. Una vez encontrado el ID del género, busca eventos de ese género
4. Si no encuentra el género, devuelve una lista vacía con mensaje informativo

**Nota:** Para obtener la lista completa de nombres de géneros disponibles, usa `GET /eventos/generos` sin parámetros.

---

## 🏟️ Endpoints de Recintos (Venues)

### 7. Obtener todos los recintos
```
GET /eventos/recintos
```

**Parámetros de consulta:**
- `keyword` (opcional): Palabra clave para buscar recintos (nombre del recinto o ciudad)
- `city` (opcional): Si se proporciona sin `keyword`, se usará como palabra clave de búsqueda
- `stateCode` (opcional): Código del estado/provincia (ej: MA para Madrid)
- `countryCode` (opcional): Código del país (por defecto: 'ES')
- `page` (opcional): Número de página
- `size` (opcional): Tamaño de página

**Ejemplos:**
```
# Buscar por nombre de recinto
GET /eventos/recintos?keyword=Santiago Bernabeu

# Buscar por ciudad (se usará como keyword)
GET /eventos/recintos?city=Madrid

# Buscar por código de estado
GET /eventos/recintos?stateCode=MA&countryCode=ES
```

**Nota importante:** La API de Ticketmaster para venues no acepta el parámetro `city` directamente. 
- Si usas `city`, se convertirá automáticamente en `keyword`
- Para búsquedas por ubicación geográfica, usa `stateCode` (código de estado/provincia)

---

### 8. Obtener detalles de un recinto
```
GET /eventos/recintos/:id
```

**Parámetros de ruta:**
- `id`: ID del recinto de Ticketmaster

**Ejemplo:**
```
GET /eventos/recintos/KovZpZAEAakA
```

---

## 👤 Endpoints de Usuarios

### 9. Registrar usuario
```
POST /usuarios/registro
```

**Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "mipassword123"
}
```

---

### 10. Iniciar sesión
```
POST /usuarios/login
```

**Body (JSON):**
```json
{
  "email": "juan@example.com",
  "password": "mipassword123"
}
```

---

### 11. Obtener perfil de usuario
```
GET /usuarios/perfil/:id
```

**Parámetros de ruta:**
- `id`: UUID del usuario

**Ejemplo:**
```
GET /usuarios/perfil/550e8400-e29b-41d4-a716-446655440000
```

---

### 12. Obtener eventos favoritos
```
GET /usuarios/:userId/favoritos
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Ejemplo:**
```
GET /usuarios/550e8400-e29b-41d4-a716-446655440000/favoritos
```

---

### 13. Agregar evento a favoritos
```
POST /usuarios/:userId/favoritos
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Body (JSON):**
```json
{
  "evento_id": "vvG1ZZZZZZZZZZZZ",
  "evento_nombre": "Concierto de Rock",
  "evento_fecha": "2025-12-31T20:00:00Z",
  "evento_imagen": "https://example.com/imagen.jpg"
}
```

---

### 14. Eliminar evento de favoritos
```
DELETE /usuarios/:userId/favoritos/:eventoId
```

**Parámetros de ruta:**
- `userId`: UUID del usuario
- `eventoId`: ID del evento de Ticketmaster

**Ejemplo:**
```
DELETE /usuarios/550e8400-e29b-41d4-a716-446655440000/favoritos/vvG1ZZZZZZZZZZZZ
```

---

## 🎫 Endpoints de Entradas (Tickets)

### 15. Obtener todas las entradas del usuario
```
GET /usuarios/:userId/entradas
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Ejemplo:**
```
GET /usuarios/550e8400-e29b-41d4-a716-446655440000/entradas
```

---

### 16. Obtener entradas compradas
```
GET /usuarios/:userId/entradas/compradas
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Ejemplo:**
```
GET /usuarios/550e8400-e29b-41d4-a716-446655440000/entradas/compradas
```

---

### 17. Obtener carrito de compras
```
GET /usuarios/:userId/carrito
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Ejemplo:**
```
GET /usuarios/550e8400-e29b-41d4-a716-446655440000/carrito
```

---

### 18. Agregar entrada al carrito
```
POST /usuarios/:userId/carrito
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Body (JSON):**
```json
{
  "evento_id": "vvG1ZZZZZZZZZZZZ",
  "evento_nombre": "Concierto de Rock",
  "evento_fecha": "2025-12-31T20:00:00Z",
  "evento_imagen": "https://example.com/imagen.jpg",
  "cantidad": 2
}
```

**Nota:** El precio se obtiene automáticamente desde la API de Ticketmaster. Si el evento no tiene información de precios disponible, se retornará un error.

**Respuesta exitosa:**
```json
{
  "message": "Entrada agregada al carrito",
  "precio": 45.50,
  "currency": "EUR",
  "precio_rango": "45.50 - 85.00 EUR"
}
```

---

### 19. Eliminar entrada del carrito
```
DELETE /usuarios/:userId/carrito/:itemId
```

**Parámetros de ruta:**
- `userId`: UUID del usuario
- `itemId`: UUID del item en el carrito

**Ejemplo:**
```
DELETE /usuarios/550e8400-e29b-41d4-a716-446655440000/carrito/660e8400-e29b-41d4-a716-446655440001
```

---

### 20. Realizar compra de entradas del carrito
```
POST /usuarios/:userId/comprar
```

**Parámetros de ruta:**
- `userId`: UUID del usuario

**Ejemplo:**
```
POST /usuarios/550e8400-e29b-41d4-a716-446655440000/comprar
```

**Respuesta de éxito:**
```json
{
  "message": "Compra realizada exitosamente",
  "entradas_compradas": 3
}
```

---

## 🗄️ Estructura de la Base de Datos

**Nombre de la base de datos:** `TFGSilvyDB`

### Tabla: usuarios
- `id` (BINARY(16), PK)
- `nombre` (VARCHAR(100))
- `email` (VARCHAR(150), UNIQUE)
- `password` (VARCHAR(255))
- `fecha_registro` (TIMESTAMP)

### Tabla: eventos_favoritos
- `id` (BINARY(16), PK)
- `usuario_id` (BINARY(16), FK)
- `evento_id` (VARCHAR(100))
- `evento_nombre` (VARCHAR(255))
- `evento_fecha` (DATETIME)
- `evento_imagen` (TEXT)
- `fecha_agregado` (TIMESTAMP)

### Tabla: carrito
- `id` (BINARY(16), PK)
- `usuario_id` (BINARY(16), FK)
- `evento_id` (VARCHAR(100))
- `evento_nombre` (VARCHAR(255))
- `evento_fecha` (DATETIME)
- `evento_imagen` (TEXT)
- `precio` (DECIMAL(10, 2))
- `cantidad` (INT)
- `currency` (VARCHAR(10))
- `fecha_agregado` (TIMESTAMP)

### Tabla: entradas
- `id` (BINARY(16), PK)
- `usuario_id` (BINARY(16), FK)
- `evento_id` (VARCHAR(100))
- `evento_nombre` (VARCHAR(255))
- `evento_fecha` (DATETIME)
- `evento_imagen` (TEXT)
- `precio` (DECIMAL(10, 2))
- `cantidad` (INT)
- `currency` (VARCHAR(10))
- `fecha_compra` (TIMESTAMP)
- `comprado` (BOOLEAN)

---

## 🚀 Configuración Inicial

1. Copiar `.env.example` a `.env` y configurar:
   ```
   TICKETMASTER_API_KEY=tu_api_key_aqui
   ```

2. Crear la base de datos ejecutando el script `database/schema.sql`:
   ```bash
   mysql -u root -p < database/schema.sql
   ```

3. Instalar dependencias:
   ```bash
   npm install
   ```

4. Ejecutar el servidor:
   ```bash
   npm run dev
   ```

El servidor estará disponible en: `http://localhost:1234`
