from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, field_validator


class FavoriteMovieCreate(BaseModel):
    external_movie_id: str = Field(..., min_length=1)
    title: str = Field(..., min_length=1)
    original_title: Optional[str] = None
    overview: Optional[str] = None
    release_year: Optional[int] = None
    release_date: Optional[str] = None
    original_language: Optional[str] = None
    rating: Optional[float] = Field(default=None, ge=0, le=10)
    poster_url: Optional[str] = None

    @field_validator("title")
    @classmethod
    def validate_title(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Title cannot be empty")

        return value.strip()


class FavoriteMovieResponse(BaseModel):
    id: int
    external_movie_id: str
    title: str
    original_title: Optional[str] = None
    overview: Optional[str] = None
    release_year: Optional[int] = None
    release_date: Optional[str] = None
    original_language: Optional[str] = None
    rating: Optional[float] = None
    poster_url: Optional[str] = None
    created_at: datetime

    model_config = {
        "from_attributes": True
    }