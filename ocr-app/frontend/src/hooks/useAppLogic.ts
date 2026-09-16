import { useState, ChangeEvent } from 'react';
import { useOCR } from './useOCR';

export const useAppLogic = () => {
    const [image, setImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [preprocess, setPreprocess] = useState<boolean>(true);
    const [engine, setEngine] = useState<string>('browser');
    const [serverUrl, setServerUrl] = useState<string>((import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000') + '/ocr');
    const [visionPrompt, setVisionPrompt] = useState<string>('Describe this image');
    const [visionModel, setVisionModel] = useState<string>('');
    const [showSettings, setShowSettings] = useState<boolean>(false);

    const {
        extractedText, setExtractedText, isProcessing, progress,
        status, confidence, error, resetState, runOCR, setStatus
    } = useOCR();

    const loadFile = (file: File) => {
        const url = URL.createObjectURL(file);
        setImage(file);
        setPreviewUrl(url);
        resetState();
        setStatus('Ready to scan');
    };

    const handleImageUpload = (e: ChangeEvent<HTMLInputElement> | { target: { files: FileList | null } }) => {
        const target = e.target as HTMLInputElement;
        const files = target.files;
        if (files && files[0]) {
            loadFile(files[0]);
        }
    };

    const clearAll = () => {
        setImage(null);
        setPreviewUrl(null);
        resetState();
        setStatus('Idle');
    };

    const handleRunOCR = () => {
        runOCR({ image, previewUrl, engine, preprocess, prompt: visionPrompt, model: visionModel });
    };

    return {
        image, previewUrl, preprocess, setPreprocess, engine, setEngine,
        serverUrl, setServerUrl, visionPrompt, setVisionPrompt, visionModel, setVisionModel, showSettings, setShowSettings,
        extractedText, setExtractedText, isProcessing, progress, status,
        confidence, error, handleImageUpload, clearAll, handleRunOCR
    };
};
