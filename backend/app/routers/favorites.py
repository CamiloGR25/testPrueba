from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.db.models import FavoriteMovie
from app.schemas.favorite import FavoriteMovieCreate, FavoriteMovieResponse


router = APIRouter(
    prefix="/api/favoritas",
    tags=["Favoritas"])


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