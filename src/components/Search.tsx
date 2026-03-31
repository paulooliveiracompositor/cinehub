import React, { useState, useEffect } from 'react';
import { searchMovies, Movie, getGenres, discoverMovies, getFreeClassics } from '../lib/tmdb';
import { MovieCard } from './MovieCard';
import { Search as SearchIcon, Loader2, Filter, Calendar } from 'lucide-react';

interface Genre {
  id: number;
  name: string;
}

export const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await getGenres();
        setGenres(data.genres);
      } catch (error) {
        console.error('Erro ao buscar gêneros:', error);
      }
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        if (query.trim()) {
          const data = await searchMovies(query, selectedYear);
          let filteredResults = data.results;
          if (selectedGenre) {
            filteredResults = filteredResults.filter((movie: Movie) => 
              movie.genre_ids.includes(selectedGenre)
            );
          }
          setResults(filteredResults);
        } else if (selectedGenre || selectedYear) {
          const data = await discoverMovies({ 
            genreId: selectedGenre || undefined, 
            year: selectedYear || undefined 
          });
          setResults(data.results);
        } else {
          // Default to free classics when no search query
          const data = await getFreeClassics();
          setResults(data.results);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, selectedGenre, selectedYear]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1900 + 1 }, (_, i) => (currentYear - i).toString());

  return (
    <div className="pt-24 pb-20 min-h-screen bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="relative mb-8">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-6 h-6" />
          <input
            type="text"
            placeholder="Busque por filmes, diretores ou gêneros..."
            className="w-full h-16 bg-zinc-900 border-none rounded-xl pl-14 pr-4 text-white text-xl focus:ring-2 focus:ring-white transition-all outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4 text-zinc-400">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-bold uppercase tracking-widest">Filtrar por Gênero</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedGenre(null)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedGenre === null ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                }`}
              >
                Todos
              </button>
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => setSelectedGenre(genre.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedGenre === genre.id ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4 text-zinc-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-bold uppercase tracking-widest">Filtrar por Ano</span>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="1900" 
                max={currentYear} 
                step="1"
                value={selectedYear || currentYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="flex-1 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
              />
              <div className="flex items-center gap-2">
                <span className="text-white font-bold w-12">{selectedYear || 'Todos'}</span>
                {selectedYear && (
                  <button 
                    onClick={() => setSelectedYear('')}
                    className="text-xs text-zinc-500 hover:text-white transition-colors"
                  >
                    Limpar
                  </button>
                )}
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-zinc-600 mt-2 uppercase font-bold tracking-tighter">
              <span>1900</span>
              <span>{currentYear}</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (query || selectedGenre) && !loading ? (
          <div className="text-center py-20 text-zinc-500 text-xl font-medium">
            Nenhum resultado encontrado para sua busca
          </div>
        ) : (
          <div className="text-center py-20 text-zinc-700 text-6xl font-black uppercase italic tracking-tighter opacity-20 select-none">
            Clássicos do Cinema
          </div>
        )}
      </div>
    </div>
  );
};
