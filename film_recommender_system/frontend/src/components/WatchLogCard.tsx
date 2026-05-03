import React from 'react';
import { Star, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import type { WatchLog } from '../api/types';

interface WatchLogCardProps {
  log: WatchLog;
  onClick: () => void;
}

export const WatchLogCard: React.FC<WatchLogCardProps> = ({ log, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      layout
      className="premium-card flex gap-4 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
      onClick={onClick}
    >
      <div className="w-20 aspect-[2/3] rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={`https://image.tmdb.org/t/p/w200${log.film.poster_path}`}
          alt={log.film.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
            {log.film.title}
          </h3>
          <div className="flex items-center gap-1 text-emerald-400 font-bold">
            <Star className="w-3 h-3 fill-emerald-400" />
            <span className="text-sm">{log.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase tracking-wider mb-2 font-bold">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {new Date(log.watched_at).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {log.film.media_type}
          </div>
        </div>
        <p className="text-xs text-gray-400 line-clamp-3 italic">
          "{log.comment || 'No comment provided.'}"
        </p>
      </div>
    </motion.div>
  );
};
