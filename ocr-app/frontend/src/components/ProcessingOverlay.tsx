
interface ProcessingOverlayProps {
    isProcessing: boolean;
    progress: number;
    status: string;
}

export default function ProcessingOverlay({ isProcessing, progress, status }: ProcessingOverlayProps) {
    if (!isProcessing) return null;

    return (
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px] flex items-center justify-center flex-col z-20">
            <div className="w-64 bg-slate-700 rounded-full h-2 mb-4 overflow-hidden">
                <div
                    className="bg-indigo-500 h-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
            <p className="text-indigo-300 font-mono animate-pulse font-medium">{status}</p>
        </div>
    );
}
