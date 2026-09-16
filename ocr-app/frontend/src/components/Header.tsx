import { FileText, Globe, Server, Settings } from 'lucide-react';
import SettingsPanel from './SettingsPanel';
import StatusBadge from './StatusBadge';

interface HeaderProps {
    engine: string;
    setEngine: (engine: string) => void;
    preprocess: boolean;
    setPreprocess: (preprocess: boolean) => void;
    serverUrl: string;
    setServerUrl: (url: string) => void;
    visionModel: string;
    setVisionModel: (model: string) => void;
    isProcessing: boolean;
    status: string;
    error: string | null;
    showSettings: boolean;
    setShowSettings: (show: boolean) => void;
}

export default function Header({
    engine, setEngine, preprocess, setPreprocess,
    serverUrl, setServerUrl, visionModel, setVisionModel,
    isProcessing, status, error, showSettings, setShowSettings
}: HeaderProps) {
    return (
        <div className="bg-slate-800 border-b border-slate-700 p-4 sticky top-0 z-20 shadow-lg">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 w-full md:w-auto">
                    <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
                        <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            TextExtractor Pro
                        </h1>
                        <p className="text-xs text-slate-400 flex items-center gap-1">
                            {engine === 'browser' ? <Globe className="w-3 h-3" /> : <Server className="w-3 h-3" />}
                            Running on {engine === 'browser' ? 'Browser (Client-side)' : 'fastAPI Backend'}
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
                    <button
                        onClick={() => setShowSettings(!showSettings)}
                        className={`p-2 rounded-lg transition-colors border ${showSettings ? 'bg-slate-700 border-indigo-500 text-indigo-400' : 'border-slate-700 hover:bg-slate-700 text-slate-400'}`}
                        title="Configure Engine"
                    >
                        <Settings className="w-5 h-5" />
                    </button>
                    <StatusBadge isProcessing={isProcessing} status={status} error={error} />
                </div>
            </div>

            <SettingsPanel
                isVisible={showSettings} engine={engine} setEngine={setEngine}
                preprocess={preprocess} setPreprocess={setPreprocess}
                serverUrl={serverUrl} setServerUrl={setServerUrl}
                visionModel={visionModel} setVisionModel={setVisionModel}
            />
        </div>
    );
}
