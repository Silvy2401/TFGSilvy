# 🚀 Guía de Inicio Rápido - Ticketmaster App

Esta guía te ayudará a poner en marcha tanto el backend como el frontend de la aplicación.

## 📋 Requisitos Previos

- Node.js v16 o superior
- pnpm (recomendado) o npm
- MySQL instalado y corriendo
- Una API Key de Ticketmaster (obtenerla en https://developer.ticketmaster.com/)

## ⚙️ Configuración Inicial

### 1. Backend

```bash
# Navegar al directorio del backend
cd backend

# Instalar dependencias
pnpm install

# Configurar variables de entorno
# Copia .env.example a .env y configura tus credenciales
cp .env.example .env

# Edita el archivo .env con tus datos:
# - TICKETMASTER_API_KEY=tu_api_key_aqui
# - DB_HOST=localhost
# - DB_USER=root
# - DB_PASSWORD=tu_password
# - DB_NAME=ticketmaster_db
```

### 2. Base de Datos

```bash
# En el directorio backend, ejecuta el script de schema
# Puedes usar MySQL Workbench o línea de comandos

# Opción 1: Línea de comandos
mysql -u root -p < database/schema.sql

# Opción 2: Importar en MySQL Workbench
# Abre database/schema.sql y ejecútalo
```

### 3. Frontend

```bash
# Navegar al directorio del frontend
cd ../frontend

# Instalar dependencias
pnpm install
```

## 🏃‍♂️ Ejecución

### Iniciar el Backend

```bash
# En el directorio backend
cd backend
pnpm start

# O para desarrollo con auto-reload
node --watch server_mysql.js
```

El backend estará disponible en: `http://localhost:1234`

### Iniciar el Frontend

```bash
# En una nueva terminal, navegar al directorio frontend
cd frontend
pnpm dev
```

El frontend estará disponible en: `http://localhost:5173`

## 🎯 Probar la Aplicación

1. **Abre tu navegador** y ve a `http://localhost:5173`

2. **Verás la página principal** con:
   - Banner hero con título atractivo
   - Barra de búsqueda con múltiples opciones
   - Grid de eventos disponibles

3. **Prueba las búsquedas**:
   - Por palabra clave: "concierto", "festival", etc.
   - Por artista: "Estopa", "Rosalía", etc.
   - Por género: "Rock", "Pop", "Jazz", etc.
   - Por tipo: Música, Deportes, Arte y Teatro, etc.
   - Añade ciudad: "Madrid", "Barcelona", "Valencia", etc.

4. **Explora los eventos**:
   - Click en "Ver detalles" para ir a Ticketmaster
   - Click en "Comprar entradas" (funcionalidad en desarrollo)
   - Scroll hacia abajo para cargar más eventos

## 🔧 Scripts Disponibles

### Backend
```bash
pnpm start          # Iniciar servidor
node --watch server_mysql.js  # Modo desarrollo con auto-reload
```

### Frontend
```bash
pnpm dev           # Servidor de desarrollo
pnpm build         # Build para producción
pnpm preview       # Preview del build
pnpm lint          # Ejecutar ESLint
```

## 🎨 Características Implementadas

### Frontend
- ✅ Barra de búsqueda avanzada
- ✅ Búsqueda por artista, género, tipo y palabra clave
- ✅ Tarjetas de eventos con toda la información
- ✅ Diseño responsive para móviles
- ✅ Paginación de resultados
- ✅ Estados de carga y error
- ✅ Banner hero animado
- ✅ Footer informativo

### Backend
- ✅ API REST con Express
- ✅ Integración con Ticketmaster API
- ✅ Endpoints para eventos, artistas, géneros y tipos
- ✅ CORS configurado
- ✅ Base de datos MySQL para usuarios y tickets
- ✅ Sistema de gestión de entradas

## 🐛 Solución de Problemas Comunes

### Error: "Cannot connect to backend"
```bash
# Verifica que el backend esté corriendo
# Terminal 1:
cd backend
pnpm start
```

### Error: "Cannot connect to MySQL"
```bash
# Verifica las credenciales en .env
# Verifica que MySQL esté corriendo:
mysql -u root -p
```

### Error: "CORS policy"
```bash
# El CORS ya está configurado en index.js
# Asegúrate de que el backend esté en el puerto 1234
```

### No aparecen eventos
```bash
# Verifica tu API Key de Ticketmaster en .env
# Prueba hacer una petición directa:
curl http://localhost:1234/eventos
```

### Puerto 5173 ya en uso
```bash
# Cambia el puerto en vite.config.js o mata el proceso:
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:5173 | xargs kill -9
```

## 📱 Diseño Responsive

La aplicación se adapta a:
- 📱 Móviles (< 480px)
- 📱 Tablets (480px - 768px)
- 💻 Laptops (768px - 1024px)
- 🖥️ Desktops (> 1024px)

## 🎯 Endpoints Principales del Backend

```
GET  /eventos                    - Todos los eventos
GET  /eventos/:id                - Evento específico
GET  /eventos/artista            - Buscar por artista
GET  /eventos/generos            - Lista de géneros
GET  /eventos/generos?genero=X   - Eventos por género
GET  /eventos/tipo/:tipo         - Eventos por tipo
GET  /eventos/recintos           - Lista de recintos
GET  /eventos/recintos/:id       - Recinto específico
```

## 🚀 Próximos Pasos

1. **Autenticación de usuarios**
   - Login/Register
   - Gestión de perfil

2. **Carrito de compras**
   - Añadir eventos al carrito
   - Gestión de cantidades

3. **Sistema de pagos**
   - Integración con Stripe/PayPal
   - Confirmación de compra

4. **Mis entradas**
   - Ver tickets comprados
   - Descargar PDF

5. **Favoritos**
   - Marcar eventos favoritos
   - Notificaciones

## 📚 Documentación Adicional

- [API Documentation](backend/API_DOCUMENTATION.md)
- [Frontend README](frontend/FRONTEND_README.md)
- [Backend README](backend/README.md)

## 💡 Tips de Desarrollo

1. **Usa React DevTools** para debuggear componentes
2. **Network tab** del navegador para ver las peticiones
3. **Console logs** ya están configurados en el backend
4. **Hot reload** está activo tanto en frontend como backend

## 🎉 ¡Listo!

Tu aplicación de Ticketmaster debería estar funcionando perfectamente. 

🌟 **Happy Coding!** 🌟
