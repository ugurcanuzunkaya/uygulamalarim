# 🏗️ 3D Management App

A premium, comprehensive management system for 3D printing workflows, specifically optimized for **Bambu Lab** printers. This application streamlines inventory management, print job tracking, and cost calculation with a sleek, modern interface.

## 📸 Visual Showcase

### 📊 Dashboard Control Center
![Dashboard Control Center](screenshots/dashboard.png)
*Real-time control center featuring state-aware printer monitoring widgets and automated capacity gauges.*

### 📦 3D Model Library & AI Spec Scanner
![3D Model Library](screenshots/models.png)
*Decoupled library managing dynamic specifications with multi-provider AI scanning grids (Gemini, Claude, OpenAI, Ollama).*

### 📡 Printer Terminal Telemetry
![Printer Terminal Telemetry](screenshots/printer.png)
*Obsidian-black dynamic terminal card showing job progress, thermals, speed performance, and AMS feedback.*

### 🎨 Filament Stock Tab
![Filament Stock Tab](screenshots/stock.png)
*Unified inventory overview showing weight summaries, color hex swatches, custom glows, and warning threshold states.*

### 🛠️ System Control Settings
![System Control Settings](screenshots/settings.png)
*System-wide customizable parameters, brands, standard density indices, and active MQTT topics.*

## ✨ Core Features

- **Inventory 2.0**: Normalized tracking of filaments by type, color (with hex swatches), and status.
- **Model Library**: Complete management of 3D slicing parameters, physical specifications, and assets.
- **AI-Assisted Specs & Scanners**: Automatically extract technical specs (estimated weight, print time, bed/nozzle temperatures, dimensions) using cloud APIs (Gemini, Claude, OpenAI) or fully local models via Ollama (`qwen3.5` & `gemma4`).
- **Multi-Printer Registry & Fleet Control**: Cluster and monitor multiple network-connected Bambu Lab printers simultaneously with dynamic telemetry dashboards.
- **Real-time MQTT Tracking**: Persistent background listeners that subscribe to and parse telemetry channels from active printer spools.
- **Smart Cost Engine**: Calculates total production cost based on electricity, power usage, and filament price.
- **Interactive Privacy Mode**: Configure which elements to show or mask dynamically across the entire application.

## 🏗 Architecture

The project is built with a modern, decoupled architecture:

- **Frontend**: [React 19](frontend/README.md) + [Vite](frontend/README.md) + [Tailwind 4](frontend/README.md)
- **Backend**: [FastAPI](backend/README.md) + [SQLModel](backend/README.md) + [Alembic](backend/alembic/) + [PostgreSQL](backend/README.md)
- **Infrastructure**: [Docker Compose](docker-compose.yml)

## 🔒 Security & Hardening

- **Container Security**: Hardened to run as non-root users (`nginx` and `appuser`) to satisfy CIS benchmarks.
- **Network Protection**: Unprivileged port mapping and strict CORS origin restrictions.
- **Audited**: Scanned and verified clean using `trivy` for both package dependencies and Docker configurations.
- **Resource Optimization**: Clean file descriptor management and efficient client connection reuse for AI service calls.

## 🚀 Quick Start

### 🐳 Option 1: Running with Docker (Recommended)

```bash
docker compose up --build -d
```

The application will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **API Docs**: `http://localhost:8000/docs`

### 💻 Option 2: Running Locally

**1. Backend Setup:**
```bash
cd backend
# Create/Edit .env: DATABASE_URL=sqlite:///./3d_management.db
uv sync
uv run uvicorn app.main:app --reload --port 8001
```

**2. Frontend Setup:**
```bash
cd frontend
bun install
bun run dev
```
The local dev app will be at `http://localhost:5173`.

## 🗺️ Roadmap & Operational Vision

### Done & Delivered 🚀
- [x] **Phase 1**: Core Inventory & Color normalization.
- [x] **Phase 2**: Asynchronous MQTT Telemetry Services.
- [x] **Phase 3**: AI Slicing Spectrometer & Web Scraper.
- [x] **Phase 4**: Multi-Printer Registry & Fleet Control.
- [x] **Phase 5**: Privacy Mode & UI Loading Skeletons.

### Upcoming Milestones 🔮
- [ ] **Phase 6**: Advanced Cost Analytics & Production Reporting.
- [ ] **Phase 7**: Smart Print Queue & Dispatching.
- [ ] **Phase 8**: PWA Mobile Companion & Push Notifications.

## 📄 License

Distributed under the Apache License 2.0. See `LICENSE` for more information.

---

*Created and maintained by [Uğurcan Uzunkaya](https://github.com/ugurcanuzunkaya).*
