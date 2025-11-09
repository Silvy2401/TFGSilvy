# 📖 Ejemplos de Respuestas de la API

Este documento muestra ejemplos de las respuestas que recibirás de los diferentes endpoints.

## Eventos

### GET /eventos

**Respuesta exitosa:**
```json
{
  "_embedded": {
    "events": [
      {
        "id": "vvG1ZZZZZZZZZZZZ",
        "name": "Concierto de Rock",
        "type": "event",
        "url": "https://www.ticketmaster.com/event/123",
        "locale": "es-es",
        "images": [
          {
            "url": "https://example.com/image.jpg",
            "width": 1024,
            "height": 683
          }
        ],
        "dates": {
          "start": {
            "localDate": "2025-12-31",
            "localTime": "20:00:00",
            "dateTime": "2025-12-31T20:00:00Z"
          },
          "timezone": "Europe/Madrid"
        },
        "classifications": [
          {
            "segment": {
              "id": "KZFzniwnSyZfZ7v7nJ",
              "name": "Music"
            },
            "genre": {
              "id": "KnvZfZ7vAeA",
              "name": "Rock"
            }
          }
        ],
        "_embedded": {
          "venues": [
            {
              "name": "WiZink Center",
              "city": {
                "name": "Madrid"
              },
              "country": {
                "name": "Spain",
                "countryCode": "ES"
              }
            }
          ]
        },
        "priceRanges": [
          {
            "min": 35.0,
            "max": 85.0,
            "currency": "EUR"
          }
        ]
      }
    ]
  },
  "page": {
    "size": 20,
    "totalElements": 150,
    "totalPages": 8,
    "number": 0
  }
}
```

## Recintos

### GET /eventos/recintos/:id

**Respuesta exitosa:**
```json
{
  "id": "KovZpZAEAakA",
  "name": "WiZink Center",
  "type": "venue",
  "url": "https://www.ticketmaster.com/wizink-center-tickets-madrid/venue/12345",
  "locale": "es-es",
  "images": [
    {
      "url": "https://example.com/venue.jpg"
    }
  ],
  "city": {
    "name": "Madrid"
  },
  "country": {
    "name": "Spain",
    "countryCode": "ES"
  },
  "address": {
    "line1": "Avenida Felipe II, s/n"
  },
  "location": {
    "longitude": "-3.6681245",
    "latitude": "40.4226883"
  },
  "parkingDetail": "Parking disponible",
  "accessibleSeatingDetail": "Accesible para personas con movilidad reducida"
}
```

## Usuarios

### POST /usuarios/registro

**Respuesta exitosa:**
```json
{
  "message": "Usuario registrado exitosamente",
  "usuario": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

**Error - Email duplicado:**
```json
{
  "error": "El email ya está registrado"
}
```

### POST /usuarios/login

**Respuesta exitosa:**
```json
{
  "message": "Login exitoso",
  "usuario": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

**Error - Credenciales incorrectas:**
```json
{
  "error": "Credenciales incorrectas"
}
```

### GET /usuarios/perfil/:id

**Respuesta exitosa:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "fecha_registro": "2025-11-01T10:30:00.000Z"
}
```

## Favoritos

### GET /usuarios/:userId/favoritos

**Respuesta exitosa:**
```json
[
  {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "evento_id": "vvG1ZZZZZZZZZZZZ",
    "evento_nombre": "Concierto de Rock",
    "evento_fecha": "2025-12-31T20:00:00.000Z",
    "evento_imagen": "https://example.com/imagen.jpg",
    "fecha_agregado": "2025-11-01T15:20:00.000Z"
  },
  {
    "id": "770e8400-e29b-41d4-a716-446655440002",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "evento_id": "vvG2YYYYYYYYYYYYY",
    "evento_nombre": "Festival de Jazz",
    "evento_fecha": "2025-11-15T19:00:00.000Z",
    "evento_imagen": "https://example.com/imagen2.jpg",
    "fecha_agregado": "2025-11-02T10:15:00.000Z"
  }
]
```

### POST /usuarios/:userId/favoritos

**Respuesta exitosa:**
```json
{
  "message": "Evento agregado a favoritos"
}
```

## Carrito

### GET /usuarios/:userId/carrito

**Respuesta exitosa:**
```json
[
  {
    "id": "880e8400-e29b-41d4-a716-446655440003",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "evento_id": "vvG1ZZZZZZZZZZZZ",
    "evento_nombre": "Concierto de Rock",
    "evento_fecha": "2025-12-31T20:00:00.000Z",
    "evento_imagen": "https://example.com/imagen.jpg",
    "precio": 45.50,
    "cantidad": 2,
    "fecha_agregado": "2025-11-01T16:00:00.000Z"
  }
]
```

### POST /usuarios/:userId/carrito

**Request Body:**
```json
{
  "evento_id": "vvG1ZZZZZZZZZZZZ",
  "evento_nombre": "Concierto de Rock",
  "evento_fecha": "2025-12-31T20:00:00Z",
  "evento_imagen": "https://example.com/imagen.jpg",
  "cantidad": 2
}
```

**Nota:** El precio se obtiene automáticamente desde la API de Ticketmaster.

**Respuesta exitosa:**
```json
{
  "message": "Entrada agregada al carrito",
  "precio": 45.50,
  "currency": "EUR",
  "precio_rango": "45.50 - 85.00 EUR"
}
```

**Error - Sin precio disponible:**
```json
{
  "error": "No se pudo obtener el precio del evento",
  "info": "Este evento no tiene información de precios disponible en Ticketmaster"
}
```

## Entradas

### GET /usuarios/:userId/entradas/compradas

**Respuesta exitosa:**
```json
[
  {
    "id": "990e8400-e29b-41d4-a716-446655440004",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "evento_id": "vvG3XXXXXXXXXXXX",
    "evento_nombre": "Partido de Fútbol",
    "evento_fecha": "2025-11-20T21:00:00.000Z",
    "evento_imagen": "https://example.com/imagen3.jpg",
    "precio": 60.00,
    "cantidad": 1,
    "fecha_compra": "2025-10-15T12:00:00.000Z"
  },
  {
    "id": "aa0e8400-e29b-41d4-a716-446655440005",
    "usuario_id": "550e8400-e29b-41d4-a716-446655440000",
    "evento_id": "vvG4WWWWWWWWWWWW",
    "evento_nombre": "Obra de Teatro",
    "evento_fecha": "2025-11-25T20:30:00.000Z",
    "evento_imagen": "https://example.com/imagen4.jpg",
    "precio": 35.00,
    "cantidad": 2,
    "fecha_compra": "2025-10-20T09:30:00.000Z"
  }
]
```

### POST /usuarios/:userId/comprar

**Respuesta exitosa:**
```json
{
  "message": "Compra realizada exitosamente",
  "entradas_compradas": 3
}
```

**Error - Carrito vacío:**
```json
{
  "error": "Error al realizar compra",
  "detalles": "El carrito está vacío"
}
```

## Géneros

### GET /eventos/generos

**Respuesta exitosa:**
```json
{
  "_embedded": {
    "genres": [
      {
        "id": "KnvZfZ7vAeA",
        "name": "Rock"
      },
      {
        "id": "KnvZfZ7vAv6",
        "name": "Jazz"
      },
      {
        "id": "KnvZfZ7vAva",
        "name": "Classical"
      },
      {
        "id": "KnvZfZ7vAvv",
        "name": "Pop"
      }
    ]
  },
  "page": {
    "size": 500,
    "totalElements": 150,
    "totalPages": 1,
    "number": 0
  }
}
```

## Errores Comunes

### Error 500 - Token no configurado

```json
{
  "error": "Token de Ticketmaster no configurado"
}
```

### Error 400 - Parámetros faltantes

```json
{
  "error": "Se requiere el parámetro \"nombreArtista\""
}
```

### Error 404 - Recurso no encontrado

```json
{
  "error": "Usuario no encontrado"
}
```

### Error 409 - Conflicto (Email duplicado)

```json
{
  "error": "El email ya está registrado"
}
```

### Error de la API de Ticketmaster

```json
{
  "error": "Error al contactar la API de Ticketmaster",
  "detalles": {
    "fault": {
      "faultstring": "Invalid ApiKey",
      "detail": {
        "errorcode": "oauth.v2.InvalidApiKey"
      }
    }
  }
}
```
