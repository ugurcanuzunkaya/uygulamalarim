# OCR App Frontend

The React + TypeScript frontend for the TextExtractor Pro application.

## 🛠 Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **OCR Libraries**: Tesseract.js (Browser), EasyOCR (Server), Ollama (Qwen3-vl)
- **Vision Integration**: Ollama (Qwen3-vl) for AI-powered image analysis
- **Icons**: Lucide React

## 🚀 Development

### Prerequisites

- Node.js 18+ or Bun 1.0+

### Setup

1. Install dependencies:

   ```bash
   bun install
   # or
   npm install
   ```

2. Start development server:

   ```bash
   bun run dev
   # or
   npm run dev
   ```

3. Build for production:

   ```bash
   bun run build
   # or
   npm run build
   ```

4. Lint and Type Check:

   ```bash
   bun run lint
   bun run type-check
   # or
   npm run lint
   npm run type-check
   ```

## 📂 Structure

- `src/components`: UI components (Engine selection, Vision prompts, DropZone, etc.)
- `src/hooks`: Custom hooks (`useOCR`, `useAppLogic` with Vision support)
- `src/services`: API, OCR, and Vision service logic
- `src/utils`: Helper functions (image processing)

## 🐳 Docker

Build the frontend image:

```bash
docker build -t ocr-frontend .
```
