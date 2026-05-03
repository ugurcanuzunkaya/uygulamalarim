import type { TMDBSearchResult, WatchLog, WatchLogCreate, ExportData } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = {
  searchFilms: async (query: string): Promise<TMDBSearchResult[]> => {
    const response = await fetch(`${API_BASE_URL}/api/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  },

  getLogs: async (): Promise<WatchLog[]> => {
    const response = await fetch(`${API_BASE_URL}/api/logs`);
    if (!response.ok) throw new Error('Failed to fetch logs');
    return response.json();
  },

  createLog: async (logData: WatchLogCreate): Promise<WatchLog> => {
    const response = await fetch(`${API_BASE_URL}/api/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(logData),
    });
    if (!response.ok) throw new Error('Failed to create log');
    return response.json();
  },

  exportLogs: async (): Promise<ExportData[]> => {
    const response = await fetch(`${API_BASE_URL}/api/export`);
    if (!response.ok) throw new Error('Export failed');
    return response.json();
  },

  updateLog: async (logId: number, logData: WatchLogCreate): Promise<WatchLog> => {
    const response = await fetch(`${API_BASE_URL}/api/logs/${logId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(logData),
    });
    if (!response.ok) throw new Error('Update failed');
    return response.json();
  },

  deleteLog: async (logId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/logs/${logId}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Delete failed');
  },

  getRecommendations: async (): Promise<TMDBSearchResult[]> => {
    const response = await fetch(`${API_BASE_URL}/api/recommendations`);
    if (!response.ok) throw new Error('Failed to fetch recommendations');
    return response.json();
  }
};
