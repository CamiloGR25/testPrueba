import httpx

from fastapi import APIRouter, HTTPException, Query, status

from app.services.tmdb_service import TMDbService


router = APIRouter(prefix="/api/peliculas", tags=["Películas"])

tmdb_service = TMDbService()


@router.get("/buscar")
async def search_movies(q: str = Query(..., min_length=1)):
    try:
        return await tmdb_service.search_movies(q)

    except httpx.HTTPStatusError as error:
        raise HTTPException(
            status_code=error.response.status_code,
            detail="Error while requesting data from TMDb")

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="TMDb service is currently unavailable")