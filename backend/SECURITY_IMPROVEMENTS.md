# 🔐 Mejoras de Seguridad y Buenas Prácticas

## ⚠️ ADVERTENCIAS IMPORTANTES

Este proyecto es un **prototipo educativo** y **NO está listo para producción**. A continuación se listan las mejoras necesarias antes de usar este código en un entorno real.

---

## 🚨 Problemas de Seguridad Actuales

### 1. Contraseñas en Texto Plano
**Problema:** Las contraseñas se guardan sin encriptar en la base de datos.

**Solución:**
```javascript
// Instalar bcrypt
npm install bcrypt

// En userModel.js
import bcrypt from 'bcrypt';

// Al crear usuario
const hashedPassword = await bcrypt.hash(password, 10);

// Al autenticar
const isValid = await bcrypt.compare(password, user.password);
```

### 2. No hay Autenticación por Tokens
**Problema:** El userId se pasa directamente en la URL, cualquiera podría acceder a datos de otros usuarios.

**Solución:**
```javascript
// Instalar jsonwebtoken
npm install jsonwebtoken

// Generar token al login
import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: '24h' }
);

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
};

// Usar en rutas
EventRouter.get('/:userId/favoritos', authenticateToken, controller.getFavorites);
```

### 3. Credenciales de Base de Datos Hardcodeadas
**Problema:** Las credenciales están directamente en el código.

**Solución:**
```javascript
// Usar variables de entorno
const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    port: process.env.DB_PORT || '3306',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'TicketmasterDB'
};
```

### 4. No hay Validación de Entrada
**Problema:** Los datos del usuario no se validan antes de procesar.

**Solución:**
```javascript
// Usar Zod para validación
import z from 'zod';

const userSchema = z.object({
  nombre: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100)
});

// En el controller
const result = userSchema.safeParse(req.body);
if (!result.success) {
  return res.status(400).json({ error: result.error });
}
```

### 5. CORS muy Permisivo
**Problema:** `Access-Control-Allow-Origin: *` permite peticiones desde cualquier origen.

**Solución:**
```javascript
// Instalar cors
npm install cors

// En index.js
import cors from 'cors';

const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

### 6. No hay Rate Limiting
**Problema:** Alguien podría hacer miles de peticiones y saturar el servidor.

**Solución:**
```javascript
// Instalar express-rate-limit
npm install express-rate-limit

import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 peticiones por ventana
  message: 'Demasiadas peticiones, intenta más tarde'
});

app.use('/usuarios/login', limiter);
app.use('/usuarios/registro', limiter);
```

### 7. Inyección SQL
**Problema:** Aunque usamos prepared statements, hay lugares donde se construyen queries dinámicamente.

**Solución:**
```javascript
// NUNCA hacer esto:
const query = `SELECT * FROM usuarios WHERE email = '${email}'`; // ❌

// SIEMPRE usar parámetros:
const query = 'SELECT * FROM usuarios WHERE email = ?'; // ✅
const [users] = await connection.query(query, [email]);
```

---

## 🛡️ Mejoras de Seguridad Recomendadas

### 1. HTTPS en Producción
```javascript
// Usar certificados SSL/TLS
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app).listen(443);
```

### 2. Variables de Entorno Seguras
```javascript
// Nunca commitear .env
// Usar servicios como AWS Secrets Manager o HashiCorp Vault en producción
```

### 3. Sanitización de HTML
```javascript
// Instalar express-validator
npm install express-validator

import { body, validationResult } from 'express-validator';

app.post('/usuarios/registro', [
  body('email').isEmail().normalizeEmail(),
  body('nombre').trim().escape(),
  // ...
], controller.register);
```

### 4. Prevenir SQL Injection
```javascript
// Ya estamos usando mysql2 con prepared statements,
// pero asegurarse de NUNCA interpolar strings directamente
```

### 5. Headers de Seguridad
```javascript
// Instalar helmet
npm install helmet

import helmet from 'helmet';
app.use(helmet());
```

### 6. Logging y Monitoreo
```javascript
// Instalar morgan y winston
npm install morgan winston

import morgan from 'morgan';
import winston from 'winston';

const logger = winston.createLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

app.use(morgan('combined', { stream: logger.stream }));
```

---

## 🔄 Mejoras de Código Recomendadas

### 1. Centralizar Configuración de BD
```javascript
// config/database.js
export const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
};

// Usar un pool de conexiones en lugar de conexiones individuales
import mysql from 'mysql2/promise';
export const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

### 2. Manejo Centralizado de Errores
```javascript
// middleware/errorHandler.js
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: 'No autorizado' });
  }
  
  res.status(500).json({ error: 'Error interno del servidor' });
};

// En index.js
app.use(errorHandler);
```

### 3. Middleware de Validación Reutilizable
```javascript
// middleware/validators.js
import z from 'zod';

export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error });
    }
    req.validatedData = result.data;
    next();
  };
};

// En rutas
UserRouter.post('/registro', validate(userSchema), controller.register);
```

### 4. Paginación Consistente
```javascript
// middleware/pagination.js
export const paginate = (req, res, next) => {
  const page = parseInt(req.query.page) || 0;
  const size = parseInt(req.query.size) || 20;
  const maxSize = 100;
  
  req.pagination = {
    page: Math.max(0, page),
    size: Math.min(size, maxSize),
    offset: page * Math.min(size, maxSize)
  };
  
  next();
};
```

### 5. Constantes y Configuración
```javascript
// config/constants.js
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  SERVER_ERROR: 500
};

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Credenciales incorrectas',
  EMAIL_EXISTS: 'El email ya está registrado',
  USER_NOT_FOUND: 'Usuario no encontrado'
};
```

---

## 📊 Mejoras de Rendimiento

### 1. Caché de Respuestas de API
```javascript
// Instalar node-cache
npm install node-cache

import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 600 }); // 10 minutos

// En eventController
const cachedEvents = cache.get('events:' + cacheKey);
if (cachedEvents) {
  return res.json(cachedEvents);
}

// ... hacer petición a API ...
cache.set('events:' + cacheKey, response.data);
```

### 2. Índices en Base de Datos
```sql
-- Ya están implementados en schema.sql, pero asegurarse de:
CREATE INDEX idx_evento_id ON entradas(evento_id);
CREATE INDEX idx_usuario_email ON usuarios(email);
```

### 3. Compresión de Respuestas
```javascript
// Instalar compression
npm install compression

import compression from 'compression';
app.use(compression());
```

---

## 🧪 Testing

### 1. Tests Unitarios
```javascript
// Instalar jest y supertest
npm install --save-dev jest supertest

// test/user.test.js
import request from 'supertest';
import { createApp } from '../index.js';

describe('User Registration', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/usuarios/registro')
      .send({
        nombre: 'Test User',
        email: 'test@test.com',
        password: '123456'
      });
    
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('usuario.id');
  });
});
```

---

## 📝 Checklist de Producción

- [ ] Implementar bcrypt para contraseñas
- [ ] Implementar JWT para autenticación
- [ ] Usar variables de entorno para TODA la configuración
- [ ] Implementar HTTPS
- [ ] Agregar validación con Zod en todos los endpoints
- [ ] Implementar rate limiting
- [ ] Agregar helmet para headers de seguridad
- [ ] Implementar CORS restrictivo
- [ ] Agregar logging con winston
- [ ] Implementar manejo centralizado de errores
- [ ] Agregar tests unitarios y de integración
- [ ] Usar pool de conexiones para MySQL
- [ ] Implementar caché para peticiones a API externa
- [ ] Documentar con Swagger/OpenAPI
- [ ] Configurar CI/CD
- [ ] Implementar monitoreo (New Relic, Datadog, etc.)
- [ ] Configurar respaldos automáticos de BD
- [ ] Implementar roles y permisos
- [ ] Sanitizar todas las entradas de usuario
- [ ] Revisar y cerrar todos los vectores de ataque OWASP Top 10

---

## 🎯 Recursos Útiles

- **OWASP Top 10:** https://owasp.org/www-project-top-ten/
- **Node.js Security Checklist:** https://blog.risingstack.com/node-js-security-checklist/
- **Express.js Best Practices:** https://expressjs.com/en/advanced/best-practice-security.html
- **MySQL Security:** https://dev.mysql.com/doc/refman/8.0/en/security.html
