import { createWorker, PSM } from 'tesseract.js';
import { processImageForBrowser } from '../utils/imageUtils';
import { apiClient } from './apiClient';

export interface OCRResult {
    text: string;
    confidence: number;
}

export const runBrowserOCR = async (
    previewUrl: string,
    preprocess: boolean,
    onStatus: (_status: string) => void,
    onProgress: (_progress: number) => void
): Promise<OCRResult> => {
    onStatus('Enhancing image (Browser)...');
    const processedImage = await processImageForBrowser(previewUrl, preprocess);

    onStatus('Initializing Tesseract...');
    const worker = await createWorker('eng', 1, {
        logger: m => {
            if (m.status === 'recognizing text') {
                onProgress(parseInt((m.progress * 100).toString()));
                onStatus(`Scanning... ${parseInt((m.progress * 100).toString())}%`);
            } else {
                onStatus(m.status);
            }
        }
    });

    await worker.setParameters({
        tessedit_pageseg_mode: PSM.AUTO,
    });

    const { data: { text, confidence } } = await worker.recognize(processedImage);
    await worker.terminate();

    return { text, confidence: confidence || 0 };
};

export const runServerOCR = async (
    image: File,
    onStatus: (_status: string) => void,
    onProgress: (_progress: number) => void
): Promise<OCRResult> => {
    onStatus(`Connecting to Backend...`);
    onProgress(10);

    const formData = new FormData();
    formData.append('file', image);

    try {
        const data = await apiClient<{ text: string; confidence: number }>('/ocr', {
            method: 'POST',
            body: formData,
        });

        onStatus('Processing on Server...');
        onProgress(100);

        return { text: data.text, confidence: data.confidence || 0 };
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`Backend Connection Failed: ${message}`);
    }
};

export const runVisionModel = async (
    image: File,
    prompt: string,
    model: string | undefined,
    onStatus: (_status: string) => void,
    onProgress: (_progress: number) => void
): Promise<OCRResult> => {
    onStatus(`Sending to Vision Model...`);
    onProgress(10);

    const formData = new FormData();
    formData.append('file', image);
    formData.append('prompt', prompt);
    if (model) {
        formData.append('model', model);
    }

    try {
        const data = await apiClient<{ response: string }>('/vision', {
            method: 'POST',
            body: formData,
        });

        onStatus('Processing Vision Data...');
        onProgress(100);

        return { text: data.response, confidence: 100 };
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`Vision Connection Failed: ${message}`);
    }
};
