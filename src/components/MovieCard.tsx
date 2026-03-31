import React from 'react';
import { TMDB_IMAGE_BASE_URL, Movie } from '../lib/tmdb';
import { Star, Plus, Check } from 'lucide-react';
import { isFavorite, toggleFavorite } from '../lib/storage';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  movie: Movie;
  onToggleFavorite?: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onToggleFavorite }) => {
  const [favorite, setFavorite] = React.useState(isFavorite(movie.id));

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie);
    setFavorite(!favorite);
    onToggleFavorite?.();
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="relative group cursor-pointer rounded-lg overflow-hidden bg-zinc-900 shadow-xl"
      >
        <img
          src={`${TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full aspect-[2/3] object-cover transition-opacity group-hover:opacity-40"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
          <h3 className="text-white font-bold text-lg leading-tight mb-2">{movie.title}</h3>
          <div className="flex items-center gap-2 text-sm text-zinc-300 mb-4">
            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
            <span>{movie.vote_average.toFixed(1)}</span>
            <span className="mx-1">•</span>
            <span>{movie.release_date?.split('-')[0]}</span>
          </div>
          
          <button
            onClick={handleToggle}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-md bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
          >
            {favorite ? (
              <>
                <Check className="w-4 h-4" />
                <span>Na Lista</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Minha Lista</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </Link>
  );
};
