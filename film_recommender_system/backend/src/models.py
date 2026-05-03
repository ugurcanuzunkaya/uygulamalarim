from datetime import datetime, timezone, date
from sqlalchemy import Integer, String, Date, DateTime, Boolean, Text, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from src.database import Base


class Film(Base):
    __tablename__ = "films"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    tmdb_id: Mapped[int] = mapped_column(Integer, unique=True, index=True)
    title: Mapped[str] = mapped_column(String)
    media_type: Mapped[str] = mapped_column(String)  # 'movie' or 'tv'
    release_date: Mapped[date] = mapped_column(Date, nullable=True)
    poster_path: Mapped[str] = mapped_column(String, nullable=True)
    genres: Mapped[list[str]] = mapped_column(JSON, default=list)

    watchlogs: Mapped[list["WatchLog"]] = relationship(back_populates="film")


class WatchLog(Base):
    __tablename__ = "watchlogs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    film_id: Mapped[int] = mapped_column(Integer, ForeignKey("films.id"))
    rating: Mapped[int] = mapped_column(Integer)  # 0-10
    suggest: Mapped[bool] = mapped_column(Boolean, default=False)
    comment: Mapped[str] = mapped_column(Text, nullable=True)
    watched_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(timezone.utc).replace(tzinfo=None)
    )

    film: Mapped["Film"] = relationship(back_populates="watchlogs")
