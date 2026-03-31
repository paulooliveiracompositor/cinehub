import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFreeClassics, Movie, TMDB_IMAGE_BASE_URL } from '../lib/tmdb';
import { MovieCard } from './MovieCard';
import { Play, Info, History, Youtube, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { YOUTUBE_CHANNELS } from '../constants/channels';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [classics, setClassics] = useState<Movie[]>([]);
  const [featured, setFeatured] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getFreeClassics();
        setClassics(data.results);
        if (data.results.length > 0) {
          setFeatured(data.results[Math.floor(Math.random() * Math.min(data.results.length, 5))]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido ao carregar clássicos');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Carregando...</div>;

  if (error) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-8 text-center">
        <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-red-500">Erro de Conexão</h2>
          <p className="text-zinc-400 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-white text-black font-bold rounded-md hover:bg-zinc-200 transition-colors"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {featured && (
        <div className="relative h-[80vh] w-full overflow-hidden">
          <img
            src={`${TMDB_IMAGE_BASE_URL}/original${featured.backdrop_path}`}
            alt={featured.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <History className="w-5 h-5 text-yellow-500" />
                <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Clássico em Destaque</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase italic">
                {featured.title}
              </h1>
              <p className="text-zinc-300 text-lg max-w-2xl mb-8 line-clamp-3">
                {featured.overview}
              </p>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => navigate(`/movie/${featured.id}`)}
                  className="flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-md hover:bg-zinc-200 transition-colors"
                >
                  <Play className="w-5 h-5 fill-black" />
                  Assistir Agora
                </button>
                <button 
                  onClick={() => navigate(`/movie/${featured.id}`)}
                  className="flex items-center gap-2 px-8 py-3 bg-zinc-800/80 text-white font-bold rounded-md hover:bg-zinc-700 transition-colors backdrop-blur-sm"
                >
                  <Info className="w-5 h-5" />
                  Mais Informações
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
          <span className="w-2 h-8 bg-yellow-500" />
          Clássicos de Domínio Público & Gratuitos
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {classics.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>

      {/* Curated Channels Section */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span className="w-2 h-8 bg-red-600" />
            Canais de Filmes Clássicos
          </h2>
          <button 
            onClick={() => navigate('/channels')}
            className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
          >
            Ver Todos <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {YOUTUBE_CHANNELS.slice(0, 3).map((channel) => (
            <a 
              key={channel.handle}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl hover:bg-zinc-800/50 transition-all flex items-center gap-4"
            >
              <div className={`p-3 rounded-xl ${channel.color}`}>
                <Youtube className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-tighter italic">{channel.name}</h3>
                <p className="text-zinc-500 text-xs">{channel.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
