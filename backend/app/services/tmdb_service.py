import httpx
from app.core.config import settings


class TMDbService:
    def __init__(self):
        self.base_url = settings.tmdb_base_url
        self.api_key = settings.tmdb_api_key


    async def search_movies(self, query: str):
        url = f"{self.base_url}/search/movie"

        params = {
            "api_key": self.api_key,
            "query": query,
            "language": "es-ES",
            "include_adult": True
        }

        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)

        response.raise_for_status()

        return response.json()