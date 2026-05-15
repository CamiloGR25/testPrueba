from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FavoriteMovie
from app.schemas.favorite import FavoriteMovieCreate, FavoriteMovieResponse


router = APIRouter(
    prefix="/api/favoritas",
    tags=["Favoritas"])

# Endpoint para agregar una película a favoritos
@router.post("/", response_model=FavoriteMovieResponse, status_code=status.HTTP_201_CREATED)
def create_favorite(
    favorite: FavoriteMovieCreate,
    db: Session = Depends(get_db)
):
    existing_favorite = (
        db.query(FavoriteMovie)
        .filter(FavoriteMovie.external_movie_id == favorite.external_movie_id)
        .first())

    if existing_favorite:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="La película ya está guardada como favorita")

    new_favorite = FavoriteMovie(**favorite.model_dump())

    db.add(new_favorite)
    db.commit()
    db.refresh(new_favorite)

    return new_favorite

# Endpoint para listar todas las películas favoritas con filtros opcionales
@router.get("/", response_model=list[FavoriteMovieResponse])
def list_favorites(
    anio: int | None = Query(default=None),
    min_rating: float | None = Query(default=None, ge=0, le=10),
    ordenar_por: str | None = Query(default=None),
    db: Session = Depends(get_db)
):
    query = db.query(FavoriteMovie)

    if anio is not None:
        query = query.filter(FavoriteMovie.release_year == anio)

    if min_rating is not None:
        query = query.filter(FavoriteMovie.rating >= min_rating)

    if ordenar_por == "titulo":
        query = query.order_by(FavoriteMovie.title.asc())
    elif ordenar_por == "anio":
        query = query.order_by(FavoriteMovie.release_year.desc())
    elif ordenar_por == "calificacion":
        query = query.order_by(FavoriteMovie.rating.desc())

    favorites = query.all()

    return favorites

# Endpoint para eliminar una película de favoritos por su ID
@router.delete("/{favorite_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_favorite(
    favorite_id: int,
    db: Session = Depends(get_db)
):
    favorite = db.query(FavoriteMovie).filter(FavoriteMovie.id == favorite_id).first()

    if not favorite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="La película favorita no existe"
        )

    db.delete(favorite)
    db.commit()

    return None