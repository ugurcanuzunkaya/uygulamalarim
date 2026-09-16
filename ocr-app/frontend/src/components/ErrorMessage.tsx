import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
    error: string | null;
}

export default function ErrorMessage({ error }: ErrorMessageProps) {
    if (!error) return null;

    return (
        <div className="bg-red-900/20 border border-red-800 text-red-400 p-4 rounded-lg flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 mt-4">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
                <p className="text-sm font-bold mb-1">Processing Failed</p>
                <p className="text-xs opacity-90">{error}</p>
            </div>
        </div>
    );
}
