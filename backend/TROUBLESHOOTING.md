# 🔧 Solución de Problemas Comunes

## Error: ECONNREFUSED al iniciar el servidor

### Síntoma
```
Error
    at Object.createConnectionPromise [as createConnection]
{
  code: 'ECONNREFUSED',
  errno: undefined,
  sqlState: undefined
}
```

### Causa
El servicio de MySQL no está ejecutándose.

### Solución

#### Opción 1: Iniciar MySQL desde PowerShell (Recomendado)
1. **Cierra** el terminal actual
2. Abre **PowerShell como Administrador**:
   - Presiona Win + X
   - Selecciona "Windows PowerShell (Administrador)" o "Terminal (Administrador)"
3. Ejecuta:
   ```powershell
   Start-Service -Name "MySQL80"
   ```
4. Verifica que esté corriendo:
   ```powershell
   Get-Service -Name "MySQL80"
   ```
   Debe mostrar `Status: Running`

#### Opción 2: Iniciar desde Servicios de Windows
1. Presiona **Win + R**
2. Escribe: `services.msc` y presiona Enter
3. Busca **MySQL80** en la lista
4. Haz clic derecho sobre MySQL80 → **Iniciar**
5. (Opcional) Haz clic derecho → Propiedades → Tipo de inicio: **Automático**

#### Opción 3: Desde MySQL Workbench
1. Abre **MySQL Workbench**
2. En la página de inicio, busca la sección "MySQL Connections"
3. Haz clic en el ícono de servidor junto a tu conexión
4. Inicia el servidor

#### Opción 4: Desde la línea de comandos (CMD como Administrador)
```cmd
net start MySQL80
```

### Verificar que MySQL está corriendo

**PowerShell:**
```powershell
Get-Service -Name "MySQL80"
```

**CMD:**
```cmd
sc query MySQL80
```

### Configurar MySQL para que inicie automáticamente

**PowerShell (como Administrador):**
```powershell
Set-Service -Name "MySQL80" -StartupType Automatic
Start-Service -Name "MySQL80"
```

---

## Error: Unknown database 'TFGSilvyDB'

### Síntoma
```
Error: Unknown database 'TFGSilvyDB'
```

### Solución
La base de datos no existe. Debes crearla:

1. **Conéctate a MySQL:**
   ```bash
   mysql -u root -p
   # Ingresa tu contraseña cuando se solicite
   ```

2. **Ejecuta el script de schema:**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

   O manualmente en MySQL:
   ```sql
   CREATE DATABASE IF NOT EXISTS TFGSilvyDB;
   USE TFGSilvyDB;
   -- Luego ejecuta el resto del script schema.sql
   ```

---

## Error: Access denied for user 'root'@'localhost'

### Síntoma
```
Error: Access denied for user 'root'@'localhost' (using password: YES)
```

### Causa
La contraseña en los modelos no coincide con la contraseña de MySQL.

### Solución
1. **Verifica tu contraseña de MySQL**

2. **Actualiza los archivos de modelo con la contraseña correcta:**
   
   Edita estos archivos:
   - `Models/mysql/userModel.js`
   - `Models/mysql/ticketModel.js`
   
   ```javascript
   const config = {
       host: 'localhost',
       user: 'root',
       port: '3306',
       password: 'TU_CONTRASEÑA_REAL', // ← Cambia aquí
       database: 'TFGSilvyDB'
   };
   ```

3. **O mejor aún, usa el archivo `.env`:**
   
   Crea/edita el archivo `.env`:
   ```env
   DB_PASSWORD=tu_contraseña_real
   ```
   
   Y actualiza los modelos para usar variables de entorno:
   ```javascript
   import 'dotenv/config';
   
   const config = {
       host: process.env.DB_HOST || 'localhost',
       user: process.env.DB_USER || 'root',
       port: process.env.DB_PORT || '3306',
       password: process.env.DB_PASSWORD,
       database: process.env.DB_NAME || 'TFGSilvyDB'
   };
   ```

---

## Error: Cannot find module

### Síntoma
```
Error: Cannot find module 'express'
Error: Cannot find module 'axios'
```

### Solución
Las dependencias no están instaladas:

```bash
npm install
# o
pnpm install
```

---

## Error: Port 1234 already in use

### Síntoma
```
Error: listen EADDRINUSE: address already in use :::1234
```

### Solución

**Opción 1: Cerrar el proceso que usa el puerto**
```powershell
# Encontrar el proceso
Get-Process -Id (Get-NetTCPConnection -LocalPort 1234).OwningProcess

# Matar el proceso (reemplaza PID con el número que obtuviste)
Stop-Process -Id PID -Force
```

**Opción 2: Usar otro puerto**
Edita `index.js` y cambia el puerto:
```javascript
app.listen(3000, () => {  // Cambiar de 1234 a 3000
    console.log(`Escuchando en: http://localhost:3000`);
});
```

---

## El servidor se inicia pero las rutas no funcionan

### Síntoma
```
Cannot GET /eventos
404 Not Found
```

### Solución
1. **Verifica que estás usando la URL correcta:**
   ```
   http://localhost:1234/eventos
   ```

2. **Verifica que las rutas estén registradas en `index.js`**

3. **Revisa los logs del servidor** para ver si hay errores

---

## Error: TICKETMASTER_API_KEY no configurado

### Síntoma
```json
{
  "error": "Token de Ticketmaster no configurado"
}
```

### Solución
1. **Crea el archivo `.env`** (si no existe):
   ```bash
   cp .env.example .env
   ```

2. **Agrega tu API Key de Ticketmaster:**
   ```env
   TICKETMASTER_API_KEY=tu_api_key_real_aqui
   ```

3. **Obtén una API Key:**
   - Ve a: https://developer.ticketmaster.com/
   - Crea una cuenta
   - Crea una aplicación
   - Copia el "Consumer Key"

4. **Reinicia el servidor**

---

## Error: No se pudo obtener el precio del evento

### Síntoma
```json
{
  "error": "No se pudo obtener el precio del evento",
  "info": "Este evento no tiene información de precios disponible en Ticketmaster"
}
```

### Causa
El evento seleccionado no tiene información de precios en la API de Ticketmaster.

### Solución
- **Prueba con otro evento** que sí tenga precios publicados
- Los eventos más populares suelen tener precios
- Verifica que el evento tenga el campo `priceRanges` en la respuesta de la API

---

## MySQL se detiene automáticamente

### Solución
Configura MySQL para que inicie automáticamente:

**PowerShell (como Administrador):**
```powershell
Set-Service -Name "MySQL80" -StartupType Automatic
```

**O desde Servicios de Windows:**
1. Win + R → `services.msc`
2. MySQL80 → Clic derecho → Propiedades
3. Tipo de inicio: **Automático**
4. Aplicar → Aceptar

---

## Nodemon no reinicia automáticamente

### Solución
1. **Verifica que nodemon esté instalado:**
   ```bash
   npm list nodemon
   ```

2. **Si no está instalado:**
   ```bash
   npm install --save-dev nodemon
   ```

3. **Reinicia manualmente escribiendo `rs` en el terminal**

---

## Base de datos con nombre antiguo (TicketmasterDB)

### Solución
Si ya tienes una base de datos con el nombre antiguo:

**Opción 1: Renombrar (no recomendado)**
MySQL no soporta RENAME DATABASE. Usa:
```bash
mysqldump -u root -p TicketmasterDB > backup.sql
mysql -u root -p -e "CREATE DATABASE TFGSilvyDB"
mysql -u root -p TFGSilvyDB < backup.sql
mysql -u root -p -e "DROP DATABASE TicketmasterDB"
```

**Opción 2: Crear nueva base de datos (recomendado)**
```bash
mysql -u root -p < database/schema.sql
```

---

## Script de Verificación Rápida

Crea un archivo `check-system.ps1`:

```powershell
Write-Host "=== Verificación del Sistema ===" -ForegroundColor Cyan

# 1. MySQL
Write-Host "`n1. Estado de MySQL:" -ForegroundColor Yellow
$mysqlService = Get-Service -Name "MySQL80" -ErrorAction SilentlyContinue
if ($mysqlService) {
    Write-Host "   Status: $($mysqlService.Status)" -ForegroundColor $(if ($mysqlService.Status -eq 'Running') { 'Green' } else { 'Red' })
} else {
    Write-Host "   MySQL no encontrado" -ForegroundColor Red
}

# 2. Node.js
Write-Host "`n2. Node.js:" -ForegroundColor Yellow
node --version

# 3. npm
Write-Host "`n3. npm:" -ForegroundColor Yellow
npm --version

# 4. Archivo .env
Write-Host "`n4. Archivo .env:" -ForegroundColor Yellow
if (Test-Path ".env") {
    Write-Host "   Existe ✓" -ForegroundColor Green
} else {
    Write-Host "   No existe ✗" -ForegroundColor Red
    Write-Host "   Crea .env desde .env.example" -ForegroundColor Gray
}

# 5. node_modules
Write-Host "`n5. Dependencias:" -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "   Instaladas ✓" -ForegroundColor Green
} else {
    Write-Host "   No instaladas ✗" -ForegroundColor Red
    Write-Host "   Ejecuta: npm install" -ForegroundColor Gray
}

Write-Host "`n================================" -ForegroundColor Cyan
```

Ejecuta:
```powershell
.\check-system.ps1
```

---

## ¿Necesitas Más Ayuda?

1. **Revisa los logs del servidor** - Suelen dar pistas sobre el error
2. **Consulta la documentación** - `README.md`, `SETUP_GUIDE.md`
3. **Verifica la configuración** - `.env`, archivos de modelo
4. **Reinicia todo** - MySQL, servidor Node.js

### Comandos Útiles

```bash
# Ver logs en tiempo real
npm run dev

# Reiniciar manualmente (en el terminal de nodemon)
rs

# Verificar puerto
netstat -ano | findstr :1234

# Verificar MySQL
mysql -u root -p -e "SHOW DATABASES;"
```
