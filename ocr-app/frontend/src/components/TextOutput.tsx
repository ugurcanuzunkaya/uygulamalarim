import TextDisplay from './TextDisplay';
import EmptyState from './EmptyState';

interface TextOutputProps {
    extractedText: string;
    setExtractedText: (text: string) => void;
    confidence: number;
    isProcessing: boolean;
}

export default function TextOutput({
    extractedText,
    setExtractedText,
    confidence,
    isProcessing
}: TextOutputProps) {
    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex items-center justify-between min-h-[28px]">
                <h2 className="text-lg font-semibold text-slate-300">Extracted Text</h2>
                {confidence > 0 && (
                    <span className={`text-xs px-2 py-1 rounded border font-medium ${confidence > 80 ? 'border-green-800 text-green-400 bg-green-900/20' : confidence > 50 ? 'border-yellow-800 text-yellow-400 bg-yellow-900/20' : 'border-red-800 text-red-400 bg-red-900/20'}`}>
                        Confidence: {Math.round(confidence)}%
                    </span>
                )}
            </div>

            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 relative group overflow-hidden flex flex-col shadow-lg">
                {extractedText ? (
                    <TextDisplay extractedText={extractedText} setExtractedText={setExtractedText} />
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8 text-center bg-slate-800/50">
                        <EmptyState isProcessing={isProcessing} />
                    </div>
                )}
            </div>
        </div>
    );
}
