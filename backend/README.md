# 🎫 API de Ticketmaster - Proyecto TFG

API RESTful desarrollada con Node.js y Express que integra la API de Ticketmaster para la gestión de eventos, recintos, usuarios y compra de entradas.

## 📋 Características

- ✅ Búsqueda de eventos de Ticketmaster con múltiples filtros
- ✅ Búsqueda de eventos por artista
- ✅ Búsqueda de eventos por tipo y género
- ✅ Consulta de recintos (venues)
- ✅ Sistema de usuarios con registro y login
- ✅ Gestión de eventos favoritos
- ✅ Carrito de compras para entradas
- ✅ **Precios automáticos desde la API de Ticketmaster**
- ✅ Historial de compras
- ✅ Arquitectura MVC (Model-View-Controller)

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MySQL** - Base de datos
- **Axios** - Cliente HTTP para llamadas a la API de Ticketmaster
- **dotenv** - Gestión de variables de entorno

## 📁 Estructura del Proyecto

```
nodesql/
├── Controllers/           # Controladores (lógica de negocio)
│   ├── eventController.js
│   ├── venueController.js
│   ├── userController.js
│   └── ticketController.js
├── Models/               # Modelos (acceso a datos)
│   └── mysql/
│       ├── userModel.js
│       └── ticketModel.js
├── routes/               # Rutas (endpoints)
│   ├── eventos/
│   │   ├── eventos.js
│   │   └── recintos.js
│   └── usuarios/
│       ├── usuarios.js
│       └── entradas.js
├── database/             # Scripts de base de datos
│   └── schema.sql
├── index.js              # Configuración de la aplicación
├── server_mysql.js       # Punto de entrada del servidor
├── .env                  # Variables de entorno (no incluido en git)
├── .env.example          # Ejemplo de variables de entorno
├── api.http              # Ejemplos de peticiones HTTP
└── package.json
```

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd nodesql
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copiar el archivo `.env.example` a `.env` y configurar las variables:

```bash
cp .env.example .env
```

Editar el archivo `.env` con tus credenciales:

```env
TICKETMASTER_API_KEY=tu_api_key_de_ticketmaster

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=TFGSilvyDB
DB_PORT=3306
```

### 4. Crear la base de datos

Ejecutar el script SQL para crear las tablas necesarias:

```bash
mysql -u root -p < database/schema.sql
```

O ejecutar manualmente desde MySQL Workbench o cualquier cliente MySQL.

### 5. Obtener API Key de Ticketmaster

1. Ir a [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
2. Crear una cuenta
3. Crear una nueva aplicación
4. Copiar el API Key y pegarlo en el archivo `.env`

### 6. Ejecutar el servidor

```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:1234`

## 📚 Documentación de la API

Consulta el archivo `API_DOCUMENTATION.md` para ver todos los endpoints disponibles con ejemplos de uso.

### Endpoints Principales

#### Eventos
- `GET /eventos` - Listar todos los eventos
- `GET /eventos/:id` - Obtener detalles de un evento
- `GET /eventos/artista?nombreArtista=nombre` - Buscar por artista
- `GET /eventos/tipo/:tipo` - Filtrar por tipo
- `GET /eventos/generos` - Listar géneros disponibles

#### Recintos
- `GET /eventos/recintos` - Listar recintos
- `GET /eventos/recintos/:id` - Detalles de un recinto

#### Usuarios
- `POST /usuarios/registro` - Registrar usuario
- `POST /usuarios/login` - Iniciar sesión
- `GET /usuarios/perfil/:id` - Ver perfil
- `GET /usuarios/:userId/favoritos` - Ver favoritos
- `POST /usuarios/:userId/favoritos` - Agregar favorito

#### Entradas
- `GET /usuarios/:userId/entradas/compradas` - Ver entradas compradas
- `GET /usuarios/:userId/carrito` - Ver carrito
- `POST /usuarios/:userId/carrito` - Agregar al carrito
- `POST /usuarios/:userId/comprar` - Realizar compra

## 🧪 Probar la API

Puedes usar el archivo `api.http` incluido en el proyecto con la extensión **REST Client** de VS Code, o usar herramientas como:

- **Postman**
- **Insomnia**
- **Thunder Client** (extensión de VS Code)

## 🗄️ Base de Datos

El proyecto utiliza MySQL con la base de datos **TFGSilvyDB** que contiene las siguientes tablas:

- **usuarios** - Información de usuarios registrados
- **eventos_favoritos** - Eventos marcados como favoritos
- **carrito** - Entradas en el carrito de compras
- **entradas** - Entradas compradas por los usuarios

Ver `database/schema.sql` para más detalles.

## 🔒 Seguridad

⚠️ **IMPORTANTE**: Este es un proyecto educativo. En producción deberías:

- Usar bcrypt para hashear las contraseñas
- Implementar JWT para autenticación
- Validar y sanitizar todas las entradas
- Usar HTTPS
- Implementar rate limiting
- Agregar validación de permisos y roles

## 📝 Notas de Desarrollo

- Las contraseñas actualmente se guardan en texto plano (solo para desarrollo)
- No hay sistema de autenticación con tokens (se asume que el userId se pasa como parámetro)
- **Los precios de las entradas se obtienen automáticamente desde la API de Ticketmaster**
- Si un evento no tiene precios disponibles en Ticketmaster, no se podrá agregar al carrito

## 🤝 Contribuir

Este es un proyecto de TFG. Si encuentras algún error o tienes sugerencias, por favor abre un issue.

## 📄 Licencia

Este proyecto es para fines educativos.

## 👨‍💻 Autor

Proyecto desarrollado como parte del Trabajo de Fin de Grado (TFG).
