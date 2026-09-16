[← Back to Project Showcase](../README.md)

# 👁️ OCR Pro

A robust, multi-engine Text Extraction (OCR) application designed to provide seamless, high-accuracy, and privacy-friendly text extraction from images.

## 🎯 Core Objective

The goal of this project is to offer users complete control over the extraction process by providing three distinct processing modes:
1. **Privacy-First (Client-Side)**: Uses Tesseract.js to run entirely in the browser.
2. **High-Accuracy (Server-Side)**: Leverages EasyOCR and OpenCV for complex text processing.
3. **AI-Powered (Vision-Based)**: Utilizes local LLMs (via Ollama) to analyze, describe, and extract data using natural language prompts.

## 🚀 Features

- **Multi-Engine Processing**: Seamlessly toggle between Browser (JS), Server (OCR), and Vision (Ollama) modes.
- **Modern UI**: A sleek, responsive interface built with React, TypeScript, and Tailwind CSS.
- **Intelligent Preprocessing**: Automatic image enhancement (grayscale, thresholding) to maximize OCR confidence.
- **Local LLM Integration**: Deep integration with Ollama for privacy-focused AI vision capabilities.
- **Dockerized Workflow**: Fully containerized environment for rapid, consistent deployment.

## 📦 Installation & Setup

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop) & [Docker Compose](https://docs.docker.com/compose/)
- [Ollama](https://ollama.com) (Required for Vision features)

### Quick Start (Recommended)

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ocr-app
   ```

2. **Launch with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

3. **Pull Vision Model (Host machine)**:
   ```bash
   ollama pull qwen3-vl
   ```

4. **Access the App**:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

### Manual Setup (Local Development)

#### Frontend
```bash
cd frontend
# Using Bun (Recommended)
bun install
bun run dev
```

#### Backend
```bash
cd backend
# Using uv (Recommended)
pip install uv
uv pip install -r pyproject.toml
python -m app.main
```

## 📖 How to Use

1. **Open the App**: Navigate to `http://localhost:3000`.
2. **Select Engine**: Choose your preferred processing mode (Browser, Server, or Vision) in the settings.
3. **Upload Image**: Drag & drop or click to upload an image or screenshot.
4. **Configure (Optional)**: Enable image preprocessing for better accuracy or enter a custom prompt for Vision mode.
5. **Extract**: Click the action button to process the image.
6. **View Result**: Review the extracted text or AI response in the output area.

## 🔮 Future Goals

- [ ] **Cloud Deployment**: Scaling to AWS/GCP execution environments.
- [ ] **Advanced Models**: Integrating PaddleOCR or TrOCR for specialized text types.
- [ ] **Language Expansion**: Adding support for multiple languages (Turkish, Spanish, etc.).
- [ ] **Batch Processing**: Support for multiple file uploads and asynchronous processing.
- [ ] **Confidence Heatmaps**: Visualizing low-confidence regions in the extracted text.

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Created and maintained by [Uğurcan Uzunkaya](https://github.com/ugurcanuzunkaya).*
