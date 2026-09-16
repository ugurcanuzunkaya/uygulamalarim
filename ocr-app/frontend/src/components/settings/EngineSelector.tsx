import { Globe, Server, Sparkles } from 'lucide-react';

interface EngineSelectorProps {
    engine: string;
    setEngine: (engine: string) => void;
}

export default function EngineSelector({ engine, setEngine }: EngineSelectorProps) {
    return (
        <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">OCR Engine</label>
            <div className="flex gap-2 p-1 bg-slate-800 rounded-lg border border-slate-700 inline-flex">
                <button
                    onClick={() => setEngine('browser')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${engine === 'browser' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                >
                    <Globe className="w-4 h-4" /> Browser (JS)
                </button>
                <button
                    onClick={() => setEngine('server')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${engine === 'server' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                >
                    <Server className="w-4 h-4" /> Server (OCR)
                </button>
                <button
                    onClick={() => setEngine('vision')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${engine === 'vision' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                >
                    <Sparkles className="w-4 h-4" /> Vision (Ollama)
                </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">
                {engine === 'browser' ? "Runs entirely in your browser using Tesseract.js. No setup required." :
                    engine === 'server' ? "Sends images to your local Python backend for advanced OCR processing." :
                        "Uses local vision models (via Ollama) to analyze or describe your images."}
            </p>
        </div>
    );
}
