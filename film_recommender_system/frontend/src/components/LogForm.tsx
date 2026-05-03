import React, { useState } from 'react';
import { Star, ThumbsUp, Send, Loader2, Trash2 } from 'lucide-react';
import type { TMDBSearchResult, WatchLogCreate, WatchLog } from '../api/types';
import { apiClient } from '../api/client';

interface LogFormProps {
  film: TMDBSearchResult;
  initialData?: WatchLog;
  onSuccess: () => void;
  onClose: () => void;
}

export const LogForm: React.FC<LogFormProps> = ({ film, initialData, onSuccess, onClose }) => {
  const [rating, setRating] = useState(initialData?.rating ?? 7);
  const [suggest, setSuggest] = useState(initialData?.suggest ?? true);
  const [comment, setComment] = useState(initialData?.comment ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const logData: WatchLogCreate = {
        tmdb_data: {
          tmdb_id: film.tmdb_id,
          title: film.title,
          media_type: film.media_type,
          release_date: film.release_date,
          poster_path: film.poster_path,
          genres: []
        },
        rating,
        suggest,
        comment
      };
      
      if (initialData) {
        await apiClient.updateLog(initialData.id, logData);
      } else {
        await apiClient.createLog(logData);
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initialData || !window.confirm('Are you sure you want to delete this log?')) return;
    setDeleting(true);
    try {
      await apiClient.deleteLog(initialData.id);
      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          Rating: <span className="text-white text-lg font-bold">{rating}/10</span>
        </label>
        <input
          type="range"
          min="0"
          max="10"
          step="1"
          value={rating}
          onChange={(e) => setRating(parseInt(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSuggest(!suggest)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
            suggest 
              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' 
              : 'bg-slate-900 border-slate-800 text-gray-400'
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${suggest ? 'fill-emerald-400' : ''}`} />
          {suggest ? 'Highly Recommended' : 'Neutral'}
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Your Review</label>
        <textarea
          className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all min-h-[100px]"
          placeholder="What did you think of the film?"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={submitting || deleting}
          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all disabled:opacity-50"
        >
          {submitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Send className="w-5 h-5" />
              {initialData ? 'Update Log' : 'Log Movie'}
            </>
          )}
        </button>

        {initialData && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={submitting || deleting}
            className="px-6 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl hover:bg-red-500/20 transition-all disabled:opacity-50"
          >
            {deleting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
          </button>
        )}
      </div>
    </form>
  );
};
