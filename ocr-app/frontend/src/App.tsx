import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import TextOutput from './components/TextOutput';
import ErrorMessage from './components/ErrorMessage';
import { useAppLogic } from './hooks/useAppLogic';

export default function App() {
  const {
    previewUrl, preprocess, setPreprocess, engine, setEngine,
    serverUrl, setServerUrl, visionPrompt, setVisionPrompt,
    visionModel, setVisionModel, showSettings, setShowSettings,
    extractedText, setExtractedText, isProcessing, progress, status,
    confidence, error, handleImageUpload, clearAll, handleRunOCR
  } = useAppLogic();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <Header
        engine={engine} setEngine={setEngine} preprocess={preprocess}
        setPreprocess={setPreprocess} serverUrl={serverUrl} setServerUrl={setServerUrl}
        visionModel={visionModel} setVisionModel={setVisionModel}
        isProcessing={isProcessing} status={status} error={error}
        showSettings={showSettings} setShowSettings={setShowSettings}
      />
      <main className="max-w-6xl mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-2">
        <div>
          <ImageUploader
            previewUrl={previewUrl} isProcessing={isProcessing}
            progress={progress} status={status} engine={engine}
            preprocess={preprocess} extractedText={extractedText}
            onUpload={handleImageUpload} onClear={clearAll} onRunOCR={handleRunOCR}
            visionPrompt={visionPrompt} setVisionPrompt={setVisionPrompt}
          />
        </div>
        <div>
          <TextOutput
            extractedText={extractedText} setExtractedText={setExtractedText}
            confidence={confidence} isProcessing={isProcessing}
          />
          <ErrorMessage error={error} />
        </div>
      </main>
    </div>
  );
}
