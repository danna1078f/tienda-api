# tienda-api

API REST de una tienda construida con Node.js, Express 5, TypeScript y MongoDB.
Arquitectura por capas (rutas → controlador → servicio → repositorio).

## Instalación

```bash
npm install
```

El archivo `.env` ya viene creado con tu URI de MongoDB.

## Cargar los 15 productos de ejemplo

```bash
npm run seed
```

Atención: borra los productos existentes y vuelve a insertar los 15.

## Ejecución

```bash
npm run dev                  # desarrollo con recarga
npm run build && npm start   # producción
```

## Endpoints de productos

Base URL: `http://localhost:3000/api/v1/products`

| Método | Ruta                | Descripción                       |
| ------ | ------------------- | --------------------------------- |
| POST   | /                   | Crea un producto                  |
| GET    | /                   | Lista todos los productos         |
| GET    | /?category=Hogar    | Filtra por categoría              |
| GET    | /:id                | Obtiene un producto por id        |
| PUT    | /:id                | Actualiza un producto             |
| DELETE | /:id                | Elimina un producto               |

Ejemplo de cuerpo para crear (POST):

```json
{
  "name": "Almohada ortopédica",
  "description": "Almohada de espuma con memoria",
  "price": 89900,
  "stock": 30,
  "category": "Hogar"
}
```

Health check: `GET /health`