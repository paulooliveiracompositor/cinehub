export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export async function fetchTMDB(endpoint: string, params: Record<string, string> = {}) {
  if (!TMDB_API_KEY) {
    throw new Error('Chave de API do TMDB não configurada. Por favor, adicione VITE_TMDB_API_KEY nos Secrets.');
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', TMDB_API_KEY);
  url.searchParams.append('language', 'pt-BR');
  
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.status_message || `Erro ${response.status}: Falha ao buscar dados do TMDB`);
    }
    return response.json();
  } catch (error) {
    console.error('TMDB Fetch Error:', error);
    throw error;
  }
}

export const getTrendingMovies = () => fetchTMDB('/trending/movie/week');
export const searchMovies = (query: string, year?: string) => {
  const params: Record<string, string> = { query };
  if (year) params.primary_release_year = year;
  return fetchTMDB('/search/movie', params);
};
export const getMovieDetails = (id: number) => fetchTMDB(`/movie/${id}`, { append_to_response: 'videos,credits' });
export const getMovieRecommendations = (id: number) => fetchTMDB(`/movie/${id}/recommendations`);
export const getPopularMovies = () => fetchTMDB('/movie/popular');
export const getGenres = () => fetchTMDB('/genre/movie/list');
export const discoverMovies = (params: { genreId?: number; year?: string }) => {
  const queryParams: Record<string, string> = {
    'sort_by': 'popularity.desc'
  };
  if (params.genreId) queryParams.with_genres = params.genreId.toString();
  if (params.year) queryParams.primary_release_year = params.year;
  return fetchTMDB('/discover/movie', queryParams);
};
export const discoverMoviesByGenre = (genreId: number) => fetchTMDB('/discover/movie', { with_genres: genreId.toString() });
export const getMovieVideos = (id: number, lang?: string) => fetchTMDB(`/movie/${id}/videos`, lang ? { language: lang } : {});
export const getMovieCredits = (id: number) => fetchTMDB(`/movie/${id}/credits`);
export const getMovieWatchProviders = (id: number) => fetchTMDB(`/movie/${id}/watch/providers`);
export const getMovieReleaseDates = (id: number) => fetchTMDB(`/movie/${id}/release_dates`);

export const getFreeClassics = () => fetchTMDB('/discover/movie', {
  'release_date.lte': '1980-12-31',
  'with_watch_monetization_types': 'free',
  'watch_region': 'BR',
  'sort_by': 'vote_average.desc',
  'vote_count.gte': '100'
});
