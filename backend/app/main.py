from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers import movies, favorites
from app.db.database import Base, engine, SessionLocal
from app.db import models
from sqlalchemy import text


app = FastAPI(title=settings.app_name)
Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"])

app.include_router(movies.router)
app.include_router(favorites.router)


# Endpoint para verificar que el backend está funcionando
@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "Backend is running successfully"
    }


# Endpoint para verificar la conexión a la base de datos y la existencia de la tabla favorite_movies
@app.get("/api/db-health")
def database_health_check():
    db = SessionLocal()

    try:
        result = db.execute(
            text("SELECT name FROM sqlite_master WHERE type='table' AND name='favorite_movies'")
        ).first()

        if result is None:
            return {
                "status": "error",
                "message": "Table favorite_movies does not exist"
            }

        return {
            "status": "ok",
            "message": "Table favorite_movies exists"
        }

    finally:
        db.close()