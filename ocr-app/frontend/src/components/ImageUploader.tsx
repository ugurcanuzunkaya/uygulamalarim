import { ChangeEvent } from 'react';
import ImagePreview from './ImagePreview';
import DropZone from './DropZone';

interface ImageUploaderProps {
    previewUrl: string | null;
    isProcessing: boolean;
    progress: number;
    status: string;
    engine: string;
    preprocess: boolean;
    extractedText: string;
    onUpload: (e: ChangeEvent<HTMLInputElement> | { target: { files: FileList | null } }) => void;
    onClear: () => void;
    onRunOCR: () => void;
    visionPrompt?: string;
    setVisionPrompt?: (prompt: string) => void;
}

export default function ImageUploader({
    previewUrl,
    isProcessing,
    progress,
    status,
    engine,
    preprocess,
    extractedText,
    onUpload,
    onClear,
    onRunOCR,
    visionPrompt,
    setVisionPrompt
}: ImageUploaderProps) {
    return (
        <div className="flex flex-col space-y-4">
            {!previewUrl ? (
                <DropZone onUpload={onUpload} />
            ) : (
                <ImagePreview
                    previewUrl={previewUrl}
                    isProcessing={isProcessing}
                    progress={progress}
                    status={status}
                    engine={engine}
                    preprocess={preprocess}
                    extractedText={extractedText}
                    onClear={onClear}
                    onRunOCR={onRunOCR}
                    visionPrompt={visionPrompt}
                    setVisionPrompt={setVisionPrompt}
                />
            )}
        </div>
    );
}
