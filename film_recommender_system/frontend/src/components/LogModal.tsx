import React from 'react';
import { X } from 'lucide-react';
import type { TMDBSearchResult, WatchLog } from '../api/types';
import { LogForm } from './LogForm';
import { motion } from 'framer-motion';

interface LogModalProps {
  film: TMDBSearchResult;
  initialData?: WatchLog;
  onClose: () => void;
  onSuccess: () => void;
}

const ModalHeader = ({ film, onClose }: { film: TMDBSearchResult; onClose: () => void }) => (
  <>
    <button
      onClick={onClose}
      className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
    >
      <X className="w-6 h-6" />
    </button>

    <div className="flex gap-6 mb-8">
      <div className="w-24 aspect-[2/3] rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={`https://image.tmdb.org/t/p/w200${film.poster_path}`}
          alt={film.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">{film.title}</h2>
        <p className="text-gray-400 capitalize">{film.media_type} • {film.release_date?.split('-')[0]}</p>
      </div>
    </div>
  </>
);

export const LogModal: React.FC<LogModalProps> = ({ film, initialData, onClose, onSuccess }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-950/80"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="premium-card w-full max-w-lg relative overflow-hidden"
      >
        <ModalHeader film={film} onClose={onClose} />
        <LogForm 
          film={film} 
          initialData={initialData} 
          onSuccess={onSuccess} 
          onClose={onClose} 
        />
      </motion.div>
    </div>
  );
};
