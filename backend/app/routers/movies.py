import httpx
from fastapi import APIRouter, HTTPException, Query, status
from app.schemas.movie import MovieSearchResult, MovieDetail
from app.services.tmdb_service import TMDbService


router = APIRouter(prefix="/api/peliculas", tags=["Películas"])

tmdb_service = TMDbService()

# Endpoint para buscar películas en TMDb por título
@router.get("/buscar", response_model=list[MovieSearchResult])
async def search_movies(q: str = Query(..., min_length=1)):
    try:
        return await tmdb_service.search_movies(q)

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=error.response.status_code,
            detail="Error al consultar películas en TMDb")

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="El servicio de TMDb no está disponible en este momento")
    


# Endpoint para obtener las películas populares
@router.get("/populares", response_model=list[MovieSearchResult])
async def get_popular_movies():
    try:
        return await tmdb_service.get_popular_movies()

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=error.response.status_code,
            detail="Error al consultar películas populares en TMDb")

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="El servicio de TMDb no está disponible en este momento")


# Endpoint para obtener el detalle de una película por su ID externa
@router.get("/{external_movie_id}", response_model=MovieDetail)
async def get_movie_detail(external_movie_id: str):
    try:
        return await tmdb_service.get_movie_detail(external_movie_id)

    except httpx.HTTPStatusError as error:
        if error.response.status_code == status.HTTP_404_NOT_FOUND:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Película no encontrada")

        raise HTTPException(
            status_code=error.response.status_code,
            detail="Error al consultar el detalle de la película en TMDb")

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="El servicio de TMDb no está disponible en este momento")