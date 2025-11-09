# 📋 Guía de Configuración Paso a Paso

## Paso 1: Instalar MySQL

Si no tienes MySQL instalado:

1. Descargar MySQL Community Server desde: https://dev.mysql.com/downloads/mysql/
2. Instalar siguiendo las instrucciones del instalador
3. Recordar la contraseña de root que configures

## Paso 2: Crear la Base de Datos

### Opción A: Desde la línea de comandos

```bash
# Entrar a MySQL
mysql -u root -p
# Ingresar la contraseña cuando se solicite

# Ejecutar el script
source database/schema.sql

# O si estás en Windows:
\. database/schema.sql

# Salir de MySQL
exit
```

### Opción B: Desde MySQL Workbench

1. Abrir MySQL Workbench
2. Conectarse a tu servidor local
3. Abrir el archivo `database/schema.sql`
4. Ejecutar el script (botón de rayo ⚡)

### Opción C: Copiar y pegar manualmente

Abrir el archivo `database/schema.sql` y copiar todo el contenido, luego pegarlo en tu cliente MySQL favorito y ejecutar.

## Paso 3: Configurar Variables de Entorno

1. En la raíz del proyecto `nodesql`, copiar el archivo `.env.example`:

```bash
cp .env.example .env
```

2. Abrir el archivo `.env` y configurar:

```env
# Tu API Key de Ticketmaster (ver Paso 4)
TICKETMASTER_API_KEY=tu_api_key_aqui

# Configuración de MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password_de_mysql
DB_NAME=TFGSilvyDB
DB_PORT=3306
```

## Paso 4: Obtener API Key de Ticketmaster

1. Ir a: https://developer.ticketmaster.com/
2. Hacer clic en "Get Your API Key"
3. Crear una cuenta (o iniciar sesión si ya tienes una)
4. Ir a "My Apps" o "Dashboard"
5. Crear una nueva aplicación:
   - Name: "Mi App de Eventos" (o el nombre que prefieras)
   - Description: "Aplicación para gestionar eventos"
6. Una vez creada, copiar el **Consumer Key** (este es tu API Key)
7. Pegar esta clave en el archivo `.env` en la variable `TICKETMASTER_API_KEY`

## Paso 5: Instalar Dependencias de Node.js

```bash
# Asegúrate de estar en la carpeta nodesql
cd nodesql

# Instalar dependencias
npm install
```

Si no tienes Node.js instalado:
1. Descargar desde: https://nodejs.org/
2. Instalar la versión LTS (Long Term Support)
3. Verificar instalación: `node --version` y `npm --version`

## Paso 6: Verificar la Configuración de la Base de Datos

Actualizar los archivos de modelo si tu configuración de MySQL es diferente:

### Archivo: `Models/mysql/userModel.js`
```javascript
const config = {
    host: 'localhost',      // Cambiar si tu MySQL está en otro host
    user: 'root',           // Cambiar si usas otro usuario
    port: '3306',           // Cambiar si tu MySQL usa otro puerto
    password: '123456789',  // ⚠️ CAMBIAR por tu contraseña real
    database: 'TicketmasterDB'
};
```

### Archivo: `Models/mysql/ticketModel.js`
```javascript
const config = {
    host: 'localhost',      // Cambiar si tu MySQL está en otro host
    user: 'root',           // Cambiar si usas otro usuario
    port: '3306',           // Cambiar si tu MySQL usa otro puerto
    password: '123456789',  // ⚠️ CAMBIAR por tu contraseña real
    database: 'TicketmasterDB'
};
```

## Paso 7: Ejecutar el Servidor

```bash
npm run dev
```

Deberías ver en la consola:
```
Escuchando en: http://localhost:1234
```

## Paso 8: Probar la API

### Opción A: Usar el archivo api.http (Recomendado)

1. Instalar la extensión "REST Client" en VS Code
2. Abrir el archivo `api.http`
3. Hacer clic en "Send Request" sobre cualquier endpoint

### Opción B: Usar el navegador

Abrir en tu navegador:
```
http://localhost:1234/eventos?countryCode=ES&city=Madrid
```

### Opción C: Usar curl desde la terminal

```bash
# Obtener eventos
curl http://localhost:1234/eventos?countryCode=ES

# Registrar un usuario
curl -X POST http://localhost:1234/usuarios/registro \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Juan\",\"email\":\"juan@test.com\",\"password\":\"123456\"}"
```

## Paso 9: Verificar que Todo Funciona

1. **Probar endpoint de eventos:**
   ```
   GET http://localhost:1234/eventos?countryCode=ES
   ```
   Deberías recibir una lista de eventos de España.

2. **Crear un usuario de prueba:**
   ```
   POST http://localhost:1234/usuarios/registro
   {
     "nombre": "Usuario Test",
     "email": "test@example.com",
     "password": "123456"
   }
   ```

3. **Verificar en la base de datos:**
   ```sql
   USE TFGSilvyDB;
   SELECT BIN_TO_UUID(id), nombre, email FROM usuarios;
   ```

## ⚠️ Solución de Problemas Comunes

### Error: "ECONNREFUSED" al conectar a MySQL

**Solución:** 
- Verificar que MySQL esté corriendo: `mysql --version`
- Verificar que el puerto 3306 esté abierto
- Verificar usuario y contraseña en los archivos de configuración

### Error: "ER_BAD_DB_ERROR: Unknown database"

**Solución:**
- Ejecutar el script `database/schema.sql` para crear la base de datos

### Error: "Token de Ticketmaster no configurado"

**Solución:**
- Verificar que el archivo `.env` existe
- Verificar que `TICKETMASTER_API_KEY` está configurado correctamente
- Reiniciar el servidor después de modificar el `.env`

### Error: "Cannot find module"

**Solución:**
- Ejecutar `npm install` nuevamente
- Verificar que estás en la carpeta correcta (`nodesql`)

### El servidor no inicia o se cierra inmediatamente

**Solución:**
- Verificar que el puerto 1234 no esté en uso
- Revisar los logs de error en la consola
- Verificar la sintaxis del archivo `.env`

## 🎉 ¡Listo!

Si has completado todos los pasos, tu API debería estar funcionando correctamente.

Para más información, consulta:
- `README.md` - Documentación general
- `API_DOCUMENTATION.md` - Lista completa de endpoints
- `api.http` - Ejemplos de peticiones
