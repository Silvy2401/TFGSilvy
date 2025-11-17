# 🎫 Ticketmaster Frontend

Frontend moderno y responsive para la aplicación de venta de entradas Ticketmaster, construido con React y Vite.

## 🚀 Características

- ✨ **Diseño moderno y atractivo** con gradientes y animaciones
- 🔍 **Búsqueda avanzada** de eventos por:
  - Palabra clave
  - Artista
  - Género musical
  - Tipo de evento (Música, Deportes, Arte, etc.)
  - Ciudad
- 📱 **Totalmente responsive** - se adapta a todos los dispositivos
- ⚡ **Carga dinámica** de eventos con paginación
- 🎨 **Tarjetas de eventos** con imágenes, precios, fechas y ubicación
- 🎭 **Componentes reutilizables** y bien organizados

## 📋 Prerrequisitos

- Node.js (v16 o superior)
- pnpm (recomendado) o npm
- Backend de Ticketmaster corriendo en `http://localhost:1234`

## 🛠️ Instalación

1. Navega al directorio del frontend:
```bash
cd frontend
```

2. Instala las dependencias:
```bash
pnpm install
# o
npm install
```

## 🏃‍♂️ Ejecución

### Modo desarrollo
```bash
pnpm dev
# o
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Build para producción
```bash
pnpm build
# o
npm run build
```

### Preview del build
```bash
pnpm preview
# o
npm preview
```

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Cabecera.jsx    # Cabecera con navegación
│   │   ├── EventCard.jsx   # Tarjeta de evento individual
│   │   ├── EventsList.jsx  # Lista de eventos con lógica
│   │   ├── HeroBanner.jsx  # Banner principal
│   │   ├── ListaCabecera.jsx # Menú de navegación
│   │   ├── Pagina.jsx      # Componente principal
│   │   ├── PiePagina.jsx   # Footer
│   │   └── SearchBar.jsx   # Barra de búsqueda
│   ├── css/                 # Estilos CSS
│   │   ├── Estilo_Index.css
│   │   ├── EventCard.css
│   │   ├── EventsList.css
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── HeroBanner.css
│   │   └── SearchBar.css
│   ├── assets/             # Imágenes y recursos
│   ├── main.jsx           # Punto de entrada
│   └── index.css          # Estilos globales
├── public/                # Archivos públicos
├── index.html            # HTML principal
├── package.json
└── vite.config.js       # Configuración de Vite
```

## 🎨 Componentes Principales

### SearchBar
Barra de búsqueda con múltiples opciones de filtrado:
- Radio buttons para seleccionar tipo de búsqueda
- Input dinámico según el tipo seleccionado
- Campo opcional para ciudad
- Botones de buscar y limpiar

### EventCard
Tarjeta individual de evento que muestra:
- Imagen del evento
- Título y género
- Fecha y hora
- Ubicación (venue y ciudad)
- Rango de precios
- Botones de acción (ver detalles y comprar)

### EventsList
Componente principal que:
- Gestiona el estado de los eventos
- Realiza peticiones al backend
- Implementa paginación
- Maneja loading y errores

### HeroBanner
Banner atractivo en la parte superior con:
- Título principal
- Descripción
- Características destacadas con iconos

## 🎯 API Endpoints Utilizados

El frontend consume los siguientes endpoints del backend:

```javascript
// Obtener todos los eventos
GET /eventos?page=0&size=20&countryCode=ES

// Buscar por palabra clave
GET /eventos?keyword=concierto&city=Madrid

// Buscar por artista
GET /eventos/artista?nombreArtista=Estopa

// Buscar por género
GET /eventos/generos?genero=Rock

// Buscar por tipo
GET /eventos/tipo/Music
```

## 🎨 Paleta de Colores

```css
--color1: #6ac4c9;  /* Turquesa principal */
--color2: white;    /* Blanco */
--color3: #2a2b2a;  /* Negro/gris oscuro */
--color4: crimson;  /* Rojo para botones */
--color5: #96dbde;  /* Turquesa claro */
```

## 📱 Breakpoints Responsive

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px
- Small Mobile: < 480px

## 🔧 Tecnologías Utilizadas

- **React 19** - Librería UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos con Flexbox y Grid
- **Fetch API** - Peticiones HTTP

## 🚀 Próximas Mejoras

- [ ] Autenticación de usuarios
- [ ] Carrito de compras
- [ ] Favoritos
- [ ] Filtros avanzados
- [ ] Vista de detalles de evento
- [ ] Integración con sistema de pagos
- [ ] Modo oscuro/claro

## 📝 Notas Importantes

1. **Backend requerido**: Asegúrate de que el backend esté corriendo en `http://localhost:1234`
2. **CORS**: El backend debe tener CORS configurado para aceptar peticiones desde el frontend
3. **Imágenes**: Las imágenes de eventos vienen de la API de Ticketmaster

## 🐛 Solución de Problemas

### El frontend no se conecta al backend
- Verifica que el backend esté corriendo en el puerto 1234
- Revisa la configuración de CORS en el backend

### Las imágenes no cargan
- Verifica la conexión a internet
- Las imágenes provienen de servidores de Ticketmaster

### Error de compilación
```bash
# Limpia node_modules y reinstala
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 👥 Contribución

Este es un proyecto educativo. Para contribuir:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es solo para propósitos educativos.
