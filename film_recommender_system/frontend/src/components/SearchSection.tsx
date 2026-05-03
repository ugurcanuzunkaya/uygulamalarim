import React, { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import type { TMDBSearchResult } from '../api/types';
import { apiClient } from '../api/client';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchSectionProps {
  onSelect: (film: TMDBSearchResult) => void;
}

export const SearchSection: React.FC<SearchSectionProps> = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<TMDBSearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length > 1) {
        setLoading(true);
        try {
          const data = await apiClient.searchFilms(query);
          setResults(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-12">
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          {loading ? (
            <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
          ) : (
            <Search className="w-5 h-5 text-gray-400 group-focus-within:text-emerald-400 transition-colors" />
          )}
        </div>
        <input
          type="text"
          className="premium-input"
          placeholder="Search for movies or TV shows..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        <AnimatePresence>
          {results.map((film) => (
            <motion.div
              key={film.tmdb_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="premium-card cursor-pointer group hover:scale-105 active:scale-95"
              onClick={() => onSelect(film)}
            >
              <div className="aspect-[2/3] rounded-xl overflow-hidden mb-4 bg-white/5">
                {film.poster_path ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}
                    alt={film.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    No Poster
                  </div>
                )}
              </div>
              <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-emerald-400 transition-colors">
                {film.title}
              </h3>
              <p className="text-xs text-gray-400 mt-1 capitalize">
                {film.media_type} • {film.release_date?.split('-')[0] || 'N/A'}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
