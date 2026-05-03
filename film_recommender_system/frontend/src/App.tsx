import { useState, useEffect, useCallback, useMemo } from 'react';
import { SearchSection } from './components/SearchSection';
import { LogModal } from './components/LogModal';
import { WatchLogCard } from './components/WatchLogCard';
import { apiClient } from './api/client';
import type { TMDBSearchResult, WatchLog } from './api/types';
import { Film as FilmIcon, Download, LayoutGrid, Home, List, Sparkles, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => (
  <header className="max-w-6xl mx-auto mb-12 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className="inline-flex p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-6"
    >
      <FilmIcon className="w-8 h-8 text-emerald-400" />
    </motion.div>
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-2"
    >
      Film Tracker
    </motion.h1>
  </header>
);

type Tab = 'home' | 'logs' | 'recommendations';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedFilm, setSelectedFilm] = useState<TMDBSearchResult | null>(null);
  const [editingLog, setEditingLog] = useState<WatchLog | null>(null);
  const [logs, setLogs] = useState<WatchLog[]>([]);
  const [recommendations, setRecommendations] = useState<TMDBSearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [logSearchQuery, setLogSearchQuery] = useState('');

  const fetchLogs = useCallback(async () => {
    try {
      const data = await apiClient.getLogs();
      setLogs(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRecommendations = useCallback(async () => {
    try {
      const data = await apiClient.getRecommendations();
      setRecommendations(data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchLogs();
    fetchRecommendations();
  }, [fetchLogs, fetchRecommendations]);

  const filteredLogs = useMemo(() => {
    return logs.filter(log => 
      log.film.title.toLowerCase().includes(logSearchQuery.toLowerCase()) ||
      (log.comment && log.comment.toLowerCase().includes(logSearchQuery.toLowerCase()))
    );
  }, [logs, logSearchQuery]);

  const handleExport = async () => {
    try {
      const data = await apiClient.exportLogs();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'film-tracker-export.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 px-4 py-12 md:px-8">
      <Header />

      {/* Tab Navigation */}
      <div className="max-w-md mx-auto mb-12">
        <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-slate-800">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'logs', icon: List, label: 'Logs' },
            { id: 'recommendations', icon: Sparkles, label: 'Suggest' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-semibold text-sm">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-6xl mx-auto">
        {activeTab === 'home' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <SearchSection onSelect={setSelectedFilm} />
          </motion.div>
        )}

        {activeTab === 'logs' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-3">
                <LayoutGrid className="w-6 h-6 text-emerald-400" />
                <h2 className="text-2xl font-bold text-white">Cinema Diary</h2>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/20">
                  {logs.length} Total
                </span>
              </div>

              <div className="flex-1 max-w-md relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search your logs..." 
                  className="premium-input !py-3 !pl-12 text-sm"
                  value={logSearchQuery}
                  onChange={(e) => setLogSearchQuery(e.target.value)}
                />
              </div>

              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all text-sm font-semibold"
              >
                <Download className="w-4 h-4" />
                Export ML Data
              </button>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => <div key={i} className="premium-card h-48 animate-pulse" />)}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {filteredLogs.map((log) => (
                    <WatchLogCard 
                      key={log.id} 
                      log={log} 
                      onClick={() => setEditingLog(log)} 
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}

            {!loading && filteredLogs.length === 0 && (
              <div className="text-center py-24 bg-slate-900/20 rounded-3xl border-dashed border-2 border-slate-800">
                <p className="text-gray-500">No matching logs found.</p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'recommendations' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">For You</h2>
              <p className="text-gray-400">Based on your recent high-rated watches and favorite genres.</p>
            </div>

            {recommendations.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {recommendations.map((film) => (
                  <div 
                    key={film.tmdb_id} 
                    className="premium-card cursor-pointer group"
                    onClick={() => setSelectedFilm(film)}
                  >
                    <div className="aspect-[2/3] rounded-xl overflow-hidden mb-4 bg-slate-800">
                      <img
                        src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}
                        alt={film.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-white line-clamp-1">{film.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{film.media_type} • {film.release_date?.split('-')[0]}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-32 bg-slate-900/30 rounded-3xl border border-slate-800">
                <Sparkles className="w-12 h-12 text-emerald-500/20 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-500">More data needed</h3>
                <p className="text-gray-600 mt-2">Log more high-rated films to get personalized suggestions.</p>
              </div>
            )}
          </motion.div>
        )}
      </main>

      {/* Modals */}
      <AnimatePresence>
        {selectedFilm && (
          <LogModal
            film={selectedFilm}
            onClose={() => setSelectedFilm(null)}
            onSuccess={() => { fetchLogs(); fetchRecommendations(); }}
          />
        )}
        {editingLog && (
          <LogModal
            film={{
              tmdb_id: editingLog.film.tmdb_id,
              title: editingLog.film.title,
              media_type: editingLog.film.media_type as 'movie' | 'tv',
              release_date: editingLog.film.release_date?.toString() || '',
              poster_path: editingLog.film.poster_path
            }}
            initialData={editingLog}
            onClose={() => setEditingLog(null)}
            onSuccess={() => { fetchLogs(); fetchRecommendations(); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
