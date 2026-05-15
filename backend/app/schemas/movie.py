from typing import Optional
from pydantic import BaseModel

# Esquema para los resultados de búsqueda de películas
class MovieSearchResult(BaseModel):
    external_movie_id: str
    title: str
    original_title: Optional[str] = None
    overview: Optional[str] = None
    release_year: Optional[int] = None
    release_date: Optional[str] = None
    original_language: Optional[str] = None
    rating: Optional[float] = None
    poster_url: Optional[str] = None

# Detalles adicionales para la película
class MovieDetail(MovieSearchResult):
    genres: list[str] = []
    runtime: Optional[int] = None
    main_cast: list[str] = []