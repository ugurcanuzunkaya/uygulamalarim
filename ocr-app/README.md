# TextExtractor Pro 📄

A robust Text Extraction (OCR) application powered by a React/TypeScript frontend and a FastAPI/EasyOCR/Ollama backend.

## 🎯 Goal

The goal of this project is to provide a seamless, highly accurate, and privacy-friendly way to extract text from images. Users can choose between client-side processing (Tesseract.js) for privacy and offline usage, or server-side processing (EasyOCR, Ollama(Qwen3-VL) with Python) for higher accuracy and advanced preprocessing.

## 🚀 Features

- **Multi-Engine Processing**:
  - **Browser (JS)**: Uses Tesseract.js running entirely in your browser. Fast and private.
  - **Server (OCR)**: Uses EasyOCR with OpenCV preprocessing for superior accuracy on complex text.
  - **Vision (Ollama)**: Uses local LLMs (like `qwen3-vl`) to analyze, describe, and extract data from images using natural language prompts.
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS.
- **Image Preprocessing**: Auto-enhancement (grayscale, thresholding) to improve OCR confidence.
- **Local LLM Integration**: Powered by Ollama for privacy-focused AI vision capabilities.
- **Dockerized**: Easy deployment with Docker Compose.

## 📦 Installation & Setup

### Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop) and Docker Compose
- [Ollama](https://ollama.com) (for Vision features)
- *Optional*: Node.js (for local frontend dev) and Python 3.12+ (for local backend dev)

### Quick Start (Recommended)

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd ocr-app
   ```

2. **Start with Docker Compose**:

   ```bash
   docker-compose up --build
   ```

3. **Pull Vision Model (Host machine)**:

   ```bash
   ollama pull qwen3-vl
   ```

4. **Access the App**:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

___

### Manual Setup (Local Dev)

#### Frontend

```bash
cd frontend

# Using Bun (Recommended)
bun install
bun run dev

# Using NPM
npm install
npm run dev
```

#### Backend

```bash
cd backend

# Using uv (Recommended)
pip install uv
uv pip install -r pyproject.toml
# OR create a venv:
# uv venv
# uv pip install -r pyproject.toml

# Using standard pip
python -m venv .venv
source .venv/bin/activate
pip install -r pyproject.toml

# Start Server
python -m app.main
```

## 📖 How to Use

1. Open the app at [http://localhost:3000](http://localhost:3000).
2. **Select Engine**: Toggle between "Browser (JS)", "Server (OCR)", or "Vision (Ollama)" in settings.
3. **Upload Image**: Drag & drop or click to upload an image/screenshot.
4. **Configure (Optional)**:
   - For **Browser/Server**, enable preprocessing for better accuracy.
   - For **Vision**, enter a custom prompt (e.g., "Summarize this recipe").
5. **Run**: Click the action button to process the image.
6. **Result**: View the extracted text or AI response in the output area.

## 🔮 Future Goals

- **Deployment**: Deploying to cloud execution environments (AWS/GCP).
- **Better Models**: integrating PaddleOCR or TrOCR for even better accuracy.
- **Multi-Language Support**: Adding support for additional languages (Turkish, Spanish, French, etc.) beyond English.
- **Batch Processing**: Allowing multiple files to be processed at once.
- **Confidence Visualization**: Heatmaps showing low-confidence regions in the extracted text.
