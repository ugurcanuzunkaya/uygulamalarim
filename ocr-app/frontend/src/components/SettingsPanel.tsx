import EngineSelector from './settings/EngineSelector';
import EngineConfig from './settings/EngineConfig';

interface SettingsPanelProps {
    isVisible: boolean;
    engine: string;
    setEngine: (engine: string) => void;
    preprocess: boolean;
    setPreprocess: (preprocess: boolean) => void;
    serverUrl: string;
    setServerUrl: (url: string) => void;
    visionModel: string;
    setVisionModel: (model: string) => void;
}

export default function SettingsPanel({
    isVisible,
    engine,
    setEngine,
    preprocess,
    setPreprocess,
    serverUrl,
    setServerUrl,
    visionModel,
    setVisionModel
}: SettingsPanelProps) {
    if (!isVisible) return null;

    return (
        <div className="max-w-6xl mx-auto mt-4 p-4 bg-slate-900/50 rounded-xl border border-slate-700 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <EngineSelector engine={engine} setEngine={setEngine} />
                <div className="flex flex-col justify-between">
                    <EngineConfig
                        engine={engine}
                        preprocess={preprocess}
                        setPreprocess={setPreprocess}
                        serverUrl={serverUrl}
                        setServerUrl={setServerUrl}
                        visionModel={visionModel}
                        setVisionModel={setVisionModel}
                    />
                </div>
            </div>
        </div>
    );
}
