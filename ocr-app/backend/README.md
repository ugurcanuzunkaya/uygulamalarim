# OCR Backend

FastAPI backend for the OCR application using EasyOCR, and  Ollama (Qwen3-vl).

## 🛠 Tech Stack

- **Framework**: FastAPI
- **OCR Engine**: EasyOCR
- **Vision Engine**: Ollama (Qwen3-vl)
- **Language**: Python 3.13
- **Dependency Manager**: uv

## 🏗 Structure

- `app/api`: API route definitions.
- `app/core`: Configuration settings.
- `app/services`: Business logic and services (OCR, Vision via Ollama).
- `app/utils`: Utility functions (Image processing).
- `app/main.py`: Application entry point.

## 🚀 Setup & Running

### Using Docker (Recommended)

This component is part of the docker-compose stack. Run it from the root directory:

```bash
docker-compose up --build
```

### Local Development

1. **Install uv** (if not installed):

   ```bash
   pip install uv
   ```

2. **Install dependencies**:

   ```bash
   uv pip install -r pyproject.toml
   # or create a venv:
   # uv venv
   # uv pip install -r pyproject.toml
   ```

3. **Start the server**:

   ```bash
   # From backend/ directory
   python -m app.main
   # OR
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## 📖 API Documentation

Once running, visit:

- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

## 🧠 Vision Model

This backend supports vision model integration via **Ollama**.

- Service: `app/services/vision.py`
- Endpoint: `POST /vision` (Accepts `file` and `prompt`)
- Default Model: `qwen3-vl`
