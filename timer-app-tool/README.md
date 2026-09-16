[← Back to Project Showcase](../README.md)

# 🕰️ GlowTimer

A high-end, responsive precision timer application designed with a modern "Dark Glassmorphism" aesthetic. GlowTimer combines flexible time input with advanced features like looping alarms and persistent state management.

## ✨ Features

- **Flexible Input**: Dedicated fields for Hours, Minutes, and Seconds (HH:MM:SS) for precise control.
- **Looping Alarm**: A continuous alarm chime that repeats every 1.5 seconds until manually dismissed.
- **Smart Auto-Reset**: Automatically returns to input mode once an alarm is dismissed, ready for the next session.
- **Intelligent Presets**:
  - Categorized into Seconds (S), Minutes (M), and Hours (H).
  - Integrated search and filter functionality for quick access.
  - Support for user-defined custom presets.
- **Session Persistence**: Automatically remembers running timers across page refreshes with a "Continue?" confirmation prompt.
- **Custom Audio Support**: Upload and use your own audio files, stored locally using **IndexedDB** for high performance.
- **Premium Aesthetic**: Built with CSS glassmorphism, glowing animations, and high-quality typography (Outfit & Inter).

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Docker](https://www.docker.com/) (Optional, for containerized deployment)

### Running with Bun (Local Development)

1. **Navigate to the directory**:
   ```bash
   cd timer-app-tool
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Start the development server**:
   ```bash
   bun run dev
   ```

4. **Access the app**: Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running with Docker

1. **Navigate to the directory**:
   ```bash
   cd timer-app-tool
   ```

2. **Build and run the container**:
   ```bash
   docker-compose up --build
   ```

3. **Access the app**: Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Frontend**: HTML5, Vanilla CSS (Advanced Glassmorphism)
- **Storage**: LocalStorage (State) & [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) (Audio Blobs)
- **Deployment**: Docker & Docker Compose

## 📁 Project Structure

- `src/main.ts`: Core application logic and the timer engine.
- `dev.ts`: Bun-native development server and build watcher.
- `index.html`: Main application structure and modal layouts.
- `style.css`: Premium design system and custom animations.
- `dist/`: Bundled production output.
- `Dockerfile`: Multi-stage build for the Bun environment.

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Created and maintained by [Uğurcan Uzunkaya](https://github.com/ugurcanuzunkaya).*
