from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers import movies
from app.db.database import Base, engine
from app.db import models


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


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "Backend is running successfully"
    }

@app.get("/api/db-health")
def database_health_check():
    return {
        "status": "ok",
        "message": "Database configuration loaded successfully"
    }