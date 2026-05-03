# 🎬 Film Tracker & Recommendation System

A premium, local cinema diary and metadata tracker built for film enthusiasts. This system allows you to log watched movies/TV shows, rate them, and export your personal viewing history as a structured dataset for machine learning and unsupervised recommendation models.

![Project Preview](https://via.placeholder.com/1200x600?text=Film+Tracker+Glassmorphism+UI)

## ✨ Features

- **Dynamic Search**: Real-time film and TV show search powered by the TMDB API.
- **Premium Glassmorphic UI**: A modern, visually stunning interface using TailwindCSS v4 and Framer Motion.
- **Local Cinema Log**: A persistent database of your watched films with ratings and personal comments.
- **ML-Ready Export**: One-click export of your viewing data in a flat JSON format, optimized for training unsupervised learning models.
- **Fully Dockerized**: Seamless multi-container deployment for development and production.

## 🚀 Tech Stack

### Backend
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python 3.14+)
- **ORM**: [SQLAlchemy](https://www.sqlalchemy.org/) with `asyncpg` (Asynchronous PostgreSQL)
- **Dependency Management**: [uv](https://github.com/astral-sh/uv)
- **Quality Tools**: [Ruff](https://github.com/astral-sh/ruff) (Linting) and [Ty](https://github.com/astral-sh/ty) (Type Checking)

### Frontend
- **Framework**: [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Package Manager**: [Bun](https://bun.sh/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

### Database
- **Primary DB**: [PostgreSQL 16](https://www.postgresql.org/)

## 🛡️ Code Quality & Standards

This project adheres to strict software engineering standards to ensure maintainability and high-quality code:

- **Clean Code**: Verified via `Ruff` (Python) and `ESLint` (TypeScript).
- **Maintainability Rules**:
  - Maximum function length: 100 lines/statements.
  - Maximum file length: 300 lines.
  - Maximum cyclomatic complexity: 15.
- **Type Safety**: 100% type coverage using `TypeScript` and `Pydantic` V2.
- **Modern Tooling**: Leverages `uv` for lightning-fast Python dependency management and `Bun` for optimized frontend builds.

## 🛠️ Installation & Setup

### Prerequisites
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
- A [TMDB API Key](https://www.themoviedb.org/documentation/api)

### Quick Start

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd film_recommender_system
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your `TMDB_API_KEY`.

3. **Launch the system**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

## 📊 Database Schema

The system utilizes two primary tables to optimize for future ML clustering:

- **`films`**: Stores canonical movie/show metadata (TMDB ID, Title, Media Type, Release Date, Poster Path, Genres).
- **`watchlogs`**: Stores user-specific interactions (Rating, Suggestion, Comment, Watched Timestamp).

## 🤖 ML Export Format

The `GET /api/export` endpoint provides a flat structure suitable for data science workflows:
```json
[
  {
    "tmdb_id": 12345,
    "title": "Inception",
    "genres": ["Action", "Sci-Fi"],
    "rating": 9,
    "suggest": true
  }
]
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Created for portfolio showcase. Built with ❤️ by Antigravity.*
