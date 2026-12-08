# 🛒 API REST - Gestión de Productos (Node.js + Express + Firebase)

API RESTful desarrollada en **Node.js** y **Express** con arquitectura en capas para la administración de un catálogo de productos. Utiliza **Firebase Cloud Firestore** como base de datos en la nube, autenticación mediante **JSON Web Tokens (JWT)** y despliegue en producción a través de **Vercel**.

🔗 **URL en producción:** [https://entrega-final-nodejs-nine.vercel.app/](https://entrega-final-nodejs-nine.vercel.app/)

---

## 🛠️ Tecnologías y Dependencias

- **Entorno de ejecución:** Node.js (ES Modules - `"type": "module"`)
- **Framework:** [Express](https://expressjs.com/) (`^4.21.2`)
- **Base de datos:** [Firebase Firestore](https://firebase.google.com/docs/firestore) (`firebase ^11.0.0`)
- **Autenticación:** [JSON Web Token](https://jwt.io/) (`jsonwebtoken ^9.0.2`)
- **Middlewares y configuración:** `cors` (`^2.8.5`), `body-parser` (`^1.20.3`), `dotenv` (`^16.4.7`)
- **Despliegue:** [Vercel](https://vercel.com/) (`@vercel/node`)

---

## 📁 Estructura del Proyecto

El proyecto sigue una arquitectura modular basada en capas para separar responsabilidades:

```text
proyecto-final-backend/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js       # Lógica de respuesta para autenticación
│   │   └── products.controller.js   # Lógica de respuesta para productos
│   ├── data/
│   │   └── data.js                  # Configuración e inicialización de Firebase / Firestore
│   ├── middlewares/
│   │   └── authentication.js        # Middleware de verificación de Bearer Token (JWT)
│   ├── models/
│   │   └── products.model.js        # Interacción directa con la colección en Firestore
│   ├── routes/
│   │   ├── auth.routes.js           # Rutas de autenticación (/auth)
│   │   └── products.routes.js       # Rutas de productos (/api)
│   ├── services/
│   │   └── products.service.js      # Lógica de negocio entre controladores y modelos
│   └── utils/
│       └── token-generator.js       # Generación de tokens JWT
├── .env                             # Variables de entorno (ignorado por Git)
├── .gitignore                       # Archivos y carpetas excluidos del repositorio
├── index.js                         # Punto de entrada y configuración del servidor Express
├── package.json                     # Metadatos, dependencias y scripts del proyecto
├── package-lock.json                # Registro exacto de dependencias instaladas
├── vercel.json                      # Configuración para despliegue en Vercel
└── README.md                        # Documentación del proyecto
```

---

## 🚀 Instalación y Puesta en Marcha Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/SayavedraLB/entrega-final-nodejs.git
cd entrega-final-nodejs
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crear un archivo `.env` en la raíz del proyecto con el puerto, tus credenciales de Firebase y tu clave secreta para JWT:

```env
PORT=3000
FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
FIREBASE_APP_ID=tu_app_id
JWT_SECRET_KEY=tu_clave_secreta_jwt
```

### 4. Ejecutar el servidor en local
```bash
npm run start
```
El servidor quedará escuchando en `http://localhost:3000`.

---

## 🔐 Autenticación

Las rutas de gestión de productos (`/api/*`) están protegidas mediante **JWT**. Para acceder a ellas:

1. Realizar una petición `POST` a `/auth/login` con credenciales válidas para obtener el token.
2. Incluir el token en las peticiones siguientes dentro del header `Authorization`:

```http
Authorization: Bearer <tu_token_jwt>
```

---

## 📌 Endpoints de la API

### Estado del Servidor (`/`)
| Método | Endpoint | Descripción | Protegida |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | Verifica que la API esté en funcionamiento | No |

### Autenticación (`/auth`)
| Método | Endpoint | Descripción | Protegida |
| :--- | :--- | :--- | :---: |
| `POST` | `/auth/login` | Valida las credenciales y devuelve un Bearer Token | No |

**Ejemplo de Body (`POST /auth/login`):**
```json
{
  "email": "user@email.com",
  "password": "strongPass123"
}
```

**Ejemplo de Respuesta (`200 OK`):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Productos (`/api`)
| Método | Endpoint | Descripción | Protegida |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/products` | Devuelve el listado completo de productos | Sí |
| `GET` | `/api/products/:id` | Devuelve el producto correspondiente al `id` indicado | Sí |
| `POST` | `/api/products/create` | Crea un nuevo producto en Firestore | Sí |
| `DELETE` | `/api/products/:id` | Elimina el producto correspondiente al `id` indicado | Sí |

**Ejemplo de Body (`POST /api/products/create`):**
```json
{
  "name": "Pikachu Figura",
  "price": 4500,
  "category": "pokemon",
  "description": "Figura coleccionable de Pikachu",
  "sku": "PKM001006",
  "stock": 15
}
```

---

## ⚠️ Manejo de Errores

La API contempla respuestas claras ante los principales códigos de estado HTTP:
- **`400 Bad Request`**: Petición inválida o datos incompletos en el cuerpo de la solicitud.
- **`401 Unauthorized`**: Token no proporcionado, formato inválido o credenciales de inicio de sesión incorrectas.
- **`403 Forbidden`**: Token inválido o expirado.
- **`404 Not Found`**: Recurso no encontrado o ruta inexistente (`{ "error": 404, "message": "Recurso no encontrado o ruta inexistente" }`).
- **`500 Internal Server Error`**: Error interno del servidor o fallo en la conexión con Firestore.

---

## 🌐 Despliegue en Producción (Vercel)

El proyecto incluye el archivo `vercel.json` configurado para desplegar en Vercel con `@vercel/node`.

- **URL de producción:** [https://entrega-final-nodejs-nine.vercel.app/](https://entrega-final-nodejs-nine.vercel.app/)



