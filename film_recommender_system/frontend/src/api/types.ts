export interface TMDBSearchResult {
  tmdb_id: number;
  title: string;
  release_date?: string;
  poster_path?: string;
  media_type: 'movie' | 'tv';
}

export interface Film {
  id: number;
  tmdb_id: number;
  title: string;
  media_type: string;
  release_date?: string;
  poster_path?: string;
  genres: string[];
}

export interface WatchLog {
  id: number;
  film_id: number;
  rating: number;
  suggest: boolean;
  comment?: string;
  watched_at: string;
  film: Film;
}

export interface WatchLogCreate {
  tmdb_data: Omit<Film, 'id'>;
  rating: number;
  suggest: boolean;
  comment?: string;
}

export interface ExportData {
  tmdb_id: number;
  title: string;
  genres: string[];
  rating: number;
  suggest: boolean;
}
