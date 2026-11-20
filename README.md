# Taller Práctico: De Archivos JSON a MySQL con Node.js

API REST para la gestión de **productos** (`id`, `nombre`, `precio`, `stock`) construida con Express y arquitectura descentralizada (Rutas, Controladores y Modelos), evolucionando en tres momentos de persistencia:

1. **Momento 1 (`momento1-json`):** Persistencia en archivo plano `data/productos.json` usando `fs/promises`.
2. **Momento 2 (`momento2-sqlite`):** Base de datos relacional local con `better-sqlite3` (`data/productos.db`).
3. **Momento 3 (`momento3-mysql` / `main`):** Base de datos MySQL con `mysql2/promise`, pool de conexiones y variables de entorno.

## Estructura del proyecto

```text
├── src/
│   ├── config/          # Conexiones a BD (jsonDb.js, sqliteDb.js, mysqlDb.js)
│   ├── controllers/     # Lógica de respuesta HTTP (productoController.js)
│   ├── models/          # Acceso a datos (JSON, SQLite, MySQL)
│   ├── routes/          # Rutas de la API (productoRoutes.js)
│   └── app.js           # Configuración de Express
├── data/                # Almacenamiento local (productos.json, productos.db)
├── .env.example         # Plantilla de variables de entorno
├── database.sql         # Script de creación de BD y tabla productos en MySQL
├── package.json
└── server.js
```

## Instalación y ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Para el **Momento 3 (MySQL)**, crear el archivo `.env` a partir de `.env.example`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=taller_node
   ```
   Luego ejecutar el script `database.sql` en MySQL (por ejemplo desde XAMPP / phpMyAdmin) para crear la base de datos `taller_node`.

3. Iniciar el servidor:
   ```bash
   npm run dev
   ```

## Endpoints disponibles

- `GET /api/productos` — Listar todos los productos
- `GET /api/productos/:id` — Obtener un producto por ID
- `POST /api/productos` — Crear un producto (`nombre`, `precio`, `stock`)
- `PUT /api/productos/:id` — Actualizar un producto existente
- `DELETE /api/productos/:id` — Eliminar un producto

## Reflexión final

- **¿Por qué usar un Pool de conexiones en MySQL?**  
  Abrir y cerrar una conexión TCP/autenticación por cada petición HTTP consume tiempo y recursos del servidor. Un *pool* mantiene un conjunto de conexiones abiertas y reutilizables (`connectionLimit: 10`), permitiendo atender múltiples peticiones concurrentes con mucha mejor latencia y evitando saturar el servidor MySQL.

- **¿Por qué son obligatorias las consultas parametrizadas (`?`)?**  
  Las consultas parametrizadas separan la estructura de la instrucción SQL de los datos enviados por el usuario. De esta forma, `mysql2` trata los parámetros únicamente como valores literales y nunca como código SQL ejecutable, previniendo ataques de inyección SQL (*SQL Injection*).
