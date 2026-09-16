import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface TextDisplayProps {
    extractedText: string;
    setExtractedText: (text: string) => void;
}

export default function TextDisplay({ extractedText, setExtractedText }: TextDisplayProps) {
    const [copied, setCopied] = useState<boolean>(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(extractedText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <>
            <textarea
                className="w-full h-full bg-transparent p-6 text-slate-200 resize-none focus:outline-none font-mono text-sm leading-relaxed"
                value={extractedText}
                onChange={(e) => setExtractedText(e.target.value)}
                spellCheck={false}
            />
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={copyToClipboard}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium shadow-lg transition-all transform ${copied
                        ? 'bg-green-600 text-white translate-y-0'
                        : 'bg-indigo-600 text-white hover:bg-indigo-500 hover:-translate-y-0.5'
                        }`}
                >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy Text'}
                </button>
            </div>
        </>
    );
}
