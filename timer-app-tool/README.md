# 🕰️ GlowTimer - Premium Precision Timer

GlowTimer is a high-end, responsive timer application designed with a modern "Dark Glassmorphism" aesthetic. It offers flexible input, looping alarms, and persistent storage.

## ✨ Features

- **Flexible Input:** Separate fields for Hours, Minutes, and Seconds (HH:MM:SS).
- **Looping Alarm:** The alarm chime repeats every 1.5 seconds until manually dismissed.
- **Auto-Reset:** Automatically returns to input mode after dismissing the alarm.
- **Smart Presets:** 
  - Categorized into Seconds (S), Minutes (M), and Hours (H).
  - Search and filter functionality to find presets quickly.
  - Ability to add your own custom presets.
- **Persistence:** Remembers running timers across page refreshes and asks to "Continue?".
- **Custom Sounds:** Upload your own audio files which are saved locally using **IndexedDB**.
- **Modern UI:** Built with CSS glassmorphism, glowing animations, and Google Fonts (Outfit & Inter).

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Docker](https://www.docker.com/) (Optional, for containerized deployment)

### Running with Bun (Local Dev)
1. Navigate to the directory:
   ```bash
   cd timer_app_tool
   ```
2. Install dependencies:
   ```bash
   bun install
   ```
3. Start the dev server:
   ```bash
   bun run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Running with Docker
1. Navigate to the directory:
   ```bash
   cd timer_app_tool
   ```
2. Build and run the container:
   ```bash
   docker-compose up --build
   ```
3. Open `http://localhost:3000` in your browser.

## 🛠️ Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **Frontend:** HTML5, Vanilla CSS (Glassmorphism)
- **Storage:** LocalStorage (State) & IndexedDB (Audio blobs)
- **Deployment:** Docker & Docker Compose

## 📁 Project Structure

- `src/main.ts`: Core application logic and timer engine.
- `dev.ts`: Bun-native development server and build watcher.
- `index.html`: Main application structure and modals.
- `style.css`: Premium design system and animations.
- `dist/`: Bundled output for production.
- `Dockerfile`: Multi-stage build for the Bun environment.
