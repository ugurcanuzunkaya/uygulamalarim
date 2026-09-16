import { ChangeEvent, DragEvent } from 'react';
import { Upload } from 'lucide-react';

interface DropZoneProps {
    onUpload: (e: ChangeEvent<HTMLInputElement> | { target: { files: FileList | null } }) => void;
}

export default function DropZone({ onUpload }: DropZoneProps) {
    const handleDragOver = (e: DragEvent<HTMLDivElement>) => e.preventDefault();

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) onUpload({ target: { files: e.dataTransfer.files } });
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-700 rounded-xl bg-slate-800/50 h-96 flex flex-col items-center justify-center p-8 transition-all hover:border-indigo-500 hover:bg-slate-800 cursor-pointer group"
        >
            <input
                type="file"
                accept="image/*"
                onChange={onUpload}
                className="hidden"
                id="file-upload"
            />
            <label htmlFor="file-upload" className="flex flex-col items-center cursor-pointer w-full h-full justify-center">
                <div className="bg-slate-700 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform group-hover:bg-indigo-600 shadow-lg">
                    <Upload className="w-8 h-8 text-slate-300 group-hover:text-white" />
                </div>
                <p className="text-lg font-medium text-slate-300">Drop screenshot here</p>
                <p className="text-sm text-slate-500 mt-2">or click to browse</p>
            </label>
        </div>
    );
}
