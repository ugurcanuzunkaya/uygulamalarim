import { Trash2, Cpu, RefreshCw, Image as ImageIcon, Sparkles } from 'lucide-react';
import ProcessingOverlay from './ProcessingOverlay';

interface ImagePreviewProps {
    previewUrl: string;
    isProcessing: boolean;
    progress: number;
    status: string;
    engine: string;
    preprocess: boolean;
    extractedText: string;
    onClear: () => void;
    onRunOCR: () => void;
    visionPrompt?: string;
    setVisionPrompt?: (prompt: string) => void;
}

export default function ImagePreview({
    previewUrl, isProcessing, progress, status,
    engine, preprocess, extractedText, onClear, onRunOCR,
    visionPrompt, setVisionPrompt
}: ImagePreviewProps) {
    return (
        <div className="flex flex-col h-[600px] bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl relative group">
            <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={onClear} className="bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-lg backdrop-blur-sm shadow-lg">
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-1 bg-slate-900 overflow-auto flex items-center justify-center p-4 relative">
                <img src={previewUrl} alt="Preview" className="max-w-full max-h-full object-contain shadow-lg" />
                <ProcessingOverlay isProcessing={isProcessing} progress={progress} status={status} />
            </div>

            {engine === 'vision' && (
                <div className="px-4 pb-4 bg-slate-800">
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block">Vision Prompt</label>
                    <textarea
                        value={visionPrompt}
                        onChange={(e) => setVisionPrompt?.(e.target.value)}
                        placeholder="e.g. Describe this image, Extract all dates, etc."
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                        rows={3}
                        disabled={isProcessing}
                    />
                </div>
            )}

            <div className="p-4 bg-slate-800 border-t border-slate-700 flex justify-between items-center z-20 relative">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                    {engine === 'browser' && preprocess && <span className="text-emerald-500 flex items-center gap-1"><Cpu className="w-3 h-3" /> Preprocessing ON</span>}
                    {engine === 'vision' && <span className="text-indigo-400 flex items-center gap-1"><Sparkles className="w-3 h-3" /> Vision Model Enabled</span>}
                </div>
                <button
                    onClick={onRunOCR} disabled={isProcessing}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-6 py-2.5 rounded-lg font-medium shadow-lg flex items-center gap-2"
                >
                    {extractedText ? <RefreshCw className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                    {engine === 'vision' ? (extractedText ? 'Run Again' : 'Analyze Image') : (extractedText ? 'Re-Scan' : 'Extract Text')}
                </button>
            </div>
        </div>
    );
}
