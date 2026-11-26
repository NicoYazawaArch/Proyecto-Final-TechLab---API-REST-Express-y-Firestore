# Proyecto Final TechLab - API REST de Productos

API REST desarrollada con Node.js, Express, ESModules, JWT y Firebase Firestore siguiendo una arquitectura escalable por capas.

## Estructura del proyecto

```
├── index.js
├── package.json
├── .env
├── .env.example
├── .gitignore
└── src/
    ├── config/
    │   └── firebase.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── models/
    │   └── products.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    └── services/
        ├── auth.service.js
        └── products.service.js
```

## Instalación y puesta en marcha

1. Instalar las dependencias:
   ```bash
   npm install
   ```

2. Configurar Firebase Firestore:
   - Crear un proyecto en [Firebase Console](https://console.firebase.google.com/).
   - Habilitar **Firestore Database** y crear la colección `products` con un primer documento de ejemplo (`name`, `price`, `description`, `category`, `stock`).
   - Copiar las credenciales de la app web de Firebase en el archivo `.env`.

3. Configurar `.env`:
   - Completar las variables `FIREBASE_*` y personalizar `JWT_SECRET`, `ADMIN_EMAIL` y `ADMIN_PASSWORD`.

4. Ejecutar el servidor:
   ```bash
   npm run start
   ```

## Endpoints

### Autenticación
- `POST /auth/login` — Recibe `{ "email": "...", "password": "..." }` y devuelve un token JWT Bearer.

### Productos
- `GET /api/products` — Devuelve todos los productos.
- `GET /api/products/:id` — Devuelve un producto por ID.
- `POST /api/products/create` — Crea un producto en Firestore *(requiere header `Authorization: Bearer <token>`)*.
- `DELETE /api/products/:id` — Elimina un producto por ID *(requiere header `Authorization: Bearer <token>`)*.
