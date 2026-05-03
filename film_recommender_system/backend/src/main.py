from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from typing import List
from src.database import engine, Base, get_db
from src import models, schemas, tmdb


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables on startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(title="Film Tracker API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/search", response_model=List[schemas.TMDBSearchResult])
async def search_films(q: str = Query(..., min_length=1)):
    try:
        results = await tmdb.search_multi(q)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/logs", response_model=schemas.WatchLog)
async def create_watchlog(
    log_in: schemas.WatchLogCreate, db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(models.Film).where(models.Film.tmdb_id == log_in.tmdb_data.tmdb_id)
    )
    film = result.scalars().first()

    if not film:
        film = models.Film(
            tmdb_id=log_in.tmdb_data.tmdb_id,
            title=log_in.tmdb_data.title,
            media_type=log_in.tmdb_data.media_type,
            release_date=log_in.tmdb_data.release_date,
            poster_path=log_in.tmdb_data.poster_path,
            genres=log_in.tmdb_data.genres,
        )
        db.add(film)
        await db.flush()  # Get the film.id

    watchlog = models.WatchLog(
        film_id=film.id,
        rating=log_in.rating,
        suggest=log_in.suggest,
        comment=log_in.comment,
    )
    db.add(watchlog)
    await db.commit()
    await db.refresh(watchlog)

    result = await db.execute(
        select(models.WatchLog)
        .options(selectinload(models.WatchLog.film))
        .where(models.WatchLog.id == watchlog.id)
    )
    return result.scalars().first()


@app.put("/api/logs/{log_id}", response_model=schemas.WatchLog)
async def update_watchlog(
    log_id: int, log_update: schemas.WatchLogCreate, db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(models.WatchLog)
        .options(selectinload(models.WatchLog.film))
        .where(models.WatchLog.id == log_id)
    )
    watchlog = result.scalars().first()
    if not watchlog:
        raise HTTPException(status_code=404, detail="Log not found")

    watchlog.rating = log_update.rating
    watchlog.suggest = log_update.suggest
    watchlog.comment = log_update.comment
    
    await db.commit()
    await db.refresh(watchlog)
    return watchlog


@app.delete("/api/logs/{log_id}")
async def delete_watchlog(log_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.WatchLog).where(models.WatchLog.id == log_id)
    )
    watchlog = result.scalars().first()
    if not watchlog:
        raise HTTPException(status_code=404, detail="Log not found")
    
    await db.delete(watchlog)
    await db.commit()
    return {"status": "success"}


@app.get("/api/logs", response_model=List[schemas.WatchLog])
async def get_watchlogs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(models.WatchLog)
        .options(selectinload(models.WatchLog.film))
        .order_by(models.WatchLog.watched_at.desc())
    )
    return result.scalars().all()


@app.get("/api/export")
async def export_logs(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(
            models.Film.tmdb_id,
            models.Film.title,
            models.Film.genres,
            models.WatchLog.rating,
            models.WatchLog.suggest,
        ).join(models.WatchLog)
    )
    rows = result.all()

    export_data = []
    for row in rows:
        export_data.append(
            {
                "tmdb_id": row.tmdb_id,
                "title": row.title,
                "genres": row.genres,
                "rating": row.rating,
                "suggest": row.suggest,
            }
        )

    return export_data


@app.get("/api/recommendations", response_model=List[schemas.TMDBSearchResult])
async def get_recommendations(db: AsyncSession = Depends(get_db)):
    # Basic recommendation: top rated films' genres or similar
    # For now, return a placeholder based on recent high ratings
    result = await db.execute(
        select(models.Film)
        .join(models.WatchLog)
        .where(models.WatchLog.rating >= 8)
        .limit(5)
    )
    films = result.scalars().all()
    # In a real app, we'd call TMDB for 'similar' or 'recommendations'
    # For now, just return some logged high-rated films as "recommending these"
    return [
        schemas.TMDBSearchResult(
            tmdb_id=f.tmdb_id,
            title=f.title,
            release_date=str(f.release_date) if f.release_date else None,
            poster_path=f.poster_path,
            media_type=f.media_type
        ) for f in films
    ]
