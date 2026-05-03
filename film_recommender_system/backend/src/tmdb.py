import os
import httpx
from typing import List, Dict, Any
from src.schemas import TMDBSearchResult

TMDB_API_KEY = os.getenv("TMDB_API_KEY")
TMDB_BASE_URL = "https://api.themoviedb.org/3"


async def search_multi(query: str) -> List[TMDBSearchResult]:
    async with httpx.AsyncClient() as client:
        params = {
            "api_key": TMDB_API_KEY,
            "query": query,
            "language": "en-US",
        }
        response = await client.get(f"{TMDB_BASE_URL}/search/multi", params=params)
        response.raise_for_status()
        data = response.json()

        results = []
        for item in data.get("results", []):
            media_type = item.get("media_type")
            if media_type not in ["movie", "tv"]:
                continue

            title = item.get("title") or item.get("name")
            release_date = item.get("release_date") or item.get("first_air_date")

            results.append(
                TMDBSearchResult(
                    tmdb_id=item["id"],
                    title=title,
                    release_date=release_date,
                    poster_path=item.get("poster_path"),
                    media_type=media_type,
                )
            )
        return results


async def get_details(tmdb_id: int, media_type: str) -> Dict[str, Any]:
    async with httpx.AsyncClient() as client:
        params = {
            "api_key": TMDB_API_KEY,
            "language": "en-US",
        }
        response = await client.get(
            f"{TMDB_BASE_URL}/{media_type}/{tmdb_id}", params=params
        )
        response.raise_for_status()
        return response.json()
