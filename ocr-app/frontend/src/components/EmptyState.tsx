import { FileText } from 'lucide-react';

interface EmptyStateProps {
    isProcessing: boolean;
}

export default function EmptyState({ isProcessing }: EmptyStateProps) {
    if (isProcessing) {
        return (
            <div className="animate-pulse flex flex-col items-center w-full max-w-xs">
                <div className="h-2 w-full bg-slate-700 rounded mb-4"></div>
                <div className="h-2 w-5/6 bg-slate-700 rounded mb-4"></div>
                <div className="h-2 w-4/6 bg-slate-700 rounded mb-4"></div>
                <p className="text-xs mt-4 text-indigo-400 font-mono tracking-wide">ANALYZING PIXELS...</p>
            </div>
        );
    }

    return (
        <>
            <div className="bg-slate-700/30 p-4 rounded-full mb-4">
                <FileText className="w-10 h-10 opacity-40" />
            </div>
            <p className="text-slate-400">Ready to Extract</p>
            <p className="text-xs text-slate-600 mt-2 max-w-xs">
                Upload an image and hit extract.
                <br />Text will appear here for easy copying.
            </p>
        </>
    );
}
