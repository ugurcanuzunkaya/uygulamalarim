from pydantic import BaseModel, ConfigDict
from datetime import date, datetime
from typing import Optional, List


class FilmBase(BaseModel):
    tmdb_id: int
    title: str
    media_type: str
    release_date: Optional[date] = None
    poster_path: Optional[str] = None
    genres: List[str] = []


class FilmCreate(FilmBase):
    pass


class Film(FilmBase):
    id: int
    model_config = ConfigDict(from_attributes=True)


class WatchLogCreate(BaseModel):
    tmdb_data: FilmBase
    rating: int
    suggest: bool
    comment: Optional[str] = None


class WatchLog(BaseModel):
    id: int
    film_id: int
    rating: int
    suggest: bool
    comment: Optional[str] = None
    watched_at: datetime
    film: Film

    model_config = ConfigDict(from_attributes=True)


class TMDBSearchResult(BaseModel):
    tmdb_id: int
    title: str
    release_date: Optional[str] = None
    poster_path: Optional[str] = None
    media_type: str
