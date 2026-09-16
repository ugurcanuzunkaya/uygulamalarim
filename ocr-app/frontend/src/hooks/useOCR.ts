import { useState } from 'react';
import { runBrowserOCR, runServerOCR, runVisionModel, OCRResult } from '../services/ocrService';

interface RunOCRParams {
    image: File | null;
    previewUrl: string | null;
    engine: string;
    serverUrl: string;
    preprocess: boolean;
    prompt?: string;
    model?: string;
}

export const useOCR = () => {
    const [extractedText, setExtractedText] = useState<string>('');
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);
    const [status, setStatus] = useState<string>('Idle');
    const [confidence, setConfidence] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);

    const resetState = () => {
        setExtractedText(''); setConfidence(0);
        setProgress(0); setError(null); setStatus('Ready to scan');
    };

    const runOCR = async ({ image, previewUrl, engine, preprocess, prompt, model }: Omit<RunOCRParams, 'serverUrl'>) => {
        if (!image || !previewUrl) return;
        setIsProcessing(true); setError(null); setExtractedText('');

        try {
            let result: OCRResult;
            if (engine === 'browser') {
                result = await runBrowserOCR(previewUrl, preprocess, setStatus, setProgress);
            } else if (engine === 'vision') {
                result = await runVisionModel(image, prompt || 'Describe this image', model, setStatus, setProgress);
            } else {
                result = await runServerOCR(image, setStatus, setProgress);
            }

            setExtractedText(result.text); setConfidence(result.confidence);
            setStatus(engine === 'server' || engine === 'vision' ? 'Completed from Backend' : 'Completed');
            if (engine === 'server' || engine === 'vision') setProgress(100);
        } catch (err: unknown) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred during processing.";
            setError(errorMessage);
            setStatus('Failed');
        } finally {
            setIsProcessing(false);
        }
    };

    return {
        extractedText, setExtractedText, isProcessing, progress, status,
        confidence, error, resetState, runOCR, setStatus, setError
    };
};
