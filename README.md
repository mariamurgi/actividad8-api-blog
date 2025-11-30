# API Blog - Actividad Full Stack Developer

API REST para gestión de blog con Express.js y MySQL.

## Requisitos

- Node.js
- MySQL
- npm

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
   - Copiar `.env.example` a `.env`
   - Modificar las credenciales de la base de datos en `.env`

4. Crear la base de datos en MySQL (ver estructura en `database.sql`)

5. Iniciar el servidor:
```bash
node index.js
```

El servidor estará disponible en `http://localhost:3000`

## Endpoints

### Posts

- `GET /api/posts` - Obtener todos los posts con información del autor
- `GET /api/posts/:id` - Obtener un post específico por ID
- `POST /api/posts` - Crear un nuevo post
  ```json
  {
    "titulo": "Título del post",
    "descripcion": "Descripción del post",
    "categoria": "Categoría",
    "autor_id": 1
  }
  ```

### Autores

- `GET /api/autores` - Obtener todos los autores
- `GET /api/autores/:id` - Obtener un autor específico por ID
- `POST /api/autores` - Crear un nuevo autor
  ```json
  {
    "nombre": "Nombre del autor",
    "email": "email@ejemplo.com",
    "imagen": "url_imagen"
  }
  ```

### Posts por Autor

- `GET /api/autores/:id/posts` - Obtener todos los posts de un autor específico

## Estructura del Proyecto

```
├── config/
│   └── database.js       # Configuración de conexión a MySQL
├── routes/
│   ├── posts.js          # Rutas de posts
│   └── autores.js        # Rutas de autores
├── index.js              # Archivo principal del servidor
├── .env                  # Variables de entorno (no se sube a GitHub)
├── .env.example          # Ejemplo de variables de entorno
├── .gitignore            # Archivos ignorados por Git
└── package.json          # Dependencias del proyecto
```
