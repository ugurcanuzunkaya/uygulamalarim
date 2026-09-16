import { Loader2 } from 'lucide-react';

interface StatusBadgeProps {
    isProcessing: boolean;
    status: string;
    error: string | null;
}

export default function StatusBadge({ isProcessing, status, error }: StatusBadgeProps) {
    let badgeClass = 'bg-slate-700 border-slate-600 text-slate-300';
    if (isProcessing) badgeClass = 'bg-blue-900/30 border-blue-700 text-blue-400';
    else if (status === 'Completed' || status === 'Completed from Server') badgeClass = 'bg-green-900/30 border-green-700 text-green-400';
    else if (error) badgeClass = 'bg-red-900/30 border-red-700 text-red-400';

    return (
        <div className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 border ${badgeClass}`}>
            {isProcessing ? <Loader2 className="w-3 h-3 animate-spin" /> : <div className={`w-2 h-2 rounded-full ${status === 'Idle' || status === 'Ready to scan' ? 'bg-slate-400' : 'bg-current'}`} />}
            {status}
        </div>
    );
}
