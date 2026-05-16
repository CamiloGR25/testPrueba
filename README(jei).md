# Movie Search

Aplicación web full-stack para buscar películas, consultar su detalle y gestionar una lista de películas favoritas.

El proyecto consume la API pública de The Movie Database (TMDb) desde el backend. La API key se mantiene protegida mediante variables de entorno y nunca se expone en el frontend.

Las películas favoritas se almacenan en una base de datos SQLite local.

---

## Stack utilizado

### Backend

- Python 3.10 o superior
- FastAPI
- Uvicorn
- SQLAlchemy
- SQLite
- HTTPX
- python-dotenv

### Frontend

- React 18
- Vite
- React Router DOM
- CSS plano

### API externa

- The Movie Database API, TMDb

---

## Funcionalidades implementadas

- Listado inicial de películas populares.
- Búsqueda de películas por término.
- Vista de detalle de película.
- Agregar películas a favoritas.
- Eliminar películas de favoritas.
- Listado de películas favoritas.
- Filtro de favoritas por año de lanzamiento.
- Filtro de favoritas por calificación mínima.
- Ordenamiento de favoritas por título, año o calificación.
- Manejo visual de errores en frontend.
- Persistencia de favoritas en SQLite.
- Manejo seguro de API key desde backend.
- Uso de variables de entorno con archivos .env.example.

---

## Requisitos previos

Antes de ejecutar el proyecto, se requiere tener instalado:

- Python 3.11 o superior.
- Node.js 18 o superior.
- npm.
- Una API key de TMDb.

---

## Instalación y ejecución del backend

Desde la raíz del repositorio, entrar a la carpeta del backend

Crear entorno virtual: python -m venv venv

Activar entorno virtual en Windows PowerShell: .\venv\Scripts\Activate.ps1

Luego volver a activar el entorno virtual:

Instalar dependencias del backend: pip install -r requirements.txt

Crear el archivo .env

Editar el archivo backend/.env y configurar las variables necesarias:

DATABASE_URL=sqlite:///./movies.db
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3

Ejecutar el backend:python -m uvicorn app.main:app --reload

El backend quedará disponible en: http://127.0.0.1:8000

---

## Instalación y ejecución del frontend

Desde la raíz del repositorio, entrar a la carpeta del frontend

Instalar dependencias: npm install

Crear el archivo .env

Editar el archivo frontend/.env y configurar la URL del backend:

VITE_API_URL=http://127.0.0.1:8000

Ejecutar el frontend: npm run dev

El frontend quedará disponible en: http://localhost:5173

---

## Cómo obtener una API key de TMDb

1. Crear una cuenta en TMDb desde: https://www.themoviedb.org/

2. Iniciar sesión con la cuenta creada.

3. Ir a la configuración de la cuenta.

4. Solicitar una API key para uso de desarrollador.

5. Aceptar los términos de uso solicitados por TMDb.

6. Copiar la API key generada.

7. Pegar la API key en el archivo backend/.env.

---

## Endpoints principales del backend

### Películas

#### Obtener películas populares

GET:
/api/peliculas/populares

Obtiene una lista de películas populares desde TMDb, este endpoint se usa para cargar las cards iniciales en la pantalla principal.

#### Buscar películas

GET:
/api/peliculas/buscar?q={termino}

Busca películas en TMDb según el término ingresado por el usuario.

Ejemplo: /api/peliculas/buscar?q=narnia

#### Obtener detalle de película

GET:
/api/peliculas/{external_movie_id}

Obtiene el detalle extendido de una película específica, incluyendo información como géneros, duración y reparto principal.

Ejemplo: /api/peliculas/603

---

### Favoritas

#### Listar favoritas

GET:
/api/favoritas

Lista todas las películas favoritas almacenadas en la base de datos local.

#### Listar favoritas con filtros y ordenamiento

GET:
/api/favoritas?anio=1999&min_rating=8&ordenar_por=calificacion

Lista películas favoritas aplicando filtros y ordenamiento. |

#### Agregar favorita

POST:
/api/favoritas

Agrega una película a la lista de favoritas.

Ejemplo de body:

json:
{
"external_movie_id": "603",
"title": "Matrix",
"original_title": "The Matrix",
"overview": "Thomas Anderson lleva una doble vida...",
"release_year": 1999,
"release_date": "1999-03-31",
"original_language": "en",
"rating": 8.2,
"poster_url": "https://image.tmdb.org/t/p/w500/example.jpg"
}

#### Eliminar favorita

DELETE:
/api/favoritas/{favorite_id}

Elimina una película de favoritas usando el ID interno de la base de datos.

Ejemplo:/api/favoritas/1

---

## Decisiones técnicas

- Se eligió TMDb como API externa porque ofrece información completa de películas, incluyendo posters, calificaciones, géneros, duración y reparto.
- La API key se maneja exclusivamente en el backend mediante variables de entorno.
- El frontend consume únicamente el backend propio y no se comunica directamente con TMDb.
- Se usa SQLite porque es suficiente para una prueba técnica local y no requiere configuración externa.
- Se usa SQLAlchemy como ORM para separar el código Python de las consultas directas a base de datos.
- El código interno usa nombres en inglés para mantener consistencia técnica.
- Los endpoints principales se mantuvieron en español.
- Se agregó el endpoint /api/peliculas/populares para mejorar la experiencia inicial del usuario en la pantalla principal.
- Se implementó una estructura separada por responsabilidades: configuración, base de datos, modelos, schemas, routers y servicios.

---

## Limitaciones conocidas

- No se implementó autenticación de usuarios.
- Las favoritas se manejan de forma global, no por usuario.
- No se implementaron pruebas automatizadas.
- La base de datos SQLite se crea localmente y no se versiona en Git.

---

## Qué se haría con más tiempo

- Agregar pruebas unitarias y de integración.
- Agregar paginación para búsqueda y películas populares.
- Agregar confirmación antes de eliminar una película favorita.
- Agregar caché para reducir llamadas repetidas a TMDb.
- Agregar autenticación para manejar favoritas por usuario.
