import { Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';

interface EngineConfigProps {
    engine: string;
    preprocess: boolean;
    setPreprocess: (preprocess: boolean) => void;
    serverUrl: string;
    setServerUrl: (url: string) => void;
    visionModel: string;
    setVisionModel: (model: string) => void;
}

export default function EngineConfig({ engine, preprocess, setPreprocess, serverUrl, setServerUrl, visionModel, setVisionModel }: EngineConfigProps) {
    const [models, setModels] = useState<string[]>([]);

    useEffect(() => {
        if (engine === 'vision') {
            apiClient<string[]>('/vision/models').then(setModels).catch(console.error);
        }
    }, [engine]);
    if (engine === 'browser') {
        return (
            <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">Browser Optimization</label>
                <button
                    onClick={() => setPreprocess(!preprocess)}
                    className={`w-full flex items-center justify-between px-4 py-2 rounded-lg border text-sm transition-colors ${preprocess ? 'bg-emerald-900/20 border-emerald-700 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                >
                    <span className="flex items-center gap-2"><Cpu className="w-4 h-4" /> High Contrast Pre-processing</span>
                    <span className="text-xs font-bold">{preprocess ? 'ON' : 'OFF'}</span>
                </button>
            </div>
        );
    }

    if (engine === 'vision') {
        return (
            <div>
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">Vision Model</label>
                <select
                    value={visionModel}
                    onChange={(e) => setVisionModel(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                >
                    <option value="">Default Model</option>
                    {models.map(m => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </select>
            </div>
        );
    }

    return (
        <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block">Backend URL</label>
            <input
                type="text"
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                placeholder="http://localhost:8000/ocr"
            />
        </div>
    );
}
