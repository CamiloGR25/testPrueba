import httpx
from app.core.config import settings


class TMDbService:
    def __init__(self):
        self.base_url = settings.tmdb_base_url
        self.api_key = settings.tmdb_api_key
        self.image_base_url = "https://image.tmdb.org/t/p/w500"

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

        data = response.json()

        return [
            self._map_movie_result(movie)
            for movie in data.get("results", [])
        ]


    async def get_movie_detail(self, external_movie_id: str):
        movie_url = f"{self.base_url}/movie/{external_movie_id}"
        credits_url = f"{self.base_url}/movie/{external_movie_id}/credits"

        params = {
            "api_key": self.api_key,
            "language": "es-ES"
        }

        async with httpx.AsyncClient() as client:
            movie_response = await client.get(movie_url, params=params)
            movie_response.raise_for_status()

            credits_response = await client.get(credits_url, params=params)
            credits_response.raise_for_status()

        movie_data = movie_response.json()
        credits_data = credits_response.json()

        return self._map_movie_detail(movie_data, credits_data)

    def _map_movie_result(self, movie: dict):
        release_date = movie.get("release_date") or None

        release_year = None
        if release_date:
            release_year = int(release_date.split("-")[0])

        poster_path = movie.get("poster_path")
        poster_url = None

        if poster_path:
            poster_url = f"{self.image_base_url}{poster_path}"

        return {
            "external_movie_id": str(movie.get("id")),
            "title": movie.get("title") or "",
            "original_title": movie.get("original_title"),
            "overview": movie.get("overview"),
            "release_year": release_year,
            "release_date": release_date,
            "original_language": movie.get("original_language"),
            "rating": movie.get("vote_average"),
            "poster_url": poster_url
        }

    def _map_movie_detail(self, movie: dict, credits: dict):
        base_movie = self._map_movie_result(movie)

        genres = [
            genre.get("name")
            for genre in movie.get("genres", [])
            if genre.get("name")
        ]

        main_cast = [
            cast_member.get("name")
            for cast_member in credits.get("cast", [])[:5]
            if cast_member.get("name")
        ]

        return {
            **base_movie,
            "genres": genres,
            "runtime": movie.get("runtime"),
            "main_cast": main_cast
        }
    
    async def get_popular_movies(self):
        url = f"{self.base_url}/movie/popular"

        params = {
            "api_key": self.api_key,
            "language": "es-ES",
            "page": 1
        }

        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)

        response.raise_for_status()

        data = response.json()

        return [
            self._map_movie_result(movie)
            for movie in data.get("results", [])
        ]