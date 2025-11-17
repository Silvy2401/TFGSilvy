# 🎨 Guía Visual de la Aplicación Ticketmaster

## 📸 Componentes Principales

### 🎯 1. Hero Banner
```
┌─────────────────────────────────────────────────────┐
│  🎵 Encuentra tus eventos favoritos                 │
│  Descubre conciertos, festivales y eventos en vivo  │
│                                                     │
│  🎤 Miles de eventos  🎫 Compra segura  ⚡ Al instante│
└─────────────────────────────────────────────────────┘
```
**Características:**
- Gradiente violeta/morado
- Animaciones fade-in
- Iconos con bounce animation
- Texto centrado y llamativo

---

### 🔍 2. Barra de Búsqueda
```
┌──────────────────────────────────────────────────────────┐
│            🎵 Buscar Eventos                             │
│                                                          │
│  ○ Por palabra clave  ○ Por artista                     │
│  ○ Por género         ○ Por tipo                        │
│                                                          │
│  ┌──────────────────────────────────────────┐           │
│  │ Buscar eventos...                        │           │
│  └──────────────────────────────────────────┘           │
│  ┌──────────────────────────────────────────┐           │
│  │ Ciudad (opcional)                        │           │
│  └──────────────────────────────────────────┘           │
│                                                          │
│     [🔍 Buscar]      [🔄 Limpiar]                       │
└──────────────────────────────────────────────────────────┘
```
**Características:**
- Selección de tipo de búsqueda con radio buttons
- Input dinámico según selección
- Filtro opcional por ciudad
- Botones con hover effects
- Fondo con gradiente

---

### 🎫 3. Tarjeta de Evento
```
┌───────────────────────────────┐
│  ┌─────────────────────────┐  │
│  │                         │  │ [Rock] ← Badge de género
│  │    IMAGEN DEL EVENTO    │  │
│  │                         │  │
│  └─────────────────────────┘  │
│                               │
│  Nombre del Evento            │
│  ────────────────────         │
│                               │
│  📅 15 de Diciembre, 2025    │
│  🕐 20:00                    │
│  📍 WiZink Center, Madrid   │
│  💰 45 - 120 €              │
│                               │
│  [Ver detalles] [Comprar]    │
└───────────────────────────────┘
```
**Características:**
- Imagen con hover zoom
- Badge de género flotante
- Información completa del evento
- Botones de acción
- Sombra y elevación en hover
- Diseño card moderno

---

### 📱 4. Grid de Eventos
```
Desktop (> 1024px):
┌────┐ ┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │ │    │
└────┘ └────┘ └────┘ └────┘
┌────┐ ┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │ │    │
└────┘ └────┘ └────┘ └────┘

Tablet (768px - 1024px):
┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │
└────┘ └────┘ └────┘
┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │
└────┘ └────┘ └────┘

Mobile (< 768px):
┌────┐ ┌────┐
│    │ │    │
└────┘ └────┘
┌────┐ ┌────┐
│    │ │    │
└────┘ └────┘

Mobile Small (< 480px):
┌────┐
│    │
└────┘
┌────┐
│    │
└────┘
```

---

### 📊 5. Estados de la Aplicación

#### Loading
```
┌─────────────────────┐
│                     │
│       ⟳            │
│                     │
│  Cargando eventos...│
│                     │
└─────────────────────┘
```

#### Error
```
┌─────────────────────────────┐
│  ❌ Error al cargar eventos │
│                             │
│  (mensaje de error)         │
└─────────────────────────────┘
```

#### Sin Resultados
```
┌─────────────────────────────────┐
│    😕 No se encontraron eventos │
│                                 │
│ Intenta con otros criterios de  │
│          búsqueda               │
└─────────────────────────────────┘
```

---

### 📑 6. Footer
```
┌─────────────────────────────────────────────────────────┐
│  🎫 Ticketmaster     Enlaces rápidos    Contacto       │
│  Tu plataforma      • Eventos          📧 info@...    │
│  de confianza       • Artistas         📱 +34 900... │
│                     • Recintos         📍 Madrid      │
│                     • Ayuda                           │
│                                                        │
│             Síguenos: 📘 🐦 📷 📺                      │
│                                                        │
│         © 2025 Ticketmaster. Todos los derechos       │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Paleta de Colores Visual

### Colores Principales
```
┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐
│        │  │        │  │        │  │        │
│ #6ac4c9│  │ #667eea│  │ #2a2b2a│  │ crimson│
│ (Cyan) │  │(Violeta)│  │(Oscuro)│  │ (Rojo) │
└────────┘  └────────┘  └────────┘  └────────┘
  Primario   Secundario   Fondo      Acento
```

### Gradientes Usados

**SearchBar & HeroBanner:**
```
     🟣 → 🟪
#667eea → #764ba2
  (Violeta a Morado)
```

**EventCard & Background:**
```
     🔵 → 🔷
#001a3a → #003366
  (Azul oscuro)
```

**Header:**
```
     ⬛ → ⬛
#2a2b2a → #1a1a1a
  (Gris oscuro a Negro)
```

---

## 🎭 Efectos y Animaciones

### Hover Effects
```
Normal → Hover

[Botón]     →    [Botón]↑
                (translateY -3px)

[Card]      →    [Card]↑ + ✨
                (elevación + sombra)

[Imagen]    →    [Imagen]🔍
                (zoom 1.1x)
```

### Loading Animation
```
⟲  →  ⟳  →  ⟲  →  ⟳
  (Spinner infinito)
```

### Fade In
```
Opacidad: 0% → 100%
Posición: -30px → 0px
Duración: 0.8s
```

---

## 📐 Estructura Layout

### Desktop Layout
```
┌─────────────────────────────────────────────┐
│  [Logo]    [Inicio][Eventos][...]   Header │
├─────────────────────────────────────────────┤
│          HERO BANNER                        │
├─────────────────────────────────────────────┤
│          SEARCH BAR                         │
├─────────────────────────────────────────────┤
│                                             │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐  Events Grid    │
│  │   │ │   │ │   │ │   │                  │
│  └───┘ └───┘ └───┘ └───┘                  │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐                  │
│  │   │ │   │ │   │ │   │                  │
│  └───┘ └───┘ └───┘ └───┘                  │
│                                             │
│       [Cargar más eventos]                  │
├─────────────────────────────────────────────┤
│          FOOTER                             │
└─────────────────────────────────────────────┘
```

### Mobile Layout
```
┌───────────────┐
│   [Logo]      │ Header
│  [Menu ≡]     │
├───────────────┤
│  HERO BANNER  │
├───────────────┤
│  SEARCH BAR   │
├───────────────┤
│  ┌─────────┐  │
│  │ Event 1 │  │
│  └─────────┘  │
│  ┌─────────┐  │
│  │ Event 2 │  │
│  └─────────┘  │
│  ┌─────────┐  │
│  │ Event 3 │  │
│  └─────────┘  │
│               │
│ [Cargar más]  │
├───────────────┤
│    FOOTER     │
└───────────────┘
```

---

## 🔄 Flujo de Usuario

```
    INICIO
      ↓
   [Hero Banner]
      ↓
   [Ver búsqueda]
      ↓
   Seleccionar tipo: ┌──────────┬──────────┬─────────┐
                     │ Keyword  │ Artista  │ Género  │ Tipo
                     └──────────┴──────────┴─────────┘
      ↓
   Ingresar valor + Ciudad (opcional)
      ↓
   Click [🔍 Buscar]
      ↓
   ⟳ Loading...
      ↓
   [Grid de eventos]
      ↓
   ┌────────────┬────────────┐
   │ Ver más    │ Sin más    │
   │ [Cargar +] │ resultados │
   └────────────┴────────────┘
      ↓
   ┌──────────────┬──────────────┐
   │ Ver detalles │ Comprar      │
   │ (Ticketmaster)│ entradas    │
   └──────────────┴──────────────┘
```

---

## 🎯 Tipos de Búsqueda Soportados

### 1. Por Palabra Clave
```
Ejemplos:
• "concierto"
• "festival"
• "rock"
• "música en vivo"
```

### 2. Por Artista
```
Ejemplos:
• "Estopa"
• "Rosalía"
• "Alejandro Sanz"
• "C. Tangana"
```

### 3. Por Género
```
Ejemplos:
• "Rock"
• "Pop"
• "Jazz"
• "Electrónica"
• "Reggaeton"
```

### 4. Por Tipo
```
Opciones:
• 🎵 Música
• ⚽ Deportes
• 🎭 Arte y Teatro
• 👨‍👩‍👧 Familia
• 🎬 Cine
• 📦 Otros
```

---

## 💡 Tips de UX Implementados

✅ **Feedback Visual**: Spinner mientras carga
✅ **Estados Claros**: Loading, error, sin resultados
✅ **Hover Effects**: En todos los elementos interactivos
✅ **Responsive Design**: Funciona en todos los dispositivos
✅ **Accesibilidad**: Iconos + texto descriptivo
✅ **Performance**: Paginación para evitar cargas pesadas
✅ **Usabilidad**: Búsqueda intuitiva con radio buttons
✅ **Diseño Coherente**: Paleta de colores consistente
✅ **Animaciones Sutiles**: Mejoran UX sin distraer
✅ **Información Clara**: Toda la info importante visible

---

## 🚀 Cómo Probar Cada Funcionalidad

### Búsqueda por Artista
1. Selecciona radio "Por artista"
2. Escribe "Estopa"
3. (Opcional) Añade ciudad "Madrid"
4. Click en 🔍 Buscar

### Búsqueda por Género
1. Selecciona radio "Por género"
2. Escribe "Rock"
3. Click en 🔍 Buscar

### Búsqueda por Tipo
1. Selecciona radio "Por tipo"
2. Elige "Música" del dropdown
3. Click en 🔍 Buscar

### Paginación
1. Scroll al final de la lista
2. Click en "Cargar más eventos"
3. Observa como se añaden más eventos

### Reset
1. Después de cualquier búsqueda
2. Click en 🔄 Limpiar
3. Vuelve a mostrar todos los eventos

---

**🎉 ¡Disfruta de tu nueva aplicación Ticketmaster!**
