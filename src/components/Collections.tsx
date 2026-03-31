import React, { useState, useEffect } from 'react';
import { getFavorites } from '../lib/storage';
import { Movie } from '../lib/tmdb';
import { MovieCard } from './MovieCard';
import { Heart } from 'lucide-react';

export const Collections: React.FC = () => {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const handleRefresh = () => {
    setFavorites(getFavorites());
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-white mb-12 flex items-center gap-4 uppercase italic tracking-tighter">
          <Heart className="w-10 h-10 fill-white" />
          Minha Lista
        </h1>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onToggleFavorite={handleRefresh} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40">
            <p className="text-zinc-500 text-xl mb-8">Sua lista está vazia. Comece a adicionar filmes!</p>
            <button 
              onClick={() => window.location.href = '/search'}
              className="px-8 py-3 bg-white text-black font-bold rounded-md hover:bg-zinc-200 transition-colors"
            >
              Explorar Filmes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
