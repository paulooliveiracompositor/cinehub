import { Movie } from './tmdb';

const STORAGE_KEY = 'cineclube_favorites';

export const getFavorites = (): Movie[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const toggleFavorite = (movie: Movie) => {
  const favorites = getFavorites();
  const index = favorites.findIndex((f) => f.id === movie.id);
  
  if (index >= 0) {
    favorites.splice(index, 1);
  } else {
    favorites.push(movie);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  return favorites;
};

export const isFavorite = (movieId: number): boolean => {
  return getFavorites().some((f) => f.id === movieId);
};
